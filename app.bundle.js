import {enableGestures} from './hands.js';

const $=id=>document.getElementById(id);
if(matchMedia('(pointer:fine)').matches)$('connection').textContent='拖动旋转 · 点照片放大 · 滚轮缩放';
const icon=id=>'<svg aria-hidden="true"><use href="./vendor/tabler/icons.svg#'+id+'"></use></svg>';
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
for(const dialog of document.querySelectorAll('dialog')){
  const close=document.createElement('button');
  close.className='close';close.ariaLabel='关闭';close.innerHTML=icon('x');
  close.onclick=()=>dialog.close();dialog.append(close);
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const box=dialog.getBoundingClientRect();
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close();
  });
}
$('help').onclick=()=>$('guide').showModal();
$('settings').onclick=()=>$('options').showModal();
$('album').onclick=()=>$('gallery').showModal();
$('fullscreen').onclick=()=>{
  const on=document.body.classList.toggle('focus');
  $('fullscreen').innerHTML=icon(on?'minimize':'maximize');
  $('fullscreen').ariaLabel=on?'返回操作':'全屏欣赏';
};

let photos=[],current=-1,peeking=false;
const viewer=$('viewer');
function show(index){
  if(!photos.length)return;
  current=(index+photos.length)%photos.length;
  const photo=photos[current];
  $('large').src=photo.src;
  $('large').onerror=()=>{if(photo.thumb){$('large').onerror=null;$('large').src=photo.thumb}};
  $('title').textContent=$('large').alt=photo.title;
  $('index').textContent=(current+1)+' / '+photos.length;
  if(!viewer.open)viewer.showModal();
}
function album(items){
  photos.filter(p=>p.src.startsWith('blob:')).forEach(p=>URL.revokeObjectURL(p.src));
  photos=items;current=-1;
  $('total').textContent=items.length;
  for(const key of ['stack','photos','lockets'])$(key).replaceChildren();
  items.forEach(({src,title,thumb:small},i)=>{
    const thumb=new Image();
    thumb.src=small||src;thumb.alt=title;thumb.draggable=false;
    if(i<2)$('stack').append(thumb.cloneNode());
    for(const key of ['photos','lockets']){
      const button=document.createElement('button');
      button.append(thumb.cloneNode());button.onclick=()=>show(i);
      $(key).append(button);
    }
  });
}
$('choose').onclick=()=>$('upload').click();
$('upload').onchange=async e=>{
  const files=Array.from(e.target.files);e.target.value='';
  if(!files.length)return;
  if(files.length>21||files.some(f=>!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size>25*1024**2)){
    $('note').textContent='请选择 1 至 21 张 JPG、PNG 或 WebP，每张不超过 25 MB';return;
  }
  $('choose').disabled=true;
  const items=[];
  try{
    for(const file of files){
      const img=new Image();img.src=URL.createObjectURL(file);
      items.push({src:img.src,title:'冬日回忆 '+(items.length+1)});
      await img.decode();
    }
    album(items);$('gallery').close();
    $('note').textContent='照片仅保存在本次浏览中';
  }catch{
    items.forEach(p=>URL.revokeObjectURL(p.src));$('note').textContent='有照片无法打开，请换张试试';
  }finally{$('choose').disabled=false}
};
$('prev').onclick=()=>show(current-1);
$('next').onclick=()=>show(current+1);
let swipe;
viewer.ontouchstart=e=>swipe=e.touches[0].clientX;
viewer.ontouchend=e=>{
  const dx=e.changedTouches[0].clientX-swipe;
  if(Math.abs(dx)>45)show(current-Math.sign(dx));
};
document.addEventListener('keydown',e=>{
  if(viewer.open&&['ArrowLeft','ArrowRight'].includes(e.key))show(current+(e.key==='ArrowLeft'?-1:1));
  if(e.key==='Escape'&&document.body.classList.contains('focus')&&!document.querySelector('dialog[open]'))$('fullscreen').click();
});

let sound,song,note=0;
$('music').onclick=async()=>{
  if(!sound)sound=new (window.AudioContext||window.webkitAudioContext)();
  if(song){clearInterval(song);song=null;await sound.suspend()}
  else{
    await sound.resume();
    const notes=[4,4,4,null,4,4,4,null,4,7,0,2,4,null,null,null,5,5,5,5,5,4,4,4,4,2,2,4,2,null,7,null];
    function chime(){
      const k=notes[note++%notes.length];if(k===null)return;
      const t=sound.currentTime;
      const osc=sound.createOscillator(), gain=sound.createGain();
      osc.frequency.value=523.25*2**(k/12);
      gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.055,t+.015);
      gain.gain.exponentialRampToValueAtTime(.0001,t+1.6);
      osc.connect(gain).connect(sound.destination);osc.start();osc.stop(t+1.65);
    }
    chime();song=setInterval(chime,340);
  }
  $('music').innerHTML=icon(song?'music':'music-off');
  $('music').ariaLabel=song?'关闭铃声':'开启铃声';
  $('music').setAttribute('aria-pressed',String(!!song));
};

let scene;
const modes=document.querySelectorAll('nav button');
function change(shape){
  scene?.change(shape);
  modes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.shape===shape)));
}
modes.forEach(b=>b.onclick=()=>change(b.dataset.shape));
enableGestures({
  change,moveHand:x=>scene?.moveHand(x),
  peek(){if(photos.length){peeking=true;show(current+1)}},
  release(){if(peeking&&viewer.open)viewer.close();peeking=false}
});
viewer.onclose=()=>peeking=false;
import config from './custom-config.json' with {type:'json'};
album(config.photos);
import('./snowlight.js').then(module=>{
  scene=module;change(document.querySelector('nav [aria-pressed=true]').dataset.shape);
  $('loading').hidden=true;
}).catch(e=>{
  console.error(e);
  $('loading').textContent='当前浏览器无法绘制星光，请用系统浏览器打开';
});
