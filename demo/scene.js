import * as T from '../vendor/three/build/three.module.js';

const $=id=>document.getElementById(id);
const {sin,cos,PI,random:rand}=Math, tau=2*PI, jitter=()=>rand()-.5, clamp=v=>Math.min(1,Math.max(0,v));
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const phone=matchMedia('(pointer:coarse)').matches;
const scene=new T.Scene(), camera=new T.PerspectiveCamera(40,1,.1,80);
const renderer=new T.WebGLRenderer({antialias:false,alpha:true,powerPreference:'high-performance'});
$('screen').append(renderer.domElement);
camera.position.z=12;
const time={value:0}, open={value:0}, pulse={value:0}, spin={value:0}, intro={value:0};
const pixel={value:1}, aspect={value:1}, direction={value:1}, wall={value:0};
let rot=0,tilt=0,rotGoal=0,tiltGoal=0,drift=0;
const pace=reduce?0:1;

function fit(){
  const w=innerWidth,h=innerHeight,b=$('bounds').getBoundingClientRect();
  const center=b.y+b.height*.5;
  const unit=Math.min(b.height/5.08,w/4.44);
  const dpr=Math.min(devicePixelRatio,phone?1.6:1.8);
  renderer.setPixelRatio(dpr);renderer.setSize(w,h);
  camera.fov=2*Math.atan(h/(24*unit))*180/PI;
  camera.setViewOffset(w,h,0,h*.5-center,w,h);
  camera.updateProjectionMatrix();
  pixel.value=Math.max(.55,unit/140)*dpr;
  aspect.value=Math.min(1.53,Math.max(.77,w/h));
}
fit();
addEventListener('resize',fit);

const additive={transparent:true,depthTest:false,depthWrite:false,blending:T.AdditiveBlending,premultipliedAlpha:true};
function field(attributes,uniforms,vertexShader,fragmentShader){
  const geo=new T.BufferGeometry();
  for(const [key,[values,size]] of Object.entries(attributes))
    geo.setAttribute(key,new T.Float32BufferAttribute(values,size));
  const points=new T.Points(geo,new T.ShaderMaterial({...additive,uniforms,vertexShader,fragmentShader}));
  points.frustumCulled=false;
  scene.add(points);
  return points;
}

// Long, wavering curtains of polar light. Each strand has its own depth.
const sky=document.createElement('canvas');sky.width=1250;sky.height=440;
const ctx=sky.getContext('2d');
for(let sheet=0;sheet<3;sheet++){
  const phase=sheet*1.21;
  for(let i=0;i<1800;i++){
    const u=i/1800,x=u*sky.width;
    const y=180+sheet*44+sin(u*6.3+sheet*2)*57+sin(u*14.2+sheet+phase)*22+sin(u*32)*6;
    const h=95+42*sin(16*u)+42*rand()+72*sheet;
    const g=ctx.createLinearGradient(0,y,0,y-h);
    const c=sheet===0?'38,129,206':sheet===1?'44,210,209':'58,252,164';
    g.addColorStop(0,'rgba('+c+',0)');g.addColorStop(.11,'rgba('+c+',.44)');
    g.addColorStop(.32,'rgba('+c+',.22)');g.addColorStop(1,'rgba('+c+',0)');
    ctx.fillStyle=g;ctx.globalAlpha=.17+rand()*.55;
    ctx.fillRect(x,y-h,1.4,h);
  }
}
$('aurora').append(sky);
const dots=[],scales=[];
for(let i=0;i<1150;i++){
  dots.push(rand()*2-1,rand()*2-1,rand());
  scales.push(.7+rand()**4*5,rand()*tau);
}
field({position:[dots,3],seed:[scales,2]},{time,pixel,open,pulse},`
  uniform float time,pixel,open,pulse;
  attribute vec2 seed;varying vec3 c;
  void main(){
    vec2 p=position.xy;
    float z=position.z;
    p.y=mod(p.y+time*(.006+.06*z*z)+1.,2.)-1.;
    p.x+=sin(time*.46+seed.y)*.025;
    p*=1.+pulse*z*.66;
    gl_Position=vec4(p,0.,1.);
    gl_PointSize=max(1.,pixel*seed.x*(.95+pulse));
    c=mix(vec3(.53,.95,1.),vec3(1.,.73,.32),step(.65,z))*(.52+.37*sin(seed.y+time*1.7))*(1.-.43*open);
  }`,`
  varying vec3 c;
  void main(){float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(c*(1.-smoothstep(.05,1.,d)),0.);}`);

