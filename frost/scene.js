import * as T from '../vendor/three/build/three.module.js';
import {present} from './gift.js';

const $=id=>document.getElementById(id);
const {sin,cos,PI,random:rand}=Math, tau=2*PI, jitter=()=>rand()-.5;
const smoothstep=(a,b,t)=>{
  const u=Math.min(1,Math.max(0,(t-a)/(b-a)));
  return u*u*(3-2*u);
};
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mobile=matchMedia('(pointer:coarse)').matches;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(34,1,.1,90);
camera.position.z=14;
const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
$('world').append(renderer.domElement);
const {gift,lid,light}=present(scene);
const time={value:0},clock={value:0},pixel={value:1},width={value:1},spin={value:0},tilt={value:0};
const galaxyMix={value:0},shine={value:0},floor={value:0};
const twinkle={value:0},source={value:new T.Vector3()},spark={value:new T.Vector3()};
const add={transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending};
function dots(attrs,uniforms,vertexShader,fragmentShader,order=0){
  const g=new T.BufferGeometry();
  for(const [k,[data,n]] of Object.entries(attrs))g.setAttribute(k,new T.Float32BufferAttribute(data,n));
  const m=new T.Points(g,new T.ShaderMaterial({...add,premultipliedAlpha:true,depthTest:order!==-3,uniforms,vertexShader,fragmentShader}));
  m.frustumCulled=false;m.renderOrder=order;scene.add(m);return m;
}
const turn=`
  const float PI=3.14159265,TAU=6.2831853;
  mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  vec2 radial(float a){return vec2(cos(a),sin(a));}
`;
// Faceted stars, glints and luminous pearls.
const dust=`
  varying vec3 tint;varying float kind,angle;
  void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float r=length(p);
    if(r>1.)discard;
    vec3 c=tint*(.65*pow(1.-r,3.)+1.1*exp(-18.*r*r));
    if(kind>5.5){c=tint*pow(1.-r,3.6);}
    else if(kind>.5){
      float co=cos(angle),si=sin(angle);
      p=mat2(co,si,-si,co)*p;
      if(kind<1.5){
        float ray=pow(1.-min(abs(p.x),abs(p.y)),28.)*(1.-r);
        c=tint*(1.26*ray+.39*pow(1.-r,3.)+1.96*exp(-62.*r*r));
      }else if(kind<2.5){
        float a=abs(mod(atan(p.x,-p.y)+.6283185,1.256637)-.6283185);
        float dist=r*(cos(a)+2.76*sin(a));
        c=tint*(1.-smoothstep(.68,.87,dist)+.31*exp(-r*r*4.));
        c+=tint*(.46*exp(-r*r*37.));
      }else if(kind<3.5){
        float d=r*1.87;
        float glint=exp(-250.*dot(p+vec2(.17,.21),p+vec2(.17,.21)));
        c=tint*((.88-.64*p.y-.42*p.x)*(1.-smoothstep(.91,1.03,d))+.7*exp(-abs(d-.91)*14.)+.14*exp(-r*r*2.));
        c+=vec3(1.,.96,.89)*glint*min(1.,tint.r*1.85);
      }else{
        float d=length(p*vec2(1.4,4.7));
        c=tint*((1.-smoothstep(.27,1.,d))+.18*exp(-r*r*4.));
      }
    }
    gl_FragColor=vec4(c,0.);
  }`;
