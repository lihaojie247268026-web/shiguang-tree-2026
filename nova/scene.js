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

// Size the subject from the space between the title and the controls.
const spans={value:new T.Vector4()};
const bounds=$('bounds');
function fit(){
  const w=innerWidth,h=innerHeight,b=bounds.getBoundingClientRect();
  const unit=Math.min(b.height/4.83,w/2.54);
  const available=w/unit;
  spans.value.set(Math.min(1.17,available/3.98),Math.min(1.33,available/3.54),
    Math.min(1.13,available/4.03),Math.min(1.16,available/4.15));
  camera.fov=2*Math.atan(h/(24*unit))*180/PI;
  camera.setViewOffset(w,h,0,h*.5-b.y-b.height*.5,w,h);
  camera.updateProjectionMatrix();
  pixel.value=Math.min(1.67,Math.max(.53,unit/139))*renderer.getPixelRatio();
  aspect.value=Math.min(1.53,Math.max(.77,w/h));
}
function resize(){
  renderer.setPixelRatio(Math.min(devicePixelRatio,phone?1.6:1.8));
  renderer.setSize(innerWidth,innerHeight);
  fit();
}
resize();
addEventListener('resize',resize);
if(window.ResizeObserver)new ResizeObserver(fit).observe(bounds);
else bounds.addEventListener('transitionend',fit);
const additive={transparent:true,depthTest:false,depthWrite:false,blending:T.NormalBlending,premultipliedAlpha:true};
function field(attributes,uniforms,vertexShader,fragmentShader){
  const geo=new T.BufferGeometry();
  for(const [key,[values,size]] of Object.entries(attributes))
    geo.setAttribute(key,new T.Float32BufferAttribute(values,size));
  const points=new T.Points(geo,new T.ShaderMaterial({...additive,uniforms,vertexShader,fragmentShader}));
  points.frustumCulled=false;
  scene.add(points);
  return points;
}


const mixShape={value:new T.Vector4(1,0,0,0)},morph={value:0},beat={value:0},twist={value:0};
const pitch={get value(){return tilt}};
const skyDots=[],skySeeds=[];
for(let i=0;i<(phone?940:2060);i++){
  skyDots.push(jitter()*2,jitter()*2,rand());
  skySeeds.push(rand()*tau,rand()**6);
}
// Distant sparks stay fixed to the sky even when the stage zooms.
field({position:[skyDots,3],seed:[skySeeds,2]},{time,pixel,pulse,twist},`
  uniform float time,pixel,pulse,twist;attribute vec2 seed;varying vec3 color;
  void main(){
    vec2 p=position.xy;
    float speed=position.z*position.z;
    p.y=mod(1.+p.y-time*(.006+.056*speed),2.)-1.;
    p.x+=.026*sin(seed.x+time*.53)+.06*twist*speed;
    gl_Position=vec4(p*(1.+pulse*.54*speed),0.,1.);
    gl_PointSize=max(1.,pixel*(1.4+7.*seed.y)*(1.+pulse));
    color=mix(vec3(.44,.93,1.),vec3(1.,.36,.91),seed.x*.134)*(.54+.4*sin(time*1.61+seed.x*33.));
  }`,`
  varying vec3 color;
  void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float r=length(p);
    gl_FragColor=vec4(color*(.29*exp(-r*r*3.)+1.2*exp(-r*r*16.)),0.);
  }`);