// Branches, twisted gold filaments, baubles and reflections share a single draw call.
const pine=[.05,.49,.35], jade=[.09,.92,.63], frost=[.48,.96,.91], gold=[1,.50,.095], warm=[1,.83,.44];
const pos=[],tint=[],info=[],halo=[];
function mote(x,y,z,color,size,kind=0,strength=1){
  pos.push(x,y,z);tint.push(...color);
  info.push(size,kind,rand()*tau,strength);
  const q=tau*rand(),rad=1.79+.11*sin(6*q+rand())+jitter()*(rand()<.78?.27:1.15);
  halo.push(rad*cos(q),rad*sin(q),jitter()*1.7);
}
for(let l=0;l<15;l++){
  const f=(l+.5)/15,n=13+l;
  for(let branch=0;branch<n;branch++){
    const a=tau*branch/n+2.4*l, spread=.98+jitter()*.19;
    for(let i=0;i<(phone?48:72);i++){
      const u=.05+.95*Math.sqrt(rand()), r=(.07+1.42*f)*spread*u;
      const angle=a+.39*u+jitter()*.155;
      const y=1.90-f*3.4-(.16+.24*f)*u*u+jitter()*.128;
      const color=rand()<.09?warm:rand()<.11?frost:rand()<.49?jade:pine;
      mote(r*cos(angle),y,r*sin(angle),color,2.4+rand()*5,0,.45+rand()*.46);
    }
    const r=(.075+1.42*f)*spread;
    mote(r*cos(a+.39),1.75-f*3.65,r*sin(a+.39),rand()>.38?warm:frost,16+rand()*15,1,rand()*.7+.5);
  }
}
for(let i=0;i<165;i++){
  const f=Math.sqrt(rand()),a=i*2.39996,r=.04+1.44*f;
  mote(r*cos(a),1.86-3.68*f,r*sin(a),i%4?[1,.47,.055]:[1,.035,.035],14+rand()*18,2,1);
}
for(let strand=0;strand<6;strand++){
  for(let i=0;i<900;i++){
    const u=i/900,a=u*tau*3.67-1.56+.062*strand+.06*sin(u*26+strand);
    const r=.05+u*1.75+strand*.009;
    const d=i%12===0?.09:.018;
    const y=1.91-3.71*u-.028*u*sin(a)+.048*sin(30*u+strand*.96)+jitter()*d;
    const spark=i%87===0;
    mote(r*cos(a)+jitter()*d,y,r*sin(a),strand%3===0?warm:gold,spark?31:3+rand()*4.9,spark?1:3,.78);
  }
}
for(let i=0;i<1350;i++){
  const f=Math.sqrt(rand()),a=tau*rand(),r=.12+f*(1.6+rand()**2*.79);
  mote(r*cos(a),2.03-3.94*f+jitter()*.45,r*sin(a),rand()<.6?warm:frost,rand()*7+2,0,.9);
}
for(let i=0;i<3450;i++){
  const a=tau*rand(),r=1.12+rand()**.57*1.03;
  const y=-2.01+.055*sin(a*3+r*14)+.04*jitter();
  mote(r*cos(a),y,r*sin(a),rand()>.28?warm:jade,2+rand()*5,4,.79);
}
for(let i=0;i<1360;i++){
  const t=rand(),a=t*tau*1.76-.7,r=1.71+t*.65;
  mote(r*cos(a),-1.3-.81*t+sin(a)*.095+jitter()*.02,r*sin(a),gold,i%50?3.5:21,i%50?3:1,.65);
}
field({position:[pos,3],tone:[tint,3],trait:[info,4],orbit:[halo,3]},
  {time,open,pixel,spin,pulse,aspect,intro,direction,wall,pitch:{get value(){return tilt}}},`
  uniform float time,open,pixel,spin,pulse,aspect,intro,direction,wall,pitch;
  attribute vec3 tone,orbit;attribute vec4 trait;
  varying vec3 color;varying float kind;
  mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  void main(){
    vec3 p=position;
    kind=trait.y;
    float seed=trait.z;
    float phase=time*(.98+.46*seed)+seed*36.;
    float blink=.67+.32*sin(phase);
    float swirl=sin(open*3.14159);
    p.xz=turn(spin+(kind==4.?time*.22:0.))*p.xz;
    p.yz=turn(.086+pitch)*p.yz;
    p.y+=.014*sin(phase*.57);
    float front=smoothstep(-.65,.65,p.z);
    vec3 ring=orbit;
    ring.xy=turn(time*.115+direction*pulse*1.13+wall*.55)*ring.xy;
    ring.x*=mix(aspect,aspect*1.25,wall);
    ring.y*=1.-wall*.06;
    p=mix(p,ring,open);
    float force=swirl*1.2+pulse*.63+(1.-intro)*2.5;
    p.xy=turn(force*(.8+seed*.27)*direction)*p.xy;
    p.xy+=force*vec2(sin(seed),cos(seed))*(.6+fract(seed*23.)*2.);
    p.z+=force*2.18*sin(seed*8.);
    float bright=mix(.32,1.,front);
    if(kind==3.)bright=mix(.17,1.18,front);
    if(kind==4.)bright=.72;
    vec3 lamp=mix(tone,mod(seed,1.)>.58?vec3(1.,.65,.21):vec3(.14,.72,.63),open*.77);
    color=lamp*trait.w*mix(bright,.36-wall*.13,open)*(.5+.73*blink)*(.32+.68*intro);
    if(kind==1.)color*=1.37;
    if(kind==3.)color*=1.+.7*pow(max(0.,cos(position.y*6.+time*3.)),12.);
    vec4 view=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*view;
    gl_PointSize=max(1.,pixel*trait.x*12./(-view.z)*(kind==1.?blink:1.)*(1.+force*.32));
  }`,`
  varying vec3 color;varying float kind;
  void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float r=length(p);
    if(r>=1.)discard;
    vec3 c=color*(.64*pow(1.-r,3.)+1.09*exp(-r*r*16.));
    if(kind==1.){
      float star=pow(1.-min(abs(p.x),abs(p.y)),29.)*(1.-r);
      c=color*(1.6*star+.31*pow(1.-r,3.)+1.9*exp(-r*r*75.));
    }
    if(kind==2.){
      float edge=1.-smoothstep(.32,.37,r);
      c=color*(.63*pow(1.-r,2.)+edge*(1.3-p.x-p.y));
      c+=vec3(1.,.96,.75)*exp(-180.*dot(p+.11,p+.11));
    }
    gl_FragColor=vec4(c,max(c.r,max(c.g,c.b))*.45);
  }`);