function texture(paint){
  const el=document.createElement('canvas');el.width=el.height=256;
  const ctx=el.getContext('2d');ctx.translate(128,128);paint(ctx);
  return new T.CanvasTexture(el);
}
const glow=texture(ctx=>{
  const g=ctx.createRadialGradient(0,0,0,0,0,128);
  for(const [k,a] of [[0,1],[.06,.84],[.18,.42],[.39,.16],[.68,.04],[1,0]])g.addColorStop(k,'rgba(255,255,255,'+a+')');
  ctx.fillStyle=g;ctx.fillRect(-128,-128,256,256);
});
function lightSprite(obj,color,w,h,alpha=0,map=glow){
  const m=new T.Sprite(new T.SpriteMaterial({...add,color,map,opacity:alpha}));
  m.scale.set(w,h,1);obj.add(m);return m;
}
const haze=lightSprite(scene,0xbd316b,5.8,6.1),lake=lightSprite(scene,0xff81b6,6.5,.52);
lake.position.y=-2.08;
const flash=lightSprite(scene,0xffe092,2.32,2.32),ray=lightSprite(scene,0xfff8bd,3.8,.066);
const radiance=lightSprite(scene,0xffca48,1.8,1.5);
const starMap=texture(c=>{
  for(let i=0;i<10;i++){
    const a=i*PI/5,b=(i+1)*PI/5;
    const r=i%2?55:122,r2=i%2?122:55;
    c.beginPath();c.moveTo(0,0);c.lineTo(r*sin(a),-r*cos(a));c.lineTo(r2*sin(b),-r2*cos(b));c.closePath();
    c.fillStyle=['#fff6e3','#ffb77f','#fff3d0','#ed996b','#fff7e7','#ffcb9d','#fff4e4','#ffce7d','#fff8e7','#ffb568'][i];
    c.fill();c.strokeStyle='#fff2cf';c.lineWidth=2.2;c.stroke();
  }
});
const topper=new T.Group();scene.add(topper);topper.position.set(0,1.994,0);
lightSprite(topper,0xffb049,1.43,1.43,.55);
lightSprite(topper,0xffd398,2.9,.027,.87);
lightSprite(topper,0xffe5cd,.028,1.51,.67);
const star=lightSprite(topper,0xffffff,.51,.51,1,starMap);
const portrait={value:0},floorSeeds=[],starSeeds=[];
for(let i=0;i<(mobile?1150:1990);i++){
  starSeeds.push(rand(),rand(),rand());
}
// The rain is drawn in screen coordinates so the stars keep falling during the pullback.
dots({position:[starSeeds,3]},{clock,pixel,shine,portrait},`
  uniform float clock,pixel,shine,portrait;varying vec3 tint;varying float kind,angle;
  void main(){
    float t=position.x,q=position.y,h=position.z;
    bool star=t<.097;
    float speed=star?.13+.14*h:.015+.06*h;
    float y=1.06-2.12*fract(q+clock*speed*.5);
    float x=fract(t*77.)*2.24-1.12+.058*sin(q*37.+clock*.56)+.085*y;
    float k=.51+.46*sin(t*286.+clock*(1.5+q));
    gl_Position=vec4(x,y,0.,1.);
    float size=star?8.+h*h*18.:t>.94?9.+10.*h:1.4+4.*h*h;
    gl_PointSize=max(1.,size*pixel);
    tint=mix(vec3(1.,.38,.75),vec3(1.,.83,.45),fract(q*36.));
    tint*=star?(.21+.65*k)*(.57+.48*shine):t>.94?k*.34:k*.9;
    float quiet=mix(smoothstep(.04,.27,x),1.-smoothstep(-.41,-.26,y),portrait);
    tint*=1.-.94*quiet*shine;
    tint*=1.-.91*smoothstep(.74,.86,y)*smoothstep(.08,.34,abs(x));
    kind=star?2.:t>.94?1.:0.;
    angle=clock*(1.+q*.62)+h*6.28;
  }`,dust,-3);