// Two long trains of light undulate in the sky. One point per strand sample.
const sky=[];
for(let l=0;l<22;l++)for(let i=0;i<560;i++)sky.push(i/280-1,l/21,l%2);
field({position:[sky,3]},{time,pixel,pulse,twist,weights:mixShape},`
  uniform float time,pixel,pulse,twist;uniform vec4 weights;varying vec3 color;
  void main(){
    float x=position.x,u=position.y,s=position.z;
    float a=x*2.9+u*.45+time*.22+twist*.28;
    float y=.47+.19*sin(a+2.2*s)+.05*sin(a*2.4+u)-.04*u+.095*u*u;
    y+=.11*u*sin(x*5.+time*.45);
    gl_Position=vec4(x,y+abs(x)*.09,0.,1.);
    gl_PointSize=max(2.,pixel*(5.+24.*u));
    color=mix(vec3(.03,.84,1.),vec3(.47,.11,1.),.5+.5*sin(a+s))*(1.-.63*weights.w);
    color+=weights.w*vec3(.81,.032,.32);
    color*=(.009+.026*(1.-u))*(.13+.72*x*x)*(.8+pulse);
  }`,`
  varying vec3 color;
  void main(){vec2 p=gl_PointCoord-.5;gl_FragColor=vec4(color*exp(-17.*dot(p,p)),0.);}
`);

// The same grains slide along a helix, orbit a dark core, assemble a crystal,
// and travel around a heart. Separate seeds keep the transitions continuous.
const grains=[],crystal=[],lace=[];
const N=phone?26700:40600;
for(let i=0;i<N;i++){
  const t=rand(),s=jitter()*2,q=rand(),v=rand();
  grains.push(t,s,q);
  lace.push(v,rand(),rand(),rand());
  const a=tau*(i%6)/6,side=i%12<6?1:-1;
  let r,x,tag=0;
  if(q<.11){
    // Fine halo around the tips.
    r=(q<.063?1.965:1.88)+jitter()*.024;
    x=0;tag=3;
  }else if(q<.24){
    r=.3+t*.65;x=side*.33*(1-Math.abs(t*2-1));tag=1;
  }else if(q<.44){
    r=.1+t*1.85;x=side*.085*sin(t*PI);tag=1;
  }else{
    const j=Math.floor(v*5),length=[.24,.42,.55,.435,.239][j];
    const u=.49+.27*j;
    r=u+length*.74*t;
    x=side*length*t;
    if(j===2||j===3){
      if(q>.78){r+=.11*sin(t*PI);x*=.68}
      if(q>.91){r=u+.21+t*.175;x=side*(.204+.014*t)}
    }
  }
  const angle=tag===3?tau*t:a;
  const fuzz=tag===3?.008:(i%9===0?.23:.045);
  crystal.push(r*sin(angle)+x*cos(angle)+fuzz*jitter(),r*cos(angle)-x*sin(angle)+fuzz*jitter(),s*(tag===3?.01:.125),tag);
}

// A dark core, a narrow photon ring and running filaments in the disc.
// The plane is drawn before the foreground sparks.
const lens=new T.Mesh(new T.PlaneGeometry(5.7,5.7),new T.ShaderMaterial({
  ...additive,uniforms:{time,twist,spans,weights:mixShape,open,morph,pitch},
  vertexShader:`
    uniform float time,twist;uniform vec4 spans;
    varying vec2 point;
    void main(){
      point=position.xy;
      float a=.4+.11*sin(time*.55)+twist*.35;
      vec2 p=mat2(cos(a),sin(a),-sin(a),cos(a))*point;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p*spans.y,0.,1.);
    }`,
  fragmentShader:`
    varying vec2 point;
    uniform float time,open,morph,pitch;
    uniform vec4 weights;
    void main(){
      vec2 p=point;
      float r=length(p),a=atan(p.y,p.x);
      float u=r-.681;
      float eclipse=1.-smoothstep(-.01,.005,u);
      float fade=weights.y*(1.-open)*(1.-morph);
      vec3 hot=mix(vec3(1.,.085,.024),vec3(1.,.36,.01),.5+.5*cos(a-time));
      float strand=.52+.33*sin(80.*u+3.*a-time*2.)+.15*sin(u*196.+6.*a-time);
      vec3 hue=mix(hot,vec3(.4,.031,1.),smoothstep(.12,.64,u));
      vec3 light=vec3(1.,.74,.42)*exp(-abs(u)*128.);
      light+=hue*exp(-abs(u)*4.6)*(.41+.5*strand)*(1.-eclipse);
      float y=p.y+.72*sin(.235+pitch*.59)*sqrt(max(0.,1.08-p.x*p.x));
      float d=abs(y)/(1.+abs(p.x)*.29);
      float v=sin(d*92.+p.x*5.-time*3.);
      light+=mix(vec3(1.,.4,.12),vec3(.21,.073,1.),smoothstep(.15,2.,abs(p.x)))
             *(.61+.25*v)*exp(-d*17.)*(1.-smoothstep(1.4,2.8,abs(p.x)));
      gl_FragColor=vec4(light*fade,eclipse*fade);
    }`
}));
lens.frustumCulled=false;
scene.add(lens);

