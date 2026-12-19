import {rotate,replay,finish,toggleGalaxy,galaxy,guide} from './scene.js';
import {enableGestures} from './camera.js';

const $=id=>document.getElementById(id),body=document.body;
const icons={
  note:'<path d="M9 18V6l12-3v12M9 9l12-3"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="18" cy="15" rx="3" ry="2.5"/>',
  star:'<path d="M12 1Q13 11 23 12Q13 13 12 23Q11 13 1 12Q11 11 12 1Z"/>',
  again:'<path d="M3 11a9 9 0 1 1 2.3 7.2M3 4v7h7"/>',
  grid:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
  trash:'<path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',
  starlight:'<path d="M15 1Q15.6 8.3 22 9Q15.6 9.7 15 17Q14.4 9.7 8 9Q14.4 8.3 15 1Z" fill="currentColor"/><path d="M5 12V20M1.5 16H8.5M12 19V23M10 21H14M4 3V7M2 5H6"/>'
};
for(const el of document.querySelectorAll('[data-icon]')){
  const id=el.dataset.icon;
  el.outerHTML='<svg aria-hidden="true" viewBox="0 0 24 24">'+(icons[id]||'<use href="../vendor/tabler/icons.svg#'+id+'"></use>')+'</svg>';
}
// Recipient names are supplied by each invitation, not embedded in the site.
function letter(){
  let name='';
  if(location.hash.length>1){
    try{
      const encoded=location.hash.slice(1).replaceAll('-','+').replaceAll('_','/');
      name=new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)));
    }catch{}
  }
  $('who').textContent=name?name+'专属':'给好朋友';
  $('wishes').replaceChildren();
  const lines=[
    (name?name+'～ ':'')+'圣诞喜乐',
    '愿往后冬雪映温柔，晚风载清欢。',
    '所行皆逢良辰，所念皆有回响，',
    '于烟火里寻浪漫，于岁月中得安然，',
    '岁岁平安，万事舒朗。'
  ];
  for(const [i,line] of lines.entries()){
    const el=document.createElement('span');
    el.textContent=line;el.style.setProperty('--wait',(.33+i*.39)+'s');
    if(i===0){
      const tree=document.createElement('i');
      tree.textContent='🎄';el.append(tree);
    }
    $('wishes').append(el);
  }
}
letter();addEventListener('hashchange',letter);
function focus(){
  const on=body.classList.toggle('focus');
  $('zoom').setAttribute('aria-pressed',String(on));
  $('zoom').title=$('zoom').ariaLabel=on?'退出沉浸':'沉浸模式';
}
$('zoom').onclick=focus;
$('skip').onclick=finish;
$('restart').onclick=$('gift').onclick=()=>replay();
$('help').onclick=()=>$('guide').showModal();
$('close').onclick=$('ok').onclick=()=>$('guide').close();
let drag;
$('world').onpointerdown=e=>{
  if(!e.isPrimary)return;
  e.currentTarget.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,d:0};
};
$('world').onpointermove=e=>{
  if(drag?.id!==e.pointerId)return;
  const x=e.clientX-drag.x,y=e.clientY-drag.y;
  drag.d+=Math.hypot(x,y);drag.x=e.clientX;drag.y=e.clientY;
  if(!body.classList.contains('opening'))rotate(x,y);
};
$('world').onpointerup=e=>{
  if(drag?.id===e.pointerId&&drag.d<9&&!body.classList.contains('opening'))toggleGalaxy();
  drag=null;
};
$('world').onpointercancel=()=>{drag=null};