for(let i=0;i<(mobile?5300:9100);i++)floorSeeds.push(rand(),rand(),rand());
dots({position:[floorSeeds,3]},{time,clock,pixel,width,ground:floor,galaxyMix},`
  uniform float time,clock,pixel,width,ground,galaxyMix;
  varying vec3 tint;varying float kind,angle;
  ${turn}
  void main(){
    float u=position.x,q=position.y,s=position.z;
    float turnDown=smoothstep(1.18,3.4,time);
    float r=.21+sqrt(u)*2.6;
    float a=r*4.2+floor(q*6.)*TAU/6.+(s-.5)*.55+clock*(.13+1.8/(.2+r));
    vec3 p=vec3(cos(a)*r,(s-.5)*.12,sin(a)*r);
    p.yz=rot(mix(-.99,-.13,smoothstep(2.12,4.25,time)))*p.yz;
    p.y-=mix(.2,2.09,smoothstep(2.1,4.24,time));
    p.x*=min(1.21,width);
    p*=.74+.29*smoothstep(2.,4.,time);
    float orbit=position.x*TAU+clock*(.94+.3*floor(q*3.));
    float rad=1.72+.023*sin(q*83.)+.062*(s-.5);
    vec3 hoop=vec3(cos(orbit)*rad,sin(orbit)*rad,(q-.5)*.15);
    hoop.yz=rot(1.17+sin(clock*.7)*.21)*hoop.yz;
    hoop.xy=rot((floor(q*3.)-1.)*.84+clock*.31)*hoop.xy;
    hoop.y-=.27;
    hoop*=.31+.68*smoothstep(-.43,1.2,time);
    p=mix(hoop,p,turnDown);
    float gain=mix(.68+1.08*pow(.5+.5*cos(a*2.+clock*.5),6.),.32,ground);
    if(u>.9)gain*=1.-smoothstep(.9,1.,u);
    tint=mix(vec3(1.,.20,.53),vec3(1.,.81,.41),s)*gain*(.57+.42*sin(orbit*7.+clock));
    tint*=1.-galaxyMix;
    kind=s>.98?1.:0.;angle=orbit;
    if(u>.74&&u<.78){kind=6.;tint*=.19;}
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    gl_PointSize=pixel*(kind>5.?35.:kind>0.?24.:2.+s*4.7);
  }`,dust,-1);