// Crown and horizontal diffraction glow.
function makeTexture(paint){
  const el=document.createElement('canvas');el.width=el.height=256;
  const c=el.getContext('2d');c.translate(128,128);paint(c);
  return new T.CanvasTexture(el);
}
const glow=makeTexture(c=>{
  const g=c.createRadialGradient(0,0,0,0,0,128);
  for(const [k,a] of [[0,1],[.08,.83],[.21,.36],[.45,.12],[1,0]])g.addColorStop(k,'rgba(255,255,255,'+a+')');
  c.fillStyle=g;c.fillRect(-128,-128,256,256);
});
const starMap=makeTexture(c=>{
  for(let i=0;i<10;i++){
    c.rotate(PI/5);c.beginPath();c.moveTo(0,0);
    c.lineTo(0,i%2?51:119);
    c.lineTo(-sin(PI/5)*(i%2?119:51),cos(PI/5)*(i%2?119:51));
    c.closePath();c.fillStyle=i%2?'#ffe597':'#fffbed';c.fill();
  }
});
const crown=new T.Group();scene.add(crown);crown.position.set(0,2.055,0);
function light(parent,map,color,w,h,opacity=1){
  const sprite=new T.Sprite(new T.SpriteMaterial({map,color,opacity,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
  sprite.scale.set(w,h,1);parent.add(sprite);return sprite;
}
light(crown,glow,0xffb334,2,2,.68);
light(crown,glow,0xffab27,3.4,.042,.7);
light(crown,glow,0xffca77,.058,1.29,.9);
light(crown,glow,0xffca57,.87,.87,.8);
const star=light(crown,starMap,0xffedac,.61,.61);
star.material.rotation=0;
const mist=light(scene,glow,0x1cb48a,4.3,4.65,.36);mist.position.z=-.45;
const lake=light(scene,glow,0xffbb41,5,.46,.72);lake.position.y=-2.04;
const cometMat=new T.LineBasicMaterial({color:0xffd889,transparent:true,opacity:.47,blending:T.AdditiveBlending,depthWrite:false});
const rings=new T.Group();scene.add(rings);
for(let j=0;j<4;j++){
  const path=[];
  for(let k=0;k<240;k++){
    const a=k*tau/240,r=1.58+j*.17+.035*sin(a*5+j);
    path.push(new T.Vector3(r*cos(a),-1.97+.03*sin(2*a+j)-r*.052*sin(a),r*sin(a)));
  }
  rings.add(new T.LineLoop(new T.BufferGeometry().setFromPoints(path),cometMat));
}
const atoms=[],angles=[];
for(let i=0;i<1500;i++){
  const theta=rand()*tau,v=.4+rand()*3;
  atoms.push(v*cos(theta),v*sin(theta),jitter()*2);
  angles.push(rand()*6,rand());
}
const shock={value:1};
const blast=field({position:[atoms,3],seed:[angles,2]},{shock,pixel,direction},`
  attribute vec2 seed;uniform float shock,pixel,direction;varying vec3 color;
  void main(){
    float t=clamp(shock*1.21-seed.y*.21,0.,1.);
    vec3 p=position*(1.-pow(1.-t,3.))*1.7;
    p.y-=.67*t*t;p.x+=direction*.55*t;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    gl_PointSize=pixel*(seed.x+3.)*(1.-.55*t);
    color=mix(vec3(.36,1.,.91),vec3(1.,.64,.16),step(.32,seed.y))*(1.-t*t);
  }`,`
  varying vec3 color;
  void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(color*max(0.,1.-r),0.);}`);
// Streaks lengthen as the particles pass the camera, then dissolve.
const trailGeo=new T.BufferGeometry(),rays=[];
for(let i=0;i<440;i++){
  const a=rand()*tau,r=.17+rand()*.83;
  rays.push(a,r,0,a,r,1);
}
trailGeo.setAttribute('position',new T.Float32BufferAttribute(rays,3));
const trails=new T.LineSegments(trailGeo,new T.ShaderMaterial({
  ...additive,uniforms:{shock,direction},
  vertexShader:`
    uniform float shock,direction;varying vec3 flare;
    void main(){
      float s=position.y,edge=position.z,t=clamp(shock*1.64-(1.-s)*.21,0.,1.);
      float a=position.x+direction*t*.09;
      float size=(.24+t*9.)*s;
      float stretch=sin(t*3.141593)*s;
      vec2 p=vec2(sin(a),cos(a))*(size-edge*1.5*stretch);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,0.,1.);
      flare=mix(vec3(.19,.91,.82),vec3(1.,.7,.27),step(.43,fract(s*39.)))*stretch*(1.-edge)*.94;
    }`,
  fragmentShader:`
    varying vec3 flare;
    void main(){gl_FragColor=vec4(flare,0.);}`
}));
trails.frustumCulled=false;scene.add(trails);

let target=0,showAll=0,born=performance.now(),last=born,burst=-20,elapsed=0;
export function change(mode,dir=1){
  target=mode==='tree'?0:1;showAll=mode==='all'?1:0;direction.value=dir;
  burst=elapsed;rotGoal+=dir*.62;tiltGoal=0;
  if(!reduce)$('flash').animate([{opacity:0},{opacity:.57,offset:.22},{opacity:0}],{duration:690});
}
export function drag(x,y){rotGoal+=x*.013;tiltGoal=Math.max(-.34,Math.min(.36,tiltGoal+y*.004))}
export function guide(value){drift=value}
function loop(now){
  requestAnimationFrame(loop);
  const dt=Math.min(.08,(now-last)/1000);last=now;elapsed+=dt;
  time.value=elapsed*pace;
  const follow=Math.min(1,dt*8);
  if(!reduce)rotGoal+=dt*.14;
  rot+=(rotGoal+drift-rot)*follow;tilt+=(tiltGoal-tilt)*follow;spin.value=rot;
  const age=elapsed-burst;
  intro.value=reduce?1:1-Math.pow(1-clamp((now-born)/1750),3);
  open.value+=Math.sign(target-open.value)*Math.min(Math.abs(target-open.value),reduce?1:dt*1.07);
  wall.value+=(showAll-wall.value)*follow;
  pulse.value=reduce?0:sin(PI*clamp(age/.87));
  shock.value=clamp(age/1.34);blast.visible=shock.value<1&&!reduce;
  trails.visible=blast.visible&&shock.value<.76;
  const weight=1-open.value;
  crown.scale.setScalar(weight*intro.value*(1+.045*sin(time.value*3)));
  mist.material.opacity=.24*weight;lake.material.opacity=.64*weight;
  cometMat.opacity=.42*weight;
  if(!reduce)sky.style.transform='translate('+2.3*sin(elapsed*.22)+'%, '+2.1*cos(elapsed*.33)+'%) scale(1.08)';
  renderer.render(scene,camera);
}
requestAnimationFrame(loop);
