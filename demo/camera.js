import {FilesetResolver,HandLandmarker} from '../vendor/mp035/vision_bundle.mjs';
import {gunzipSync} from '../vendor/fflate/unzip.js';
import files from '../gesture-files.js';

// A slow connection may keep making progress long after a single request timeout.
// Verify and retain finished pieces so retries only pay for missing bytes.
const pieces=new Map();
let download,engine,progress=0,report=()=>{};
async function fetchPart([hash,size],update){
  if(pieces.has(hash))return;
  const url='../public/gestures/'+hash.slice(0,16)+'.bin';
  for(let attempt=0;attempt<3;attempt++){
    const controller=new AbortController();
    let timer;
    function watch(){
      clearTimeout(timer);
      timer=setTimeout(()=>controller.abort(),14000);
    }
    try{
      watch();
      const response=await fetch(url,{signal:controller.signal,cache:attempt?'reload':'force-cache'});
      if(!response.ok)throw Error('HTTP '+response.status);
      let data;
      if(response.body?.getReader){
        data=new Uint8Array(size);
        const reader=response.body.getReader();
        let offset=0;
        while(true){
          const {done,value}=await reader.read();
          if(done)break;
          watch();
          data.set(value,offset);offset+=value.length;
          update(hash,offset);
        }
        if(offset!==size)throw Error('Incomplete part');
      }else data=new Uint8Array(await response.arrayBuffer());
      const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',data));
      if(Array.from(digest,x=>x.toString(16).padStart(2,'0')).join('')!==hash)throw Error('Bad part');
      pieces.set(hash,data);
      return;
    }catch(error){
      if(attempt===2)throw error;
      report(progress,true);
      await new Promise(resolve=>setTimeout(resolve,650*(attempt+1)));
    }finally{clearTimeout(timer)}
  }
}
async function prepare(){
  const wasm=await FilesetResolver.forVisionTasks(new URL('../vendor/mp035',import.meta.url).href);
  const runtime=wasm.wasmBinaryPath.includes('nosimd')?files.compat:files.fast;
  const parts=[...runtime,...files.model];
  const total=parts.reduce((n,part)=>n+part[1],0);
  const received=new Map();
  function update(id,count){
    received.set(id,count);
    const bytes=parts.reduce((n,[hash,size])=>n+(pieces.has(hash)?size:received.get(hash)||0),0);
    const n=Math.min(99,Math.floor(bytes*100/total));
    if(n>progress){progress=n;report(progress,false)}
  }
  let next=0,failure;
  async function worker(){
    while(!failure&&next<parts.length){
      const part=parts[next++];
      try{await fetchPart(part,update);update(...part)}
      catch(e){failure=e;return}
    }
  }
  await Promise.all([worker(),worker(),worker()]);
  if(failure)throw failure;
  progress=100;
  return {wasm,runtime};
}
function warm(){
  if(!download)download=prepare().catch(e=>{download=null;throw e});
  return download;
}
async function unpack(parts){
  const bytes=await new Blob(parts.map(([hash])=>pieces.get(hash))).arrayBuffer();
  return gunzipSync(new Uint8Array(bytes));
}
async function initialize({wasm,runtime}){
  const [binary,modelAssetBuffer]=await Promise.all([unpack(runtime),unpack(files.model)]);
  const url=URL.createObjectURL(new Blob([binary],{type:'application/wasm'}));
  try{
    const model=await HandLandmarker.createFromOptions({...wasm,wasmBinaryPath:url},{
      baseOptions:{modelAssetBuffer,delegate:'CPU'},
      runningMode:'VIDEO',numHands:2,minHandDetectionConfidence:.35,minHandPresenceConfidence:.4,minTrackingConfidence:.4
    });
    pieces.clear();
    return model;
  }finally{URL.revokeObjectURL(url)}
}