// Each curved bough has a bright, frosted edge, a darker interior and tiny
// lateral shoots. Its normalized height determines when it leaves the disc.
const points=[],colors=[],traits=[],born=[];
function grain(x,y,z,col,size,style,energy){
  points.push(x,y,z);colors.push(...col);traits.push(size,style,energy,rand()*tau);
  born.push(rand(),rand(),rand());
}
const berry=[.74,.038,.23],rose=[1.,.14,.45],blush=[1.,.59,.81],gold=[1.,.68,.34];
for(let j=0;j<17;j++){
  const h=(j+.6)/17, count=12+j;
  for(let k=0;k<count;k++){
    const a=k/count*tau+j*2.4;
    const spread=(.081+1.44*h)*(.98+jitter()*.16);
    const drop=.13+h*.32+jitter()*.14;
    for(let i=0;i<(mobile?56:89);i++){
      const t=.09+.91*rand()**.62;
      const u=jitter(),v=jitter(),ang=a+.37*t+.25*u;
      const r=spread*t;
      const y=1.85-h*3.39-drop*t**1.36+.069*t**6+v*(.135+.13*h);
      const frosty=v>.24||i%7===0;
      const c=frosty?(rand()<.12?gold:blush):rand()<.67?berry:rose;
      grain(r*cos(ang),y,r*sin(ang),c,2+rand()**2*6,0,(frosty?.86:.52)*(.39+.66*t));
      if(i%7===0){
        const side=i%2?1:-1;
        for(let l=0;l<4;l++){
          const reach=r+.086*l*t*.45,angle=ang+.027*l*side;
          grain(reach*cos(angle),y+.015*l,reach*sin(angle),c,2.1+rand()*2,0,.43);
        }
      }
    }
    const x=spread*cos(a+.37),z=spread*sin(a+.37),y=1.89-3.39*h-drop;
    grain(x,y,z,rose,42+rand()*32,6,.37);
    grain(x,y,z,rand()<.52?blush:gold,17+rand()*25,1,1.16);
    if(j>1&&(k+j)%8===3)grain(x*1.07,y-.04,z*1.07,rand()<.54?blush:gold,17+rand()*13,2,1.1);
    else if(j>0&&(k+j)%5===0)grain(x,y-.06,z,rand()<.68?[1.,.61,.26]:[1.,.19,.56],21+rand()*15,3,1.16);
  }
}
for(let i=0;i<960;i++){
  const t=Math.sqrt(rand()),a=rand()*tau,r=t*(.82+rand()*.8);
  grain(r*cos(a),1.87-t*3.78,r*sin(a),i%2?blush:gold,i%13===0?19:5+rand()*14,i%13===0?2:4,.45+.58*rand());
}
// Fine, slightly offset threads make the garland catch the light in succession.
for(let i=0;i<6200;i++){
  const t=i/6200,a=4.12*tau*t-.86+jitter()*.034;
  const r=.034+1.6*t+.047*sin(a*1.25)+jitter()*.05;
  const y=1.923-t*3.737+.094*sin(a+.46)+jitter()*(i%5?.057:.18);
  grain(r*cos(a),y,r*sin(a),i%4?gold:blush,i%81?2.9+rand()*4:29,i%81?5:1,.88);
  if(i%8===0)grain(r*cos(a),y,r*sin(a),blush,32+rand()*25,6,.195);
}
dots({position:[points,3],dye:[colors,3],trait:[traits,4],seed:[born,3]},
 {time,clock,pixel,width,spin,tilt,galaxyMix,twinkle},`
 uniform float time,clock,pixel,width,spin,tilt,galaxyMix,twinkle;
 attribute vec3 dye,seed;attribute vec4 trait;
 varying vec3 tint;varying float kind,angle;
 ${turn}
 void main(){
   vec3 p=position;
   float q=seed.x,s=seed.y,phase=trait.w;
   float h=clamp((p.y+1.95)/3.88,0.,1.);
   float b=3.19+h*2.35+seed.z*.36;
   float birth=smoothstep(b-.53,b+1.26,time);
   float age=time-b;
   p.xz*=width;
   p.xz=rot(spin+.056*sin(phase+clock*1.55)*seed.z)*p.xz;
   p.yz=rot(.036+tilt)*p.yz;
   p.y+=.012*sin(clock*1.65+phase);
   float spiral=TAU*(q+floor(s*10.)/10.)+clock*.79+1.52*s+3.62*birth;
   float rad=(1.-q*.87)*(.82+1.9*s);
   vec3 start=vec3(cos(spiral)*rad*width,-2.03+(seed.z-.5)*.18,sin(spiral)*rad);
   float fly=sin(PI*birth);
   vec3 destination=p;
   p=mix(start,destination,birth);
   p.xz=rot((1.-birth)*2.6)*p.xz;
   p.xz*=1.+fly*(.59+s*.71);
   p.y+=fly*(.46+.59*seed.z);
   // Fold the tree into a tilted spiral galaxy with a loose outer star field.
   if(galaxyMix>.001){
     float radius=2.81*pow(seed.z,.91);
     float scatter=pow(fract(q*43.),3.);
     float a=floor(q*4.)*1.5708+4.6*log(1.+radius)+spin+.11*clock;
     a+=(s-.5)*(.32+3.8*scatter);
     vec2 disk=radial(a)*radius;
     vec3 star=vec3(disk.x,(fract(phase*9.)-.5)*(.14+scatter*.82),disk.y);
     star.yz=rot(-.54+.09*sin(.54*clock)+tilt)*star.yz;
     star.xy=rot(.49+.08*sin(.3*clock))*star.xy;
     star.x*=max(.88,width);
     p=mix(p,star,galaxyMix);
   }
   kind=trait.y;
   float wave=.64+.36*sin(phase*16.+clock*(1.35+s*2.4));
   float light=.24+.71*smoothstep(-.48,.59,p.z);
   float size=trait.x;
   angle=phase+clock*.53;
   if(kind==4.){
     angle=atan(p.y*.18,abs(p.x)+.06)*sign(p.x)+phase*.42+.37*sin(clock+phase);
   }
   if(kind==3.)angle=.25*sin(clock*1.62+phase);
   if(kind==5.){
     light*=.61+.6*pow(max(0.,cos(h*12.+clock*2.9)),15.);
     light*=.37+.78*smoothstep(-.4,.36,p.z);
     kind=0.;
   }
   if(kind==1.)size*=wave;
   if(kind==6.)light*=smoothstep(.35,.93,birth)*(1.-.65*galaxyMix);
   float reveal=smoothstep(-.74,.02,age);
   tint=dye*light*trait.z*wave;
   if(galaxyMix>.001){
     float u=seed.z,star=fract(phase*23.);
     vec3 sky=mix(vec3(.32,.33,1.),vec3(1.,.23,.58),s);
     sky=mix(vec3(1.,.67,.36),sky,smoothstep(.04,.32,u));
     float gain=(.22+.73*wave)*(1.-smoothstep(.74,1.,u)*.86);
     float shape=star>.997?1.:star<.068?6.:0.;
     if(galaxyMix>.5)kind=shape;
     float scale=shape==1.?9.+19.*wave:shape==6.?37.+26.*u:1.2+3.*s*s;
     if(shape==6.)gain*=.096;
     if(shape==1.){gain*=1.38;sky=mix(sky,vec3(1.,.87,.72),.65);}
     size=mix(size,scale,galaxyMix);
     tint=mix(tint,sky*gain,galaxyMix);
   }
   tint*=reveal*(1.+fly*.75+twinkle*.5)*(1.-.36*smoothstep(.45,.92,h)*(1.-galaxyMix));
   vec4 view=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*view;
   gl_PointSize=max(1.,pixel*size*(14./-view.z)*(.47+.53*birth));
 }`,dust);