// A continuous luminous surface under the grains keeps the ribbons legible
// at any resolution. Its two edges twist through the same helix as the stars.
const helix=`
  vec3 ribbon(float h,float s){
    float a=h*27.83+spin+.17*sin(h*14.+time*.8);
    float curl=sin(a*1.26-time*.89);
    float u=s*(.073+.191*h);
    float r=.039+1.60*pow(h,.94)+u*(.49+.38*curl);
    float y=1.955-3.805*h+u*(.82-.39*curl)+.115*sin(a+.47)*h;
    a+=u*.28;
    return vec3(cos(a)*r*spans.x,y,sin(a)*r*spans.x);
  }
`;
const silk=new T.Mesh(new T.PlaneGeometry(1,1,600,16),new T.ShaderMaterial({
  ...additive,side:T.DoubleSide,forceSinglePass:true,
  uniforms:{time,spin,spans,pitch,weights:mixShape,open,intro,morph,pulse},
  vertexShader:`
    uniform float time,spin,pitch;uniform vec4 spans;
    varying vec3 silkUV;
    ${helix}
    void main(){
      float t=uv.x,s=uv.y*2.-1.;
      vec3 p=ribbon(t,1.52*s);
      float a=.036+pitch*.61;
      p.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.yz;
      silkUV=vec3(t,s,p.z);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,
  fragmentShader:`
    uniform float time,open,intro,morph,pulse;uniform vec4 weights;
    varying vec3 silkUV;
    void main(){
      float h=silkUV.x,s=silkUV.y;
      float front=smoothstep(-.4,.38,silkUV.z);
      float head=pow(max(0.,cos(h*12.566+time*2.5)),14.);
      float f=.5+.5*cos(h*9.-time*.42+s*.78);
      vec3 tint=mix(vec3(.035,.13,1.),vec3(.01,1.,.76),f);
      tint=mix(tint,vec3(.94,.016,.76),.5+.5*cos(h*11.+s*.88+2.2+time*.56));
      float field=s+.09*sin(h*29.+s*3.-time);
      float bands=pow(.5+.5*cos(field*62.+2.*sin(9.*field+time)),4.);
      float folds=pow(.5+.5*cos(field*13.+time*.4),3.);
      float edge=exp(-abs(abs(s)-.626)*59.);
      float soft=exp(-abs(abs(s)-.62)*6.);
      float core=exp(-abs(s+.23*sin(time+h*24.))*12.);
      float light=.14+.11*bands+.24*folds+.43*soft+1.24*edge+.34*core;
      float fade=(.225+.775*front)*(1.-smoothstep(.65,1.,abs(s)));
      fade*=smoothstep(.001,.08,h)*(1.-smoothstep(.95,1.,h));
      fade*=weights.x*intro*intro*(1.-open)*(1.-morph)*(1.-pulse);
      vec3 c=tint*light*(1.+head*.94)+vec3(.39,.68,.89)*(edge+.18*core)*(.53+head);
      gl_FragColor=vec4(c*fade,0.);
    }`
}));
silk.frustumCulled=false;scene.add(silk);
field({position:[grains,3],crystal:[crystal,4],lace:[lace,4]},
 {weights:mixShape,spans,morph,time,open,pixel,spin,pitch,pulse,aspect,intro,direction,wall,twist,beat},`
  uniform float morph,time,open,pixel,spin,pitch,pulse,aspect,intro,direction,wall,twist,beat;
  uniform vec4 weights,spans;
  attribute vec4 crystal,lace;
  varying vec3 color;
  varying float glint;
  const float TAU=6.283185;
  mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  ${helix}
  float line(float x,float w){return exp(-x*x*w);}
  void main(){
    float t=position.x,s=position.y,q=position.z;
    float a=lace.x*TAU,seed=lace.y;
    float wave=.72+.28*cos(a+time*(1.6+lace.z*2.));
    vec3 p=vec3(0.),tint=vec3(0.);
    vec3 mint=vec3(.051,1.,.84),cyan=vec3(.04,.64,1.);
    vec3 violet=vec3(.41,.085,1.),rose=vec3(1.,.074,.55);
    float size=2.6+3.9*seed;
    glint=step(.991,lace.w);
    if(weights.x>0.){
      float h=t;
      float angle=h*27.83+spin+.17*sin(h*14.+time*.8);
      float radius=.051+1.61*pow(h,.92);
      float y=1.96-3.79*h;
      float dye=.5+.5*sin(7.*h-1.36+.65*sin(time*.45));
      vec3 col=mix(mint,violet,dye);
      col=mix(col,rose,.9*smoothstep(.57,1.,h));
      float gain=.75;
      if(q<.59){
        float edge=abs(s);
        col=mix(col,cyan,.5+.42*sin(s*2.9+angle*.32));
        gain=edge>.94?.96:.31;
        if(edge>.944)col=mix(col,vec3(.63,.98,1.),.46);
        float head=pow(max(0.,cos(12.57*h+time*2.5)),35.);
        gain+=head*.65;
      }else if(q<.8){
        // Star dust fills the cone with depth, without closing the gaps.
        angle=a;radius*=.17+.86*sqrt(seed);
        col=mix(cyan,vec3(.97,.83,1.),lace.z);
        gain=.22+.66*pow(lace.z,4.);size+=3.*seed;
      }else if(q<.89){
        angle=-angle*.66+time*.46+twist*1.7;
        radius*=1.09+.022*s;
        y+=.021*s;
        col=mix(vec3(.99,.45,.89),vec3(.91,1.,1.),.56+.42*sin(20.*h));
        gain=.92;size*=.74;
      }else{
        angle=a+time*.19;
        radius=.27+t*2.45;
        y=-2.02+.036*sin(angle*5.+time+radius*8.)+.059*s;
        col=mix(violet,cyan,.5+.5*sin(radius*7.-time*2.+angle));
        gain=.81*wave;size+=1.9;
      }
      vec3 v=vec3(radius*cos(angle),y,radius*sin(angle));
      if(q<.89){
        if(q<.59)v=ribbon(h,s);
        else v.xz*=spans.x;
        v.yz=turn(.036+pitch*.61)*v.yz;
        gain*=.26+.74*smoothstep(-.51,.35,v.z);
      }else{
        v.xz*=min(spans.x,1.);
        v.y+=v.z*.099;
      }
      p+=v*weights.x;
      tint+=weights.x*col*gain;
    }
    if(weights.y>0.){
      // Accretion disc and two arcs folded behind its luminous rim.
      float r=.72+1.55*pow(t,1.39);
      float theta=a+time*(.23+2.04/(r*r))+twist;
      vec3 v=vec3(r*cos(theta),s*.061,r*sin(theta));
      vec3 col=mix(vec3(1.,.34,.1),vec3(.45,.04,1.),smoothstep(.75,1.83,r));
      float gain=.54+.31*sin(r*54.+theta*2.)+.25*cos(theta*4.+r*9.);
      if(q<.4){
        float side=q<.28?1.:-1.;
        float rad=.682+t*t*(side>0.?1.03:.55);
        float b=seed*3.141593;
        v=vec3(cos(b)*rad,sin(b)*rad*side*.98,s*.04-.01);
        gain=.25+.2*sin(46.*rad+b*3.+time*1.6);
        gain+=.31*line(rad-.693,380.);
        col=mix(vec3(1.,.52,.17),rose,smoothstep(.69,1.1,rad));
        col=mix(col,violet,smoothstep(.87,1.5,rad));
      }else{
        v.yz=turn(.235+pitch*.59)*v.yz;
        v.y*=.74;
        gain*=.35+.65*smoothstep(-.7,.05,v.z);
        if(v.z<.0&&length(v.xy)<.685)gain=0.;
        col=mix(col,cyan,.67*smoothstep(1.6,2.22,r));
        col+=vec3(.32,.48,.48)*line(r-.82,23.);
      }
      v.xy=turn(.4+.11*sin(time*.55)+twist*.35)*v.xy;
      p+=v*weights.y*spans.y;
      tint+=col*gain*weights.y;
    }
    if(weights.z>0.){
      vec3 v=crystal.xyz;
      float tag=crystal.w;
      float r=length(v.xy);
      if(tag<3.)v*=1.+.036*cos(time*2.1-2.8*r);
      float cycle=atan(v.y,v.x)+time*1.26;
      if(tag==3.)v.xy=turn(time*.3)*v.xy;
      else v.xy=turn(.19*sin(time*.71)+twist*.78)*v.xy;
      v.xz=turn(.17*sin(time*.92)+twist*.41)*v.xz;
      v.yz=turn(pitch+.14*cos(time*.82))*v.yz;
      vec3 col=mix(vec3(.07,.37,1.),vec3(.36,1.,.98),.5+.5*cos(8.*r-time*2.));
      float flare=pow(max(0.,cos(cycle*3.)),16.);
      float gain=tag==3.?.49:tag==1.?.64:.76;
      if(tag==3.)col=mix(violet,vec3(.5,.94,1.),.68);
      col+=vec3(.56,.26,.51)*flare;
      tint+=weights.z*col*(gain+flare*.59);
      p+=v*spans.z*weights.z;
    }
    if(weights.w>0.){
      float theta=TAU*t+time*.42;
      float winding=theta*8.+time*1.62;
      float r=.78+.13*cos(winding+s*1.85);
      vec3 v=vec3(1.92*pow(abs(sin(theta)),3.)*sign(sin(theta)),
        .123*(13.*cos(theta)-5.*cos(2.*theta)-2.*cos(3.*theta)-cos(4.*theta))+.22,0.);
      vec3 col=mix(rose,vec3(1.,.022,.139),.5+.5*cos(winding+s*1.85));
      float gain=.63;
      if(q<.58){
        v.xy*=r+.016*s;v.z=.53*sin(winding+s*1.85);
        gain*=.58+.46*smoothstep(-.31,.42,v.z);
      }else if(q<.81){
        v.xy*=1.+.017*s;
        col=mix(vec3(1.,.64,.9),rose,.55+.42*cos(theta*2.+time));
        gain=.72;
      }else{
        if(q<=.93)v.xy*=.33+.66*sqrt(seed);v.z=.8*s;
        col=mix(rose,violet,seed);gain=.59;size+=2.1;
        if(q>.93){float echo=fract(time*.55);v.xy*=1.+echo*.38;gain*=1.-echo;}
      }
      v.xy*=1.+.065*beat;
      v.xz=turn(.23*sin(time*.76)+twist*.66)*v.xz;
      v.yz=turn(.1+pitch)*v.yz;
      p+=weights.w*spans.w*v;
      tint+=weights.w*col*(gain+.59*beat+.64*pow(max(0.,cos(theta*2.-time*3.1)),28.));
    }
    // Orbit the photo, then return to whichever form summoned it.
    float orbit=a+time*.14+direction*pulse*1.3;
    float ray=1.83+.21*sin(3.*orbit+time)+s*(.04+.63*pow(lace.z,4.));
    vec3 halo=vec3(cos(orbit)*aspect*(1.+wall*.25),sin(orbit),s*.5)*ray;
    p=mix(p,halo,open);
    tint=mix(tint,mix(violet,cyan,t)*(.34-.19*wall),open);
    float warp=morph+sin(3.14159*open)+1.55*(1.-intro);
    p.xy=turn(direction*warp*(1.85+.63*s))*p.xy;
    p+=warp*vec3(cos(a),sin(a),s*2.3)*(.16+1.6*seed);
    p.z+=pulse*seed*1.76;
    color=tint*wave*(.34+.66*intro);
    if(glint>.5){color=(color+vec3(.39,.57,.68)*smoothstep(.02,.35,length(color)))*wave*(1.-.75*open);size=14.+20.*seed;}
    vec4 view=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*view;
    gl_PointSize=max(1.,pixel*size*12./(-view.z)*(1.+.3*warp));
  }`,`
  varying vec3 color;varying float glint;
  void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float r=length(p);
    if(r>1.)discard;
    float gain=.52*pow(1.-r,3.)+.96*exp(-16.*r*r);
    if(glint>.5){
      float g=pow(1.-min(abs(p.x),abs(p.y)),24.)*(1.-r);
      gain=1.18*g+.4*pow(1.-r,3.)+2.1*exp(-76.*r*r);
    }
    gl_FragColor=vec4(color*gain,0.);
  }`);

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
const gem=makeTexture(c=>{
  // Opposing facets catch different colours as the crystal breathes.
  for(let j=0;j<8;j++){
    const length=j%2?68:j%4===0?124:95;
    for(const d of [-1,1]){
      c.beginPath();c.moveTo(0,0);c.lineTo(20*d,32);c.lineTo(0,length);c.closePath();
      c.fillStyle=d>0?'#efffff':j%2?'#994ded':'#086fb8';c.fill();
    }
    c.rotate(PI/4);
  }
});
const crown=new T.Group();scene.add(crown);crown.position.set(0,2.037,0);
function light(parent,map,color,w,h,opacity=1){
  const sprite=new T.Sprite(new T.SpriteMaterial({map,color,opacity,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
  sprite.material.depthTest=false;sprite.scale.set(w,h,1);parent.add(sprite);return sprite;
}

light(crown,glow,0x24ceff,2.3,2.3,.54);
light(crown,glow,0x9dd6ff,4.12,.032,.9);
light(crown,gem,0xffffff,.68,.68);
const spark=light(crown,glow,0xcdffff,.39,.39,.84);
const mist=light(scene,glow,0x302cba,5.2,5.7,0);
const lake=light(scene,glow,0x43cbff,5.8,.44,0);lake.position.y=-2.03;
const ember=light(scene,glow,0xff47b9,5.6,5.6,0);
const frost=light(scene,glow,0x217ef9,6.5,6.5,0);
const eclipse=light(scene,glow,0xfa2866,6.1,2.6,0);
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
    color=mix(vec3(.36,1.,.91),vec3(.82,.22,1.),step(.32,seed.y))*(1.-t*t);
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
      flare=mix(vec3(.19,.91,.82),vec3(.78,.37,1.),step(.43,fract(s*39.)))*stretch*(1.-edge)*.94;
    }`,
  fragmentShader:`
    varying vec3 flare;
    void main(){gl_FragColor=vec4(flare,0.);}`
}));
trails.frustumCulled=false;scene.add(trails);


