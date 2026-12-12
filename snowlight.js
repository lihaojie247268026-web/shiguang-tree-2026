import * as T from './vendor/three/build/three.module.js';

const {sin,cos,PI,random:rand}=Math, tau=PI*2, noise=()=>rand()-.5;
const ice=[.49,.93,1], pine=[.095,.58,.66], mist=[.22,.68,1], gold=[1,.59,.18], ivory=[1,.92,.72], rose=[1,.22,.4];
const $=id=>document.getElementById(id);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const scene=new T.Scene(), camera=new T.OrthographicCamera(-4,4,4,-4,.1,40);
camera.position.z=12;
const renderer=new T.WebGLRenderer({alpha:true,antialias:true});
$('scene').append(renderer.domElement);
const tree=new T.Group();
scene.add(tree);
let cx,cy,unit,ratio,scale=1,zoom=1,yaw=0,pitch=0,steer=0,shape='tree',time=0;
let turning=!reduced;
$('spin').checked=turning;
$('spin').onchange=e=>turning=e.target.checked;

const count=18400;
const layouts={};
for(const key of ['tree','cloud','ring','heart']) layouts[key]=new Float32Array(count*6);
const traits=new Float32Array(count*3);
for(let i=0;i<count;i++){
  const v=rand(), strand=v<.122, jewel=v>.988, dust=v>.87&&!jewel;
  let color=rand()<.26?ice:rand()<.4?mist:pine;
  let x,y,z, size=2.2+rand()*4.9;
  // Each branch curves out from one of thirteen tiers, then dips at its tip.
  const tier=Math.floor(Math.sqrt(rand())*13), f=(tier+.6)/13, n=13+tier;
  const u=.1+.9*Math.sqrt(rand()), a=tier*2.4+tau*Math.floor(n*rand())/n+.6*u+noise()*.11;
  let r=(.12+1.54*f)*u, h=1.98-3.4*f-.43*u*u+noise()*.19;
  x=cos(a)*r; z=sin(a)*r; y=h;
  if(dust){
    r+=rand()*.35; x=cos(a)*r; z=sin(a)*r; y+=noise()*.48;
    color=rand()<.4?ivory:ice; size=rand()*4+1;
  }
  if(strand){
    const t=rand(), phi=t*tau*3.8-.95;
    r=.026+t*1.8+noise()*.052;
    x=r*cos(phi);z=r*sin(phi);y=1.94-3.57*t-.07*t*sin(phi)+noise()*.047;
    color=rand()<.16?ivory:[1,.49,.12]; size=4.5+rand()*4;
  }
  if(jewel){
    r=.11+1.51*f; x=r*cos(a); z=r*sin(a);
    color=rand()<.38?[1,.086,.12]:gold;size=10+rand()*15;
  }
  const glint=!jewel&&rand()<.018;
  if(glint){size=16+rand()*17;color=strand?gold:ivory}
  layouts.tree.set([x,y,z,...color],6*i);
  const t=rand(), b=tau*rand(), q=tau*rand();
  const arm=i%5*tau/5+6.1*t+noise()*(strand?.1:.57);
  const d=1.97*t+.16*noise(), dy=noise()*(.14+rand()*.61);
  layouts.cloud.set([cos(arm)*d, sin(arm)*d*.67+dy+.18*d*cos(arm),sin(arm)*d*.75,
    ...(strand||jewel?gold:t>.64?ice:rand()<.5?[.58,.36,1]:mist)],6*i);
  const twist=b*18+q*.2, rho=strand?.32:rand()*.39, ring=1.44+rho*cos(strand?twist:q);
  layouts.ring.set([cos(b)*ring, sin(b)*ring, rho*sin(strand?twist:q), ...color],6*i);
  const k=strand?.84:Math.sqrt(1-t*t)*.7+.3;
  layouts.heart.set([1.75*k*sin(b)**3, .11*k*(13*cos(b)-5*cos(2*b)-2*cos(3*b)-cos(4*b))+.19,
    noise()*1.25*Math.sqrt(1-k*k), ...(strand?gold:rand()<.23?[1,.54,.74]:rose)],6*i);
  traits.set([size,rand()*tau,jewel?2:glint?1:0],i*3);
}