// Gold strands coil around the tree.
// Bright leading beads pull thin strands of light out of the star.
const strand=[],nThread=mobile?2200:3200;
for(let j=0;j<2;j++){
  for(let i=0;i<nThread;i++)strand.push(i/nThread,j,rand());
}
const chain=dots({position:[strand,3]},{time,clock,pixel,width,spin,tilt,galaxyMix,twinkle},`
 uniform float time,clock,pixel,width,spin,tilt,galaxyMix,twinkle;
 varying vec3 tint;varying float kind,angle;
 ${turn}

 void main(){
   float t=position.x,j=position.y,q=position.z;
   float u=fract(t+clock*.091+j*.5);
   float f=(j-.5)*2.;
   float a=2.78*TAU*t+spin*.83;
   float r=.19+1.56*t;
   float y=1.78-3.62*t+.063*sin(3.*a)+.058*f;
   float glitter=pow(q,7.);
   r+=.011*sin(t*142.+clock*2.)+glitter*.048;
   vec3 p=vec3(r*cos(a),y,r*sin(a));
   p.xz*=width;
   p.yz=rot(.065+tilt*.75)*p.yz;
   p.y+=.016*sin(clock*1.7+a*4.)+glitter*(q-.55)*.12;
   float draw=smoothstep(5.92,8.08,time);
   float reveal=1.-smoothstep(draw-.028,draw+.028,t);
   float d=fract((1.-u)*2.);
   float hot=exp(-14.*d);
   float gleam=pow(.5+.5*cos(t*TAU*38.+clock*1.7+j),80.);
   float k=.55+.45*sin(t*498.+clock*2.);
   float z=(.14+.84*smoothstep(-.25,.65,p.z))*(1.-galaxyMix);
   float energy=.19+.41*k+hot*.67;
   kind=0.;float size=3.55;
   if(glitter>.57){size=7.+6.*k;energy*=.53;}
   if(gleam>.82){kind=1.;size=14.+22.*hot+8.*k;energy*=1.29;}
   if(d<.001){kind=2.;size=35.;energy=1.07;}
   angle=clock*.71+f*t*TAU;
   vec3 c=mix(vec3(1.,.74,.48),vec3(1.,.29,.51),j);
   tint=c*(z*energy*reveal*(1.+.6*twinkle)*smoothstep(5.8,6.16,time));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   gl_PointSize=max(1.,pixel*size);
 }`,dust,1);
// A few long-exposure trails, kept clear of the letter.
const flights=[];
for(let j=0;j<7;j++)for(let i=0;i<122;i++)flights.push(i/122,j,rand());
const meteors=dots({position:[flights,3]},{time,clock,pixel,width,galaxyMix},`
 uniform float time,clock,pixel,width,galaxyMix;
 varying vec3 tint;varying float kind,angle;
 ${turn}

 void main(){
   float tail=position.x,i=position.y,q=position.z;
   float seed=fract(i*.618);
   float t=fract(clock*(.145+.03*seed)+i*.309);
   float v=t-tail*.16;
   float fade=smoothstep(.03,.14,v)*(1.-smoothstep(.52,.69,v));
   vec3 p=vec3(-1.08+4.1*seed-5.8*v,2.87-seed*1.09-3.97*v,-1.86);
   p.x*=width;
   p.xy+=vec2(sin(i*97.+q*26.),cos(q*58.))*tail*.062;
   float glint=1.-smoothstep(.0,.98,tail);
   tint=vec3(1.19,.65,1.14)*fade*glint*(.19+.54*q)*(.8+.2*galaxyMix);
   kind=tail==0.?1.:0.;
   if(tail==0.)tint*=4.;
   angle=clock*1.5+i;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   gl_PointSize=max(1.,pixel*(tail==0.?34.:2.5+4.*glint));
 }`,dust,-2);