// A short trail in screen coordinates traces a drag or a moving palm.
const trail=[],history=[];
for(let i=0;i<360;i++)trail.push(i/360,rand()*tau,rand());
for(let i=0;i<16;i++)history.push(new T.Vector2());
const tail={value:0},pointer=new T.Vector2();
const comet=field({position:[trail,3]},{path:{value:history},tail,time,pixel},`
  uniform vec2 path[16];uniform float tail,time,pixel;varying vec3 color;
  void main(){
    float t=position.x*14.99;
    int k=int(t);
    vec2 p=mix(path[k],path[k+1],fract(t));
    float r=position.x;
    float a=position.y+time*5.;
    p+=vec2(cos(a),sin(a))*r*position.z*.11;
    gl_Position=vec4(p,0.,1.);
    gl_PointSize=pixel*(4.+7.*position.z);
    color=mix(vec3(.07,.91,1.),vec3(1.,.21,.81),r)*(1.-r)*tail;
  }`,`
  varying vec3 color;
  void main(){vec2 p=gl_PointCoord-.5;gl_FragColor=vec4(color*exp(-26.*dot(p,p)),0.);}
`);
function trace(x,y){
  pointer.set(x,y);
  if(tail.value<.04)history.forEach(p=>p.copy(pointer));
  tail.value=1;
}
let target=0,showAll=0,born=performance.now(),last=born,burst=-20,elapsed=0;
const startMix=new T.Vector4(),endMix=new T.Vector4(1,0,0,0);
let mixTime=1,manual=0;
export function selectShape(id){
  startMix.copy(mixShape.value);
  endMix.set(id===0?1:0,id===1?1:0,id===2?1:0,id===3?1:0);
  mixTime=0;manual=0;tiltGoal=0;drift=0;
  burst=elapsed;
}
export function change(mode,dir=1){
  target=mode==='scene'?0:1;showAll=mode==='all'?1:0;direction.value=dir;
  burst=elapsed;rotGoal+=dir*.62;tiltGoal=0;
  if(!reduce)$('flash').animate([{opacity:0},{opacity:.57,offset:.22},{opacity:0}],{duration:690});
}
export function drag(x,y,px,py){trace(px*2/innerWidth-1,1-py*2/innerHeight);rotGoal+=x*.014;manual+=x*.013;tiltGoal=Math.max(-.34,Math.min(.36,tiltGoal+y*.004))}
export function guide(value){
  if(value&&Math.abs(value-drift)>.018)trace(value*1.33,.15*sin(5*value));
  drift=value;
}
function loop(now){
  requestAnimationFrame(loop);
  const dt=Math.min(.08,(now-last)/1000);last=now;elapsed+=dt;
  time.value=elapsed*pace;
  const follow=Math.min(1,dt*8);
  if(!reduce)rotGoal+=dt*.41;
  rot+=(rotGoal+drift*2.6-rot)*follow;tilt+=(tiltGoal-tilt)*follow;spin.value=rot;
  const age=elapsed-burst;
  mixTime=reduce?1:clamp(mixTime+dt/1.37);
  const t=mixTime*mixTime*(3-2*mixTime);
  mixShape.value.lerpVectors(startMix,endMix,t);
  morph.value=Math.sin(t*PI);
  const phase=time.value*tau*.55;
  beat.value=reduce?0:Math.max(0,cos(phase))**16+.53*Math.max(0,cos(phase-1.31))**19;
  twist.value+=(Math.max(-1.6,Math.min(1.6,manual))+drift*1.65-twist.value)*follow;
  intro.value=reduce?1:1-Math.pow(1-clamp((now-born)/1700),3);
  open.value+=Math.sign(target-open.value)*Math.min(Math.abs(target-open.value),reduce?1:dt*1.13);
  wall.value+=(showAll-wall.value)*follow;
  pulse.value=reduce?0:sin(PI*clamp(age/.87));
  shock.value=clamp(age/1.28);
  blast.visible=shock.value<1&&!reduce;
  trails.visible=blast.visible&&shock.value<.8;
  const w=mixShape.value,visible=(1-open.value)*intro.value*(1-morph.value);
  lens.visible=w.y*visible>.005;
  silk.visible=w.x*visible>.007;
  crown.scale.setScalar(visible*w.x*(1+.08*sin(time.value*3.4)));
  spark.material.opacity=.68+.25*sin(time.value*4.);
  lake.material.opacity=.71*visible*w.x;
  mist.material.opacity=.45*visible*w.x;
  eclipse.material.opacity=.05*w.y*visible;
  eclipse.material.rotation=.4+.11*sin(time.value*.55)+twist.value*.35;
  frost.material.opacity=.48*w.z*visible;
  ember.material.opacity=(.37+.44*beat.value)*w.w*visible;
  tail.value=Math.max(0,tail.value-dt*1.76);
  comet.visible=tail.value>.01&&!reduce;
  if(comet.visible){
    for(let i=history.length-1;i>0;i--)history[i].lerp(history[i-1],Math.min(1,dt*35));
    history[0].copy(pointer);
  }
  renderer.render(scene,camera);
}
requestAnimationFrame(loop);