const data=layouts.tree.slice(), geo=new T.BufferGeometry();
const buffer=new T.InterleavedBuffer(data,6).setUsage(T.DynamicDrawUsage);
geo.setAttribute('position',new T.InterleavedBufferAttribute(buffer,3,0));
geo.setAttribute('tint',new T.InterleavedBufferAttribute(buffer,3,3));
geo.setAttribute('trait',new T.BufferAttribute(traits,3));
const uniforms={clock:{value:0},px:{value:1},light:{value:1},spark:{value:.85},pulse:{value:0}};
const material=new T.ShaderMaterial({
  uniforms,transparent:true,premultipliedAlpha:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`
    attribute vec3 tint,trait;
    uniform float clock,px,spark,pulse;
    varying vec3 hue; varying float kind;
    void main(){
      vec3 p=position;
      float phase=clock*(1.7+trait.y*.37)+trait.y*23.;
      float twinkle=sin(phase)*.32+.68;
      kind=trait.z;
      p.y+=.013*sin(phase*.39);
      p+=pulse*vec3(.11*sin(trait.y),.15*cos(trait.y),.2);
      vec4 view=modelViewMatrix*vec4(p,1.);
      float front=clamp(.81+.26*(view.z+12.),.34,1.);
      hue=tint*front*(1.+spark*(twinkle-.66));
      gl_Position=projectionMatrix*view;
      gl_PointSize=max(1.,trait.x*px*(.75+front*.24)*(kind==1.?twinkle:1.));
    }`,
  fragmentShader:`
    varying vec3 hue; varying float kind;
    uniform float light;
    void main(){
      vec2 p=gl_PointCoord*2.-1.;
      float r=length(p);
      if(r>1.)discard;
      float glow=pow(1.-r,3.);
      vec3 c=hue*(glow*.72+1.08*exp(-r*r*19.));
      if(kind>.5){
        if(kind<1.5){
          float beams=pow(1.-min(abs(p.x),abs(p.y)),32.)*(1.-r);
          c=hue*(glow*.47+beams*1.45+2.*exp(-r*r*70.));
        }else{
          c=hue*(.63*glow+1.24*(1.-smoothstep(.29,.36,r)));
          c+=vec3(1.,.89,.71)*exp(-100.*dot(p+.095,p+.095));
        }
      }
      gl_FragColor=vec4(c*light,max(max(c.r,c.g),c.b)*.58);
    }`
});
const stars=new T.Points(geo,material);
stars.frustumCulled=false;tree.add(stars);

// A folded gold star and a soft halo catch the light above the tree.
const crown=new T.Group(), faces=[], shades=[];
for(let i=0;i<10;i++){
  const point=j=>{
    const a=j*PI/5, r=j%2?.119:.27;
    return [sin(a)*r,cos(a)*r,0];
  };
  faces.push(0,0,.095,...point(i),...point(i+1));
  const c=new T.Color([0xfff6c3,0xffbd4f,0xffdd75,0xffa93e,0xffe697][i%5]);
  for(let j=0;j<3;j++)shades.push(...c.toArray());
}
const facet=new T.BufferGeometry();
facet.setAttribute('position',new T.Float32BufferAttribute(faces,3));
facet.setAttribute('color',new T.Float32BufferAttribute(shades,3));
crown.add(new T.Mesh(facet,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})));
const halo=document.createElement('canvas');halo.width=halo.height=128;
const brush=halo.getContext('2d'), gradient=brush.createRadialGradient(64,64,0,64,64,64);
gradient.addColorStop(0,'#ffca5d');gradient.addColorStop(.33,'#ffa42c55');gradient.addColorStop(1,'#ffac4a00');
brush.fillStyle=gradient;brush.fillRect(0,0,128,128);
const glow=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(halo),blending:T.AdditiveBlending,depthWrite:false}));
glow.scale.setScalar(1.15);glow.position.z=-.1;crown.add(glow);
crown.position.y=2.075;scene.add(crown);