meteors.visible=!reduce;
const trail=[],sparkles=[];
for(let i=0;i<3400;i++)trail.push(rand(),rand(),rand());
for(let i=0;i<1550;i++)sparkles.push(rand(),rand(),rand());
const path=`
  vec3 path(float u){
    float sweep=sin(u*PI);
    vec3 v=mix(source,vec3(0.,1.994,0.),u);
    v.x+=width*sweep*(.71+1.43*sin(u*7.87+.64));
    v.z+=sweep*(1.42+.37*sin(u*5.7));
    return v;
  }
`;
// The leading point and its trail share the same path. No cut between
// leaving the open present, spiralling up the tree and setting the star.
const plume=dots({position:[trail,3]},{clock,time,pixel,source,width,shine},`
 uniform vec3 source;
 uniform float clock,time,pixel,width,shine;
 varying vec3 tint;varying float kind,angle;
 ${turn}
 ${path}
 void main(){
   float q=position.x,s=position.y,v=position.z;
   float u=smoothstep(2.02,7.27,time);
   float life=1.-smoothstep(7.09,7.88,time);
   float t=u*(1.-q);
   vec3 p=path(t);
   float d=.009+q*(.031+.22*pow(s,4.));
   float a=v*TAU+clock*4.5+q*6.;
   p+=vec3(cos(a),sin(a)*.43,sin(a))*d;
   float gain=life*(.72-.48*q)*smoothstep(1.72,2.33,time)*smoothstep(-.008,.035,t);
   tint=mix(vec3(1.,.16,.55),vec3(1.,.82,.30),s)*gain;
   kind=v>.988?1.:0.;angle=a;
   if(v<.09){kind=6.;tint*=.38;}
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   gl_PointSize=pixel*(kind>5.?38.:kind>0.?32.:3.+s*4.6);
 }`,dust,2);
const halo=dots({position:[sparkles,3]},{clock,time,pixel,shine,galaxyMix,twinkle},`
 uniform float clock,time,pixel,shine,galaxyMix,twinkle;
 varying vec3 tint;varying float kind,angle;
 ${turn}
 void main(){
   float t=position.x,s=position.y,q=position.z;
   float a=t*TAU+clock*.13;
   float radius=.30+.125*pow(.5+.5*cos(12.*a),12.)+.013*sin(clock*1.2);
   vec2 h=radial(a)*(radius+(s-.5)*.041);
   h.y+=1.994;
   vec3 p=vec3(h,s*.1);
   float glow=smoothstep(7.08,8.38,time);
   float head=exp(-abs(t-glow)*27.);
   tint=mix(vec3(1.,.56,.12),vec3(1.,.88,.58),s)*(.27+.26*head);
   tint*=smoothstep(t-.025,t+.035,glow)*shine*(1.-galaxyMix);
   kind=s>.976?1.:0.;angle=a+clock*.46;
   if(s<.16){kind=6.;tint*=.36;}
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   gl_PointSize=pixel*(kind>5.?27.:kind>0.?16.:4.+2.*s);
 }`,dust,1);
const shower=dots({position:[sparkles,3]},{time,clock,pixel,twinkle,width},`
 uniform float time,clock,pixel,twinkle,width;
 varying vec3 tint;varying float kind,angle;
 ${turn}
 void main(){
   float t=position.x,s=position.y,q=position.z;
   float u=clamp((time-7.14-.38*s)/2.21,0.,1.);
   float a=t*TAU;
   float r=(1.-pow(1.-u,3.))*(.56+2.6*q);
   vec3 p=vec3(cos(a)*r*width,1.99+sin(a)*r*.75-1.48*u*u,(s-.5)*r);
   kind=s>.986?1.:s>.926?2.:0.;angle=.48*sin(a+clock*2.);
   tint=mix(vec3(1.,.25,.64),vec3(1.,.78,.23),q)*smoothstep(.0,.1,u)*(1.-smoothstep(.28,1.,u));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   gl_PointSize=pixel*(kind>2.5?26.:kind>1.5?15.:4.);
 }`,dust,2);
