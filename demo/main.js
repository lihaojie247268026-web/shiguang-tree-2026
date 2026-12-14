import {change,drag,guide,selectShape} from './scene.js';
import {enableGestures} from './camera.js';
import config from '../custom-config.json' with {type:'json'};

const $=id=>document.getElementById(id);
const photos=config.photos, count=photos.length;
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const number=n=>String(n).padStart(2,'0');
const svg={
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  pick:'<path d="M18 12v8H3V5h9M4 17l4-5 5 5 2-2 3 3M18 2l1.35 3.65L23 7l-3.65 1.35L18 12l-1.35-3.65L13 7l3.65-1.35Z"/>'
};
document.querySelectorAll('[data-i]').forEach(el=>{
  const id=el.dataset.i;
  el.outerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(svg[id]||'<use href="../vendor/tabler/icons.svg#'+id+'"></use>')+'</svg>';
});

const body=document.body, hint=$('hint'), slide=$('slide'), gallery=$('gallery');
// The recipient travels only in the link's fragment, never in a server request.
function dedicate(){
  const name=new URLSearchParams(location.hash.slice(1)).get('to')?.trim();
  $('dedication').textContent=name?Array.from(name).slice(0,8).join('')+'专属':'';
  $('dedication').hidden=!name;
  body.classList.toggle('personal',!!name);
}
dedicate();
addEventListener('hashchange',dedicate);
const shapes=Array.from($('shapes').querySelectorAll('button'));
const greetings=['Merry Christmas','Starry Night','Christmas Wishes','With Love'];
const sceneHint=()=>body.classList.contains('tracking')?'1 至 4 指切换形态 · 比 OK 抽照片':'轻触粒子或比 OK，抽取一张照片';
let shape=0,mode='scene',index=0,stepTimer,down;
function choose(n){
  if(shape===n)return;
  shape=n;
  body.dataset.shape=shapes[n].dataset.form;
  shapes.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
  selectShape(n);
}
function chooseByHand(n){
  if(mode==='scene'&&n!==shape){cancel();choose(n);show('scene')}
}
shapes.forEach((button,n)=>button.onclick=()=>{cancel();chooseByHand(n)});
const frameTime=reduced?0:740;
function picture(i){
  const p=photos[i],img=new Image();
  img.alt=p.title;img.draggable=false;img.src='../'+p.thumb;
  const full=new Image();
  full.onload=()=>{img.src=full.src};
  full.src='../'+p.src;
  return img;
}
function populate(){
  const tilt=[-5,2,-3,5,-3,3,-2];
  for(let i=0;i<count;i++){
    const card=document.createElement('button');
    card.className='frame';card.style.setProperty('--tilt',tilt[i]+'deg');
    card.style.setProperty('--delay',i*.068+'s');
    card.append(picture(i));card.onclick=()=>{cancel();show('one',i)};
    gallery.append(card);
  }
  for(const card of gallery.children){
    card.style.setProperty('--x',((gallery.clientWidth-card.offsetWidth)/2-card.offsetLeft)+'px');
    card.style.setProperty('--y',((gallery.clientHeight-card.offsetHeight)/2-card.offsetTop)+'px');
  }
}
function cancel(){
  if(!body.classList.contains('playing'))return;
  clearTimeout(stepTimer);
  body.classList.remove('playing');
  $('play').ariaLabel=$('play').querySelector('span').textContent='播放演示';
}
function show(next,i=index,dir=1){
  const prev=mode;
  for(const [key,el] of [['one',$('solo')],['all',gallery]]){
    if(key===next){
      el.getAnimations().forEach(a=>a.cancel());
      el.inert=false;el.hidden=false;
    }else if(key===prev){
      el.inert=true;
      const close=el.animate([{opacity:1,transform:'none'},{opacity:0,transform:'rotate(-18deg) scale(.08)'}],
        {duration:reduced?0:445,fill:'forwards',easing:'cubic-bezier(.55,0,.7,.35)'});
      close.onfinish=()=>{
        if(mode!==key){
          el.hidden=true;
          if(key==='one')slide.replaceChildren();
        }
        close.cancel();
      };
    }
  }
  mode=body.dataset.mode=next;
  index=(i+count)%count;
  const scene=mode==='scene',one=mode==='one',all=mode==='all';
  change(mode,dir);
  const title=document.querySelector('h1');
  title.textContent=scene?greetings[shape]:all?'冬日相册':photos[index].title;
  $('counter').textContent=scene?'':one?number(index+1)+' / '+number(count):number(count)+'   MOMENTS';
  hint.textContent=scene?sceneHint():one?'左右滑动或挥手翻页，握拳收回':'轻点照片放大，握拳收回';
  $('all').hidden=all;$('draw').hidden=one;$('back').hidden=scene;
  $('shapes').hidden=!scene;
  $('back').querySelector('span').textContent='回到'+shapes[shape].querySelector('span').textContent;
  $('all').classList.toggle('gold',one);
  $('draw').querySelector('span').textContent=scene?'抽一张照片':'随机看一张';
  if(one&&prev!=='one')slide.replaceChildren();
  const old=slide.lastElementChild;
  if(one){
    const card=document.createElement('div');card.className='frame';
    card.classList.toggle('tall',index===0);
    card.append(picture(index));slide.append(card);
    const start=prev==='one'?'translate3d('+dir*86+'vw,0,-280px) rotateY('+dir*-60+'deg) rotate('+dir*12+'deg)':'translateZ(-850px) rotateY(-100deg) scale(.05)';
    card.animate([{opacity:0,transform:start},{opacity:1,transform:'translateZ(60px) rotateY(6deg) rotate(-2deg)',offset:.76},{opacity:1,transform:'none'}],
      {duration:frameTime,easing:'cubic-bezier(.14,.75,.2,1)'});
    if(old){
      const anim=old.animate([{opacity:1,transform:old.style.transform||'none'},{opacity:0,transform:'translate3d('+(-dir*81)+'vw,0,-200px) rotateY('+(dir*56)+'deg)'}],
        {duration:frameTime*.6,fill:'forwards',easing:'ease-in'});
      anim.onfinish=()=>old.remove();
    }
  }
  if(all&&!gallery.childElementCount)populate();
  if(!reduced)title.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:530});
}
function act(action){
  cancel();
  if(action==='pick')show('one',mode==='scene'?index:index+1);
  else if(action==='next'||action==='prev'){
    const dir=action==='next'?1:-1;
    show('one',mode==='scene'?(dir===1?0:count-1):index+dir,dir);
  }else if(action!==mode)show(action);
}
$('all').onclick=()=>act('all');
$('back').onclick=()=>act('scene');
$('draw').onclick=()=>{cancel();show('one',(index+1+Math.floor(Math.random()*(count-1)))%count)};
$('next').onclick=()=>act('next');
$('prev').onclick=()=>act('prev');
$('play').onclick=()=>{
  if(body.classList.contains('playing'))return cancel();
  body.classList.add('playing');
  $('play').ariaLabel=$('play').querySelector('span').textContent='停止演示';
  const cues=[
    [0,'scene',0,1,0],[2200,'scene',0,1,1],[3400,'scene',0,1,2],
    [3400,'scene',0,1,3],[3400,'one',1,1],[2400,'one',2,1],
    [1950,'one',1,-1],[1850,'all',1,1],[3100,'scene',1,-1],[2400,'scene',0,1,0]
  ];
  function advance(){
    const [,next,i,dir,form]=cues.shift();
    if(form!==undefined)choose(form);
    show(next,i,dir);
    if(cues.length)stepTimer=setTimeout(advance,cues[0][0]);
    else cancel();
  }
  advance();
};
function zoom(){
  const on=body.classList.toggle('immersive');
  const button=$('expand');
  button.setAttribute('aria-pressed',String(on));
  button.title=button.ariaLabel=on?'还原画面':'放大画面';
}
$('expand').onclick=()=>{cancel();zoom()};
$('help').onclick=()=>{cancel();$('guide').showModal()};
$('try').onclick=$('close').onclick=()=>$('guide').close();
$('start').addEventListener('click',cancel);
document.addEventListener('keydown',e=>{
  if($('guide').open)return;
  if(/^[1-4]$/.test(e.key)){
    cancel();choose(Number(e.key)-1);show('scene');
  }
  if(e.key==='Escape'){
    if(mode==='scene'&&body.classList.contains('immersive'))zoom();
    else act('scene');
  }
  if(e.key==='ArrowRight')act('next');
  if(e.key==='ArrowLeft')act('prev');
});
const stage=$('stage');
stage.onpointerdown=e=>{
  if(e.target.closest('button')||!e.isPrimary)return;
  cancel();
  down={x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,id:e.pointerId};
  stage.setPointerCapture(e.pointerId);
};
stage.onpointermove=e=>{
  if(down?.id!==e.pointerId)return;
  const dx=e.clientX-down.x;
  if(mode==='scene')drag(e.clientX-down.lastX,e.clientY-down.lastY);
  if(mode==='one'){
    const card=slide.lastElementChild;
    card.style.transform='translateX('+dx*.8+'px) rotateY('+dx*.045+'deg) rotate('+dx*.028+'deg)';
  }
  down.lastX=e.clientX;down.lastY=e.clientY;
};
function reset(){
  if(down&&mode==='one'){
    const card=slide.lastElementChild;
    card.style.transition='transform .32s';card.style.transform='';
  }
  down=null;
}
stage.onpointerup=e=>{
  if(e.pointerId!==down?.id)return;
  const dx=e.clientX-down.x,dy=e.clientY-down.y;
  if(mode!=='scene'&&Math.abs(dx)>Math.max(38,Math.abs(dy)*1.2))act(dx<0?'next':'prev');
  else if(mode==='scene'&&Math.hypot(dx,dy)<10)act('pick');
  else reset();
  down=null;
};
stage.onpointercancel=reset;
enableGestures({act,moveHand:guide,chooseByHand});
new MutationObserver(()=>{if(mode==='scene')hint.textContent=sceneHint()})
  .observe(body,{attributes:true,attributeFilter:['class']});
hint.textContent=sceneHint();
$('loading').hidden=true;