const ripple=new T.Group();
for(let i=0;i<4;i++){
  const ring=new T.Mesh(new T.RingGeometry(1.53+i*.165,1.536+i*.165,192),
    new T.MeshBasicMaterial({color:i===1?0xffdc97:0x69dbff,transparent:true,opacity:.65-i*.11,side:T.DoubleSide}));
  ring.rotation.x=-1.443;ring.position.y=-2.02;ripple.add(ring);
}
scene.add(ripple);
const snowPos=new Float32Array(3*470), flakes=new T.BufferGeometry();
for(let i=0;i<snowPos.length;i++)snowPos[i]=rand();
flakes.setAttribute('position',new T.BufferAttribute(snowPos,3));
const snow=new T.Points(flakes,new T.ShaderMaterial({
 uniforms:{clock:uniforms.clock,dpr:{value:1}},transparent:true,depthWrite:false,
 vertexShader:`
   uniform float clock,dpr;
   void main(){
     vec3 p=position;
     p.y=fract(p.y-clock*(.012+p.z*.036));
     p.x+=.024*sin(clock*.65+p.z*41.);
     gl_Position=vec4(p.xy*2.12-1.06,.1,1.);
     gl_PointSize=dpr*(1.+4.*p.z*p.z);
   }`,
 fragmentShader:`
   void main(){gl_FragColor=vec4(.87,.95,1.,.7*(1.-smoothstep(.0,.5,length(gl_PointCoord-.5))));}`
}));
snow.frustumCulled=false;scene.add(snow);
$('snow').onchange=e=>snow.visible=e.target.checked;

function resize(){
  const rect=$('stage').getBoundingClientRect();
  cx=rect.x+rect.width/2; cy=rect.y+rect.height/2;
  unit=Math.min(rect.height/4.98,rect.width/4.15);
  const q=$('quality').value;
  ratio=Math.min(devicePixelRatio,q==='high'?2.5:q==='low'?1:1.65);
  geo.setDrawRange(0,q==='low'?10600:count);
  snow.material.uniforms.dpr.value=ratio;
  renderer.setPixelRatio(ratio);
  renderer.setSize(innerWidth,innerHeight);
  Object.assign(camera,{left:-cx/unit,right:(innerWidth-cx)/unit,top:cy/unit,bottom:(cy-innerHeight)/unit});
  camera.updateProjectionMatrix();
}
resize();
new ResizeObserver(resize).observe($('stage'));
window.addEventListener('resize',resize);
$('quality').onchange=resize;

let source, started=-5, oldYaw=1, treeWeight=1, orbit=0;
export function change(next){
  if(next===shape)return;
  started=time;source=data.slice();oldYaw=treeWeight;shape=next;
  zoom=1;pitch=0;steer=0;
}
export function moveHand(x){
  steer=x*1.45;
}
const pointer=new Map();
const distance=()=>{const [a,b]=[...pointer.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
const canvas=renderer.domElement;
let down,burstTime=-2;
const burst=new T.Group();
for(let i=0;i<28;i++){
  const s=new T.Sprite(glow.material);
  s.scale.setScalar(.12+rand()*.17);burst.add(s);
}
scene.add(burst);
canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId);
  pointer.set(e.pointerId,{x:e.clientX,y:e.clientY});down=pointer.size===1?pointer.get(e.pointerId):null;
};
const clamp=v=>Math.min(1.45,Math.max(.62,v));
canvas.onpointermove=e=>{
  if(!pointer.has(e.pointerId))return;
  const p=pointer.get(e.pointerId), d=pointer.size===2?distance():0;
  pointer.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(d)zoom=clamp(zoom*distance()/d);
  else{
    const dx=e.clientX-p.x;
    if(shape==='tree')yaw+=dx*.012;
    else steer=Math.max(-1,Math.min(1,steer+dx*.009));
    pitch=Math.max(-.48,Math.min(.48,pitch+(e.clientY-p.y)*.006));
  }
};
canvas.onlostpointercapture=e=>pointer.delete(e.pointerId);
canvas.onpointerup=e=>{
  if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<8){
    burst.position.set((e.clientX-cx)/unit,(cy-e.clientY)/unit,3);
    burstTime=time;
  }
  pointer.delete(e.pointerId);
};
canvas.onwheel=e=>zoom=clamp(zoom*Math.exp(-e.deltaY*.001));