// Two staggered shells. Each trail samples earlier positions on the same flight.
const shells=[];
for(let j=0;j<2;j++){
  for(let i=0;i<83;i++){
    for(let k=0;k<34;k++)shells.push(j,i,k/34);
  }
}
const fireworks=dots({position:[shells,3]},{time,pixel,width,galaxyMix},`
 uniform float time,pixel,width,galaxyMix;
 varying vec3 tint;varying float kind,angle;
 ${turn}
 void main(){
   float j=position.x,i=position.y,tail=position.z;
   float cycle=(time-6.42-.52*j)/4.35;
   float volley=floor(cycle),age=fract(cycle)*4.35-.97;
   float side=(2.*j-1.)*cos(PI*volley);
   float h=fract(volley*.382+.57*j),v=fract(i*.72413+h);
   vec2 center=vec2(side*(1.39+.10*h)*width,.91+.64*h);
   float a=i*2.39996+h*TAU;
   vec2 p=center;
   vec3 rose=mix(vec3(1.,.16,.44),vec3(.78,.38,1.),h);
   vec3 gold=vec3(1.,.71,.37);
   float gain=0.,size=4.6;
   kind=0.;angle=a;
   if(i<3.){
     float t=age-tail*.42;
     p+=vec2(-.24*side*t+.012*sin(i*17.+tail*7.),2.25*t-.71*t*t);
     gain=(1.-tail)*smoothstep(-.96,-.65,t)*(1.-smoothstep(-.015,.015,t));
     tint=gold;
     if(tail==0.){kind=1.;size=26.;}
   }else{
     float t=age-tail*(.47+.32*v);
     float radius=(.34+.78*sqrt(v))*(1.-exp(-2.14*max(0.,t)));
     p+=radial(a)*radius;
     p.y-=.30*t*t;
     float flicker=.66+.34*cos(22.*t+15.*i);
     gain=smoothstep(0.,.085,t)*(1.-smoothstep(.64,1.34+.74*v,t));
     gain*=pow(1.-tail,1.04)*flicker*1.64;
     tint=mix(rose,gold,step(.61,fract(.373*i+.32*j)));
     if(tail==0.){gain*=1.39;size=7.4;if(v>.81){kind=1.;size=13.;}}
     if(i==3.){p=center;size=78.;kind=6.;gain*=.28*(1.-smoothstep(.02,.32,t));}
   }
   tint*=gain*(1.-.66*galaxyMix);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,-.18,1.);
   gl_PointSize=max(1.,pixel*size);
 }`,dust,-2);