const album=$('album'),picker=$('picker'),pictures=[];
let current=0,noticeTimer,dragPhoto;
function notice(message){
  $('toast').textContent=message;
  clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('toast').textContent='',3500);
}
// Store resized copies only in the local browser. A private webview without
// storage can still keep the album in memory until the tab closes.
const database=new Promise((resolve,reject)=>{
  const r=indexedDB.open('frost-friends-album',1);
  r.onupgradeneeded=()=>r.result.createObjectStore('pictures',{keyPath:'id',autoIncrement:true});
  r.onsuccess=()=>resolve(r.result);
  r.onerror=r.onblocked=()=>reject();
}).catch(()=>null);
async function local(operation,data){
  const db=await database;
  if(!db)throw Error('storage unavailable');
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('pictures',operation==='getAll'?'readonly':'readwrite');
    const table=tx.objectStore('pictures');
    const r=table[operation](data);
    tx.oncomplete=()=>resolve(r.result);
    tx.onabort=tx.onerror=()=>reject();
  });
}
function label(){
  $('choose').querySelector('span').textContent=pictures.length?'我的照片':'添加照片';
  if(pictures.some(p=>!p.id))$('privacy').textContent='本机存储不可用，部分照片仅本次打开可见。';
  else $('privacy').textContent='照片只保存在当前浏览器，不会随链接分享。';
}
const restored=local('getAll').then(rows=>{
  for(const row of rows)pictures.push({id:row.id,url:URL.createObjectURL(row.blob)});
  label();
}).catch(()=>{});
async function resize(file){
  const image=new Image(),src=URL.createObjectURL(file);
  try{
    image.src=src;
    await image.decode();
    const size=Math.min(1,1600/Math.max(image.naturalWidth,image.naturalHeight));
    const canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(image.naturalWidth*size));
    canvas.height=Math.max(1,Math.round(image.naturalHeight*size));
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#fff3f5';ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(image,0,0,canvas.width,canvas.height);
    return await new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(),'image/jpeg',.9));
  }finally{URL.revokeObjectURL(src)}
}
function show(mode,i=current,dir=1){
  if(!pictures.length)mode='scene';
  const scene=mode==='scene',all=mode==='all';
  album.hidden=scene;
  body.dataset.mode=mode;
  $('photos').hidden=!all;$('single').hidden=all||scene;
  $('remove').hidden=$('all').hidden=all;
  $('photos').replaceChildren();
  if(scene){
    $('picture').removeAttribute('src');
    return;
  }
  current=(i+pictures.length)%pictures.length;
  $('albumTitle').textContent=all?'我的相册':(current+1)+' / '+pictures.length;
  if(all){
    pictures.forEach((entry,i)=>{
      const b=document.createElement('button'),im=new Image();
      im.alt='照片 '+(i+1);im.loading='lazy';im.src=entry.url;
      b.append(im);b.onclick=()=>show('one',i);$('photos').append(b);
    });
    return;
  }
  $('prev').hidden=$('next').hidden=pictures.length===1;
  const image=$('picture');
  image.src=pictures[current].url;
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)
    image.animate([{opacity:0,transform:'translateX('+dir*45+'px) rotate('+dir*4+'deg) scale(.84)'},{opacity:1,transform:'none'}],
      {duration:400,easing:'cubic-bezier(.14,.86,.27,1)'});
}
function action(code){
  if(body.classList.contains('opening'))return;
  if(code==='scene'){show('scene');galaxy(false);return}
  if(!pictures.length){notice('先点「添加照片」选择喜欢的照片');return}
  if(code==='all')return show('all');
  const d=code==='prev'?-1:code==='pick'&&album.hidden?0:1;
  show('one',current+d,d||1);
}
$('choose').onclick=()=>pictures.length?show('one'):picker.click();
$('more').onclick=()=>picker.click();
picker.onchange=async()=>{
  const files=Array.from(picker.files);
  picker.value='';
  if(!files.length)return;
  $('choose').disabled=$('more').disabled=true;
  await restored;
  const first=pictures.length;
  for(const file of files){
    try{
      const blob=await resize(file);
      const id=await local('add',{blob}).catch(()=>null);
      pictures.push({id,url:URL.createObjectURL(blob)});
    }catch{}
  }
  $('choose').disabled=$('more').disabled=false;
  label();
  if(pictures.length>first)show('one',first);
  if(pictures.length-first!==files.length)notice('有图片无法读取，可试试 JPG 或 PNG');
};
$('remove').onclick=async()=>{
  const entry=pictures[current];
  if(!entry||!confirm('从此相册移除这张照片？设备里的原图会保留。'))return;
  if(entry.id)try{await local('delete',entry.id)}catch{return notice('未能移除，请稍后再试')}
  URL.revokeObjectURL(entry.url);
  pictures.splice(pictures.indexOf(entry),1);
  current=Math.max(0,Math.min(current,pictures.length-1));
  label();show('one');
};
$('back').onclick=()=>show('scene');
for(const id of ['next','prev','all'])$(id).onclick=()=>action(id);
$('single').onpointerdown=e=>{
  if(!e.isPrimary||e.target.closest('button'))return;
  e.currentTarget.setPointerCapture(e.pointerId);dragPhoto={x:e.clientX,y:e.clientY};
};
$('single').onpointerup=e=>{
  if(!dragPhoto)return;
  const dx=e.clientX-dragPhoto.x,dy=e.clientY-dragPhoto.y;
  if(Math.abs(dx)>Math.max(38,Math.abs(dy)*1.2))action(dx<0?'next':'prev');
  dragPhoto=null;
};
$('single').onpointercancel=()=>{dragPhoto=null};
addEventListener('keydown',e=>{
  if($('guide').open)return;
  if(e.key==='Escape'){
    if(!album.hidden)show('scene');
    else if(body.classList.contains('focus'))focus();
    else finish();
  }else if(e.key==='ArrowLeft'&&!album.hidden)action('prev');
  else if(e.key==='ArrowRight'&&!album.hidden)action('next');
});
enableGestures({act:action,moveHand:guide,chooseByHand:n=>{
  if(!body.classList.contains('opening')&&n<2)galaxy(n===1);
}});

// A short original music-box phrase. No microphone or external audio is used.
let audio,timer;
const tune=[76,79,83,86,88,83,79,0,74,78,81,83,86,81,78,0,72,76,79,83,84,83,79,76,71,74,78,81,79,78,74,0];
$('music').onclick=async()=>{
  const on=$('music').getAttribute('aria-pressed')==='false';
  if(on){
    try{
      audio=new (window.AudioContext||window.webkitAudioContext)();
      await audio.resume();
    }catch{return notice('当前浏览器无法播放音乐')}
    let step=0;
    function bell(){
      const note=tune[step++%tune.length],t=audio.currentTime;
      if(!note)return;
      for(const [partial,level] of [[1,.085],[2.01,.022],[3.98,.007]]){
        const osc=audio.createOscillator(),gain=audio.createGain();
        osc.frequency.value=440*2**((note-69)/12)*partial;
        gain.gain.setValueAtTime(.0001,t);
        gain.gain.exponentialRampToValueAtTime(level,t+.022);
        gain.gain.exponentialRampToValueAtTime(.0001,t+2.9/partial);
        osc.connect(gain).connect(audio.destination);osc.start(t);osc.stop(t+3);
      }
    }
    bell();timer=setInterval(bell,425);
  }else{clearInterval(timer);audio.close()}
  $('music').setAttribute('aria-pressed',String(on));
  $('music').title=$('music').ariaLabel=on?'关闭音乐':'开启音乐';
};