const photoPos=new T.Vector3(), orbitPos=new T.Vector3();
function hangPhotos(){
  const list=$('lockets').children, n=list.length;
  for(let i=0;i<n;i++){
    const f=(i+.85)/(n+.25), angle=i*2.4+.8, r=.16+1.59*f;
    photoPos.set(r*sin(angle),1.68-3.34*f,r*cos(angle));
    const a=tau*i/n+orbit, d=shape==='ring'?1.49:1.62;
    orbitPos.set(d*sin(a),d*cos(a),.1);
    photoPos.lerp(orbitPos,1-treeWeight).applyMatrix4(tree.matrixWorld);
    const {x,y,z}=photoPos;
    const el=list[i], depth=Math.min(1,Math.max(0,1+treeWeight*(z*2.65-.18)));
    const w=Math.max(32,Math.min(82,unit*(n>14?.35:.46)))*scale;
    el.style.width=w+'px';el.style.height=w*1.15+'px';
    el.style.opacity=depth;el.style.visibility=depth<.1?'hidden':'visible';
    el.style.transform='translate3d('+(cx+x*unit)+'px,'+(cy-y*unit)+'px,0) translate(-50%,-50%) rotate('+(9*sin(angle))+'deg) scale('+(.8+.2*depth)+')';
  }
}

let last=performance.now();
function frame(now){
  requestAnimationFrame(frame);
  const dt=Math.min(.06,(now-last)/1000);last=now;time+=dt;
  const p=Math.min(1,(time-started)/(reduced?.22:1.22)), ease=p*p*(3-2*p);
  if(source){
    const target=layouts[shape];
    for(let i=0;i<data.length;i++)data[i]=source[i]+(target[i]-source[i])*ease;
    buffer.needsUpdate=true;
    treeWeight=oldYaw*(1-ease)+(shape==='tree'?ease:0);
    if(p===1)source=null;
  }
  if(turning&&!pointer.size){yaw+=dt*.118;orbit+=dt*.058}
  scale+=(zoom-scale)*Math.min(1,dt*9);
  const swirl=sin(p*PI);
  const spin=(yaw-tau*Math.round(yaw/tau))*treeWeight+steer+swirl*.72;
  tree.rotation.y+=Math.atan2(sin(spin-tree.rotation.y),cos(spin-tree.rotation.y))*Math.min(1,dt*10);
  tree.rotation.x=pitch+.12*treeWeight;
  tree.rotation.z=turning?(1-treeWeight)*.085*sin(time*.68):0;
  tree.scale.setScalar(scale*(1+.11*swirl));
  tree.updateMatrixWorld();
  crown.position.y=2.075*scale; crown.rotation.y=.36*sin(time);
  crown.scale.setScalar(treeWeight*scale);
  ripple.scale.setScalar(scale);
  ripple.visible=shape!=='ring';
  uniforms.clock.value=reduced?0:time;
  uniforms.px.value=ratio*Math.max(.57,unit/145)*scale;
  uniforms.pulse.value=swirl;
  uniforms.light.value=$('light').value/100;
  uniforms.spark.value=$('spark').value/100;
  const age=(time-burstTime)/.8;
  burst.visible=age<1;
  if(burst.visible)burst.children.forEach((s,i)=>{
    const d=Math.sqrt(age)*(.36+.65*(i%3)/3);
    s.position.set(sin(i*2.4)*d,cos(i*2.4)*d-.32*age*age,0);
    s.scale.setScalar(.23*(1-age));
  });
  hangPhotos();
  renderer.render(scene,camera);
}
requestAnimationFrame(frame);