const anchor=new T.Vector3();
let opened=false,ready=false,elapsed=0,run=0,last=0,angle=0,rot=0,slope=0,drift=0;
let galaxyMode=0,prevBeat=-30;
let w,h,area,px;
function fit(){
  w=innerWidth;h=innerHeight;
  renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.65:1.85));renderer.setSize(w,h);
  area=$('frame').getBoundingClientRect();
  px=renderer.getPixelRatio();portrait.value=h>=w?1:0;
}
fit();
window.addEventListener('resize',fit);
if(window.ResizeObserver)new ResizeObserver(fit).observe($('frame'));
export function replay(){
  run=0;opened=false;prevBeat=-30;angle=rot=slope=drift=0;galaxyMode=galaxyMix.value=0;
  document.body.classList.add('opening');
  document.body.classList.remove('focus');
  fit();
}
export function finish(){
  if(run<11)run=11;
}
export function rotate(x,y){
  angle+=x*.012;slope=Math.max(-.28,Math.min(.26,slope+y*.003));
}
export function guide(x){drift=x*2.2}
export function galaxy(on){
  finish();galaxyMode=+on;prevBeat=elapsed;
}
export function toggleGalaxy(){galaxy(!galaxyMode)}
function animate(now){
  requestAnimationFrame(animate);
  const dt=last?Math.min(.09,(now-last)/1000):0;
  last=now;
  if(document.hidden)return;
  elapsed+=dt;
  run=reduce?12:run+dt;
  const t=time.value=run;
  const fade=smoothstep(1.13,4.92,t),stage=smoothstep(5.52,8.5,t);
  clock.value=reduce?0:elapsed;
  if(!reduce)angle+=dt*.168;
  rot+=(angle+drift-rot)*Math.min(1,dt*8);
  spin.value=rot;
  tilt.value+=(slope-tilt.value)*Math.min(1,dt*7);
  galaxyMix.value+=(galaxyMode-galaxyMix.value)*(reduce?1:Math.min(1,dt*3.4));
  twinkle.value=reduce?0:Math.max(0,1-(elapsed-prevBeat)*1.47);
  floor.value=smoothstep(3.5,6.4,t);
  shine.value=smoothstep(6.9,7.34,t);
  const unit0=Math.min(h/5.26,w/4.38);
  const unit1=Math.min(area.height/5.06,area.width/3.17);
  const unit=unit0+(unit1-unit0)*stage;
  const centerX=w*.5+(area.x+area.width*.5-w*.5)*stage;
  const centerY=h*.5+(area.y+area.height*.5-h*.5)*stage;
  width.value=Math.min(1.18,(w*(1.-stage)+stage*area.width)/unit/4.52);
  pixel.value=Math.max(.54,Math.min(1.65,unit/134))*px;
  camera.fov=2*Math.atan(h/(28*unit))*180/PI;
  camera.setViewOffset(w,h,w*.5-centerX,h*.5-centerY,w,h);
  camera.updateProjectionMatrix();
  const a=smoothstep(1.39,2.22,t),b=smoothstep(7.1,8.55,t);
  const lift=a-b;
  const hop=sin(PI*smoothstep(1.12,1.99,t));
  gift.scale.setScalar((1.-.996*galaxyMix.value)*(1.39-.64*fade)*(.8+.2*smoothstep(-.3,.82,t))*(1+.037*hop));
  gift.position.set(-1.31*width.value*fade,-.36-1.475*fade+.15*hop+.036*sin(clock.value*2.1),.87);
  gift.rotation.set(.24-.074*fade,-.42+.17*cos(clock.value*1.6)-.24*fade,-.042*hop);
  lid.position.set(-.41*lift,.38+lift*(.67+.061*sin(clock.value*3.5)),-.53*lift);
  lid.rotation.set(-.66*lift,.11*lift, .59*lift+.036*hop*sin(t*23.));
  light.intensity=lift*2.4;
  radiance.position.copy(gift.position);radiance.position.y+=.36*gift.scale.x;
  radiance.material.opacity=.93*lift;
  source.value.copy(radiance.position);source.value.z+=.29;
  camera.updateMatrixWorld();
  anchor.copy(gift.position).project(camera);
  const hit=$('gift'),size=unit*gift.scale.x*1.38;
  hit.style.cssText='visibility:'+(galaxyMix.value>.7?'hidden':'')+';left:'+((anchor.x+1)*w*.5)+'px;top:'+((1-anchor.y)*h*.5)+'px;width:'+size+'px;height:'+size+'px';
  const u=smoothstep(2.02,7.27,t),amp=sin(u*PI);
  spark.value.lerpVectors(source.value,topper.position,u);
  spark.value.x+=width.value*amp*(.71+1.43*sin(u*7.87+.64));
  spark.value.z+=amp*(1.42+.37*sin(u*5.7));
  flash.position.copy(spark.value);ray.position.copy(flash.position);
  const pop=sin(PI*smoothstep(6.94,7.96,t));
  flash.material.opacity=lift*(.82+.17*sin(clock.value*7.2))+pop*1.55;
  ray.material.opacity=lift*.56+pop;
  flash.scale.setScalar(1.72+2.62*pop);
  chain.visible=t>5.8&&galaxyMix.value<.995;
  plume.visible=t>1.72&&t<7.9;
  fireworks.visible=t>6.42&&!reduce;
  halo.visible=t>7.05;shower.visible=t>7.13&&t<9.8&&!reduce;
  topper.scale.setScalar(shine.value*(1+.46*pop+.04*sin(clock.value*2.95))*(1-galaxyMix.value));
  star.material.rotation=-1.14*(1-shine.value)+.045*sin(clock.value*2.);
  haze.material.opacity=.54*floor.value;lake.material.opacity=.75*smoothstep(2.7,4.4,t)*(1.-galaxyMix.value);
  if(!opened&&t>=8.12){
    opened=true;
    document.body.classList.remove('opening');
  }
  renderer.render(scene,camera);
  if(!ready){$('loading').hidden=true;ready=true}
}
requestAnimationFrame(animate);