const $=id=>document.getElementById(id);
const video=$('video'), overlay=$('overlay'), ink=overlay.getContext('2d');
const input=document.createElement('canvas'), pen=input.getContext('2d',{alpha:false,willReadFrequently:true});
const edges=[[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[0,17]];
function draw(points){
  ink.strokeStyle='#ffe7a0';ink.fillStyle='#fff8dc';ink.lineWidth=3.5;
  for(const chain of edges){
    ink.beginPath();
    for(const i of chain)ink.lineTo(points[i].x,points[i].y);
    ink.stroke();
  }
  for(const p of points){
    ink.beginPath();ink.arc(p.x,p.y,5,0,Math.PI*2);ink.fill();
  }
}
function pose(p){
  const distance=(i,j)=>Math.hypot(p[i].x-p[j].x,p[i].y-p[j].y);
  const palm=Math.max(1,distance(5,17),distance(0,9)*.75);
  const count=[8,12,16,20].filter(i=>distance(i,0)>distance(i-2,0)*1.12&&distance(i,i-3)>distance(i-2,i-3)*1.46).length;
  if(count>=1&&distance(4,8)<palm*.37)return '捏合';
  if(count===4&&distance(4,5)>palm*.53&&distance(4,17)>palm*1.15)return '张开手掌';
  return ['握拳','一指','两指','三指','四指'][count];
}

export function enableGestures({act,moveHand,chooseByHand}){
  let session=0,timer,timeout,facing='user',running=false;
  const advice=/MicroMessenger/i.test(navigator.userAgent)?'点微信右上角「···」，选择在浏览器打开':'试试切换镜头，或用系统浏览器打开';
  function status(short,text){
    $('gesture').textContent=short;
    $('connection').textContent=text;
    document.body.classList.toggle('notified',Boolean(text));

  }
  function minimize(hide){
    $('camera-inset').classList.toggle('mini',hide);$('preview').hidden=!hide;
  }
  function stop(message='摄像头已关闭 · 可继续触控'){
    session++;running=false;report=()=>{};
    clearTimeout(timer);clearTimeout(timeout);
    video.srcObject?.getTracks().forEach(track=>track.stop());video.srcObject=null;
    ink.clearRect(0,0,overlay.width,overlay.height);
    document.body.classList.remove('tracking');
    $('start').hidden=false;$('stop').hidden=true;$('camera-inset').hidden=true;minimize(false);
    moveHand(0);status('',message);
  }
  async function start(){
    if(running)return;
    if(!window.WebAssembly||!window.crypto?.subtle)return stop('当前浏览器不支持手势，请用系统浏览器打开');
    if(!navigator.mediaDevices?.getUserMedia)return stop('请用系统浏览器打开链接，并允许摄像头');
    const id=++session;
    running=true;
    document.body.classList.add('tracking');
    $('start').hidden=true;$('stop').hidden=false;$('camera-inset').hidden=false;
    $('switch').disabled=true;
    status('请求权限','请允许使用摄像头');
    let stage='camera';
    warm().catch(()=>{});
    try{
      const constraints={facingMode:{ideal:facing},width:{ideal:640},height:{ideal:480},frameRate:{ideal:24}};
      let stream;
      try{stream=await navigator.mediaDevices.getUserMedia({video:constraints,audio:false})}
      catch(e){
        if(e.name!=='OverconstrainedError'||id!==session)throw e;
        stream=await navigator.mediaDevices.getUserMedia({video:true,audio:false});
      }
      if(id!==session){stream.getTracks().forEach(t=>t.stop());return}
      const track=stream.getVideoTracks()[0];
      track.onended=()=>{if(session===id)stop('摄像头已断开，请重新开启')};
      video.srcObject=stream;video.muted=true;
      const mirror=(track.getSettings?.().facingMode||facing)!=='environment';
      video.style.transform=overlay.style.transform=mirror?'scaleX(-1)':'none';
      stage='video';status('连接中','正在读取摄像头画面…');
      timeout=setTimeout(()=>stop('无法读取画面，请用手机浏览器打开'),12000);
      await video.play();
      if(session!==id)return;
      clearTimeout(timeout);$('switch').disabled=false;
      stage='download';
      report=(n,retry)=>status(n+'%',(retry?'网络波动，正在续传':'正在下载手势模型')+' · '+n+'%');
      if(progress<100)report(progress,false);
      const resources=await warm();
      if(id!==session)return;
      stage='model';status('启动中','手势文件已就绪，正在启动识别…');
      timeout=setTimeout(()=>{
        engine=null;
        stop('识别引擎启动超时，请用系统浏览器打开');
      },25000);
      if(!engine)engine=initialize(resources).catch(e=>{engine=null;throw e});
      const model=await engine;
      if(id!==session)return;
      clearTimeout(timeout);
      status('寻找手掌','伸 1 至 4 指换形态，捏合看照片');
      let dark=false,candidate='',stable=0,active='',lastSeen=performance.now(),miss=0,blank=0,cropped=false;
      let trail=[],cooldown=0;
      function detect(){
        if(id!==session)return;
        const t=performance.now(),w=video.videoWidth,h=video.videoHeight;
        if(video.readyState<2||!w||!h){
          if(++blank>55)return stop('摄像头画面中断，请重试或用系统浏览器打开');
          timer=setTimeout(detect,100);return;
        }
        blank=0;
        const factor=Math.min(1,576/Math.max(w,h));
        const W=Math.round(w*factor),H=Math.round(h*factor);
        if(overlay.width!==W||overlay.height!==H){overlay.width=W;overlay.height=H}
        // Keep sensor aspect ratio. On misses, also search a larger central crop.
        const side=Math.min(w,h)*.84;
        const sw=cropped?side:w, sh=cropped?side:h, x=(w-sw)*.5, y=(h-sh)*.5;
        const iw=cropped?384:W,ih=cropped?384:H;
        if(input.width!==iw||input.height!==ih){input.width=iw;input.height=ih}
        let result;
        try{
          pen.drawImage(video,x,y,sw,sh,0,0,iw,ih);
          result=model.detectForVideo(input,t);
        }catch(e){
          console.warn('Frame processing failed',e.name);
          return stop('识别无法运行，请用系统浏览器重新打开');
        }
        ink.clearRect(0,0,W,H);
        const hands=result.landmarks.map(hand=>hand.map(p=>({x:(x+p.x*sw)*W/w,y:(y+p.y*sh)*H/h})));
        if(!$('camera-inset').classList.contains('mini'))hands.forEach(draw);
        if(!hands.length){
          if(++miss%6===0){
            cropped=!cropped;
            const row=pen.getImageData(0,Math.floor(ih/2),iw,1).data;
            dark=!row.some((value,i)=>i%4!==3&&value>15);
          }
          const gap=t-lastSeen;
          if(gap>450){
            trail=[];
            if(active==='张开手掌')moveHand(0);
            active=candidate='';stable=0;
            status('寻找手掌',dark?'取景过暗，试试切换镜头或换到亮处':gap>7500?advice:gap>2400?'移到亮处，手掌靠近一些，露出手腕':'伸 1 至 4 指换形态，捏合看照片');
          }
        }else{
          lastSeen=t;miss=0;dark=false;
          const first=hands[0];
          let name=pose(first);
          if(hands.length===2&&name==='张开手掌'&&pose(hands[1])===name){
            const gap=Math.abs(first[9].x-hands[1][9].x)/W;
            if(gap>.42)name='双掌拉开';
            else if(gap<.29)name='双掌合拢';
            else name='双掌';
          }
          // Measure the palm centre in preview coordinates, including the selfie mirror.
          const x=mirror?1-first[9].x/W:first[9].x/W;
          if(name!==candidate){candidate=name;stable=0}
          const busy=document.querySelector('dialog[open]')||document.body.classList.contains('playing');
          const inScene=document.body.dataset.mode==='scene';
          if(!inScene&&!busy&&hands.length===1&&['张开手掌','四指'].includes(name)&&t>cooldown){
            trail=trail.filter(sample=>t-sample.t<640);
            trail.push({x,t});
            if(trail.length>=3&&Math.abs(x-trail[0].x)>.165){
              const left=x<trail[0].x;
              act(left?'next':'prev');cooldown=t+800;trail=[];
              status(left?'向左挥':'向右挥',left?'下一张':'上一张');
            }
          }else trail=[];
          if(++stable>=3){
            if(name!==active){
              moveHand(0);active=name;
              if(!busy){
                const n=['一指','两指','三指','四指'].indexOf(name);
                if(inScene&&n>=0)chooseByHand(n);
                else if(name==='握拳'||name==='双掌合拢'){
                  if(inScene)chooseByHand(0);else act('scene');
                }else if(name==='捏合')act('pick');
                else if(name==='双掌拉开')act('all');
              }
            }
            if(!busy&&inScene&&name==='张开手掌')moveHand((x-.5)*1.5);
            if(t>cooldown)status(name,'');
          }else if(!active&&t>cooldown)status('已看到手','');
        }
        timer=setTimeout(detect,Math.max(18,82-(performance.now()-t)));
      }
      detect();
    }catch(e){
      if(id!==session)return;
      console.warn(stage,e.name);
      stop(stage==='download'?'下载中断，点「开启手势」继续下载':stage==='model'?'识别引擎未启动，请用系统浏览器打开':e.name==='NotAllowedError'?'请在系统设置中允许摄像头后重试':'摄像头不可用，请用系统浏览器打开');
    }
  }
  $('start').onclick=start;

  $('stop').onclick=()=>stop();

  $('switch').onclick=()=>{facing=facing==='user'?'environment':'user';stop();start()};
  $('hide-camera').onclick=()=>minimize(true);
  $('preview').onclick=()=>minimize(false);
  window.addEventListener('pagehide',()=>{if(running)stop()});
}
