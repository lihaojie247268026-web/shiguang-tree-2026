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
  const unit=Math.min(b.height/4.9,w/2.53);
  const available=w/unit;
  spans.value.set(Math.min(1.11,available/4.20),Math.min(1.42,available/4.15),
    Math.min(1.12,available/4.06),Math.min(1.19,available/3.99));
  camera.fov=2*Math.atan(h/(24*unit))*180/PI;
  camera.setViewOffset(w,h,0,h*.5-b.y-b.height*.5,w,h);
  camera.updateProjectionMatrix();
  pixel.value=Math.max(.53,unit/140)*renderer.getPixelRatio();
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
  scales.push(.7+rand()**5*9,rand()*tau);
}
field({position:[dots,3],seed:[scales,2]},{time,pixel,open,pulse},`
  uniform float time,pixel,open,pulse;
  attribute vec2 seed;varying vec3 c;
  void main(){
    vec2 p=position.xy;
    float z=position.z;
    p.y=mod(p.y-time*(.021+.11*z*z)+1.,2.)-1.;
    p.x+=sin(time*.46+seed.y)*.025;
    p*=1.+pulse*z*.66;
    gl_Position=vec4(p,0.,1.);
    gl_PointSize=max(1.,pixel*seed.x*(.95+pulse));
    c=mix(vec3(.53,.95,1.),vec3(1.,.73,.32),step(.65,z))*(.52+.37*sin(seed.y+time*1.7))*(1.-.43*open);
  }`,`
  varying vec3 c;
  void main(){float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(c*(1.-smoothstep(.05,1.,d)),0.);}`);

// Build each tier from curved boughs, paired sprays and snow on their upper faces.
const midnight=[.025,.17,.32],spruce=[.04,.46,.66],ice=[.32,.8,1],snow=[.83,.95,1];
const gold=[1,.44,.065],warm=[1,.79,.36],berry=[1,.017,.046];
const pos=[],tint=[],info=[],halo=[];
function mote(x,y,z,color,size,kind=0,strength=1){
  pos.push(x,y,z);tint.push(...color);
  info.push(size,kind,rand()*tau,strength);
  const q=tau*rand(),rad=1.79+.11*sin(6*q+rand())+jitter()*(rand()<.78?.27:1.15);
  halo.push(rad*cos(q),rad*sin(q),jitter()*1.7);
}
// Faceted sprays sit just under the loose particles. Adjacent leaflets
// overlap along a curved rib, so the silhouette holds as the fir turns.
const leaves=[],lightness=[];
function spray(angle,r,y,fan,t,length){
  const dx=cos(angle),dz=sin(angle);
  function vertex(x,side,h,shade){
    leaves.push(x*dx-side*dz,y+h,x*dz+side*dx);
    lightness.push(shade);
  }
  const w=fan+.019,step=.056+length*.043;
  const shade=.12+.21*t+.09*jitter(),frost=.38+.5*t+.13*jitter();
  for(const s of [-1,1]){
    const side=s*w*(1.05+rand()*.42);
    const rise=.071+jitter()*.155,reach=r+step*(.86+rand()*.53);
    vertex(r-step,0,-.048,.04);
    vertex(reach,side,.008,shade);
    vertex(r+step*1.5,0,-.031,shade*.65);
    for(let n=0;n<4;n++){
      const u=(n+1)*.25,v=u-.32;
      const x=r-step+u*step*1.72;
      const h=rise*(1-u*.48);
      vertex(r-step,0,h*.34,shade*.47);
      vertex(x,side*u,h*.4,shade);
      vertex(x+step*.93,side*(u+.21),h+.05*rand(),frost);
      vertex(x-step*.8,side*v,h*.31,shade);
      vertex(x+step*.93,side*(u+.21),h+.05*rand(),frost);
      vertex(r+.56*step,0,.025,shade*.32);
    }
  }
}
for(let layer=0;layer<9;layer++){
  const f=layer/8,n=10+layer*2;
  const radius=.22+1.51*f**.95,top=1.806-2.94*f,drop=.34+.36*f;
  for(let branch=0;branch<n;branch++){
    const a=tau*(branch+jitter()*.22)/n+2.4*layer;
    const length=radius*(1+jitter()*.13),slope=drop+jitter()*(.12+.22*f);
    const count=phone?12:16;
    for(let i=0;i<count;i++){
      const t=(i+.5)/count, bend=a+.12*t;
      const r=length*t,y=top-slope*(1-(1-t)**1.11)+.077*t**8;
      const fan=(.052+.173*f)*Math.sin(t*PI)**.56;
      spray(bend,r,y,fan,t,length);
      for(let j=0;j<10;j++){
        const u=jitter()*2,v=rand(),edge=Math.abs(u);
        const side=fan*u,reach=r+.52*fan*edge+jitter()*.052;
        const snowcap=v>.68&&t>.43;
        const h=y+.108*(v-.5)+fan*(.51*edge-.28)+jitter()*.069;
        const dye=snowcap?(v>.92?snow:ice):v<.47?midnight:spruce;
        mote(reach*cos(bend)-side*sin(bend),h,reach*sin(bend)+side*cos(bend),dye,
          snowcap?3+rand()*5:4+rand()*7,0,(.18+.66*t)*(.45+.65*rand()));
      }
    }
    const tip=a+.12;
    mote(length*cos(tip),top-slope+.08,length*sin(tip),branch%3?warm:snow,15+rand()*19,1,.88);
    if((branch+layer)%3===0&&layer>0){
      const r=length*.87;
      mote(r*cos(tip),top-slope+.098+jitter()*.125,r*sin(tip),branch%2?berry:gold,30+rand()*19,2,1.12);
    }
    for(let j=0;j<3;j++){
      const t=.48+.51*rand(),r=length*t;
      mote(r*cos(tip),top-slope*(1-(1-t)**1.11)+.08+jitter()*.22,r*sin(tip),
        j?warm:gold,10+rand()*16,1,.96);
    }
  }
}
// A champagne-gold comet follows the folds of a twisting ribbon.
for(let strand=0;strand<7;strand++){
  for(let i=0;i<855;i++){
    const t=i/855,fold=t*23.15+.25*sin(12*t),edge=(strand-3)/3;
    const a=fold+.14*sin(8*t)+.029*edge;
    const r=.085+1.78*t+.049*edge*cos(t*26);
    const y=1.82-3.73*t+.077*sin(12*t)-.067*edge*sin(26*t+.61);
    const flash=i%104===0&&strand===2,d=strand===6?.1:.014;
    mote(r*cos(a)+jitter()*d,y+jitter()*d,r*sin(a),strand===0||strand===4?warm:gold,
      flash?29:strand===4?6.7:2.6+rand()*3.45,flash?1:3,1.01);
  }
}
for(let i=0;i<1260;i++){
  const f=Math.sqrt(rand()),a=tau*rand(),r=.12+f*(1.52+rand()**2*.87);
  mote(r*cos(a),2-3.84*f+jitter()*.38,r*sin(a),rand()<.56?warm:ice,2+rand()*6,0,.82);
}
// Rolling banks of fine snow stretch beyond the edges of the tree.
for(let i=0;i<3400;i++){
  const x=jitter()*10,z=jitter()*2.8;
  const y=-2.105+.069*sin(x*2.4+z)+.11*z+.045*jitter();
  mote(x,y,z,i%5?ice:warm,2+rand()**3*7,4,.64);
}
const needles=new T.BufferGeometry();
needles.setAttribute('position',new T.Float32BufferAttribute(leaves,3));
needles.setAttribute('shade',new T.Float32BufferAttribute(lightness,1));
const firOpacity={value:0};
const fir=new T.Mesh(needles,new T.ShaderMaterial({
  transparent:true,side:T.DoubleSide,forceSinglePass:true,
  uniforms:{spin,spans,firOpacity,pitch:{get value(){return tilt}}},
  vertexShader:`
    attribute float shade;
    uniform float spin,pitch;
    uniform vec4 spans;
    varying float value;
    mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
    void main(){
      vec3 p=position;
      p.xz=turn(spin)*p.xz*spans.x;
      p.yz=turn(.052+pitch)*p.yz;
      value=shade*(.73+.27*smoothstep(-.2,.57,p.z));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,
  fragmentShader:`
    uniform float firOpacity;
    varying float value;
    void main(){
      vec3 dye=mix(vec3(.008,.055,.112),vec3(.018,.238,.287),smoothstep(.07,.5,value));
      dye=mix(dye,vec3(.86,.97,1.),smoothstep(.40,.78,value));
      gl_FragColor=vec4(dye,firOpacity);
    }`
}));
fir.renderOrder=-1;scene.add(fir);
// Each star keeps its identity across all four arrangements.
const cloud=[],wreath=[],heart=[];
for(let i=0;i<pos.length/3;i++){
  const u=rand(),theta=rand()*tau,kind=info[4*i+1];
  const line=kind===3,outer=kind===4;
  // Three spiral arms and two very fine inclined orbits.
  const radius=1.94*Math.pow(rand(),.68);
  const angle=i%3*tau/3+3.56*Math.log(.35+radius)+jitter()*(line?.12:.56);
  const haze=(.12+.39*u)*rand()**2;
  if(outer){
    const r=(i%2===0?2.04:1.71)+jitter()*.027;
    cloud.push(r*cos(theta),r*sin(theta),.26*cos(2*theta)+jitter()*.03,2+i%2);
  }else{
    cloud.push(radius*cos(angle)+jitter()*haze,radius*sin(angle)+jitter()*haze,
      jitter()*(haze+.13+Math.exp(-radius*3)*.65),radius/2.08);
  }

  // Bunched evergreen tips, a twisted gold cord, a velvet bow and a suspended star.
  if(u<.13){
    const side=i%2?1:-1,t=rand(),h=jitter();
    if(u<.015){
      wreath.push(.15*sin(theta)*t,1.49+.145*cos(theta)*t,.59,4);
    }else if(u<.055){
      wreath.push(side*(.05+.35*t+.14*h+.055*sin(t*6)),1.46-.66*t+.095*Math.abs(h),.47+.047*sin(t*5),3);
    }else{
      const y=(.13+.55*t)*h;
      wreath.push(side*(.045+.62*t-.5*y*y),1.54+.155*t+y,.47+.11*sin(t*PI)+.08*sin(y*13),3);
    }
  }else if(u<.182){
    if(u<.138)wreath.push(jitter()*.015,.59+rand()*.6,.09,5);
    else{
      const a=PI*(i%6)/3,t=rand(),branch=Math.floor(i/6)%3===0?0:.165*rand();
      const y=branch?(.21+(Math.floor(i/6)%2)*.135+branch*.69):.55*t;
      const x=branch*(rand()<.5?1:-1);
      wreath.push(x*cos(a)-y*sin(a)+jitter()*.032,y*cos(a)+x*sin(a)+jitter()*.032,.09,5);
    }
  }else if(outer){
    const r=2.01+jitter()*(i%2?.24:.019);
    wreath.push(r*cos(theta),r*sin(theta),jitter()*.14,2);
  }else{
    const a=theta*14+sin(3*theta)+jitter()*.23;
    const r=line?1.49+.36*cos(a):1.49+.405*jitter()*2+.05*cos(39*theta);
    const z=line?.36*sin(a):jitter()*.51;
    wreath.push(r*cos(theta),r*sin(theta),z,line?1:0);
  }

  // A rounded heart shell with two interlaced strands and an expanding echo.
  const q=jitter()*2,scale=line?.9+.05*sin(7*theta+(i%2)*PI):outer?1:.34+.66*Math.sqrt(1-q*q);
  const x=1.83*sin(theta)**3;
  const y=.116*(13*cos(theta)-5*cos(2*theta)-2*cos(3*theta)-cos(4*theta))+.2;
  const spread=line||outer?.018:.15;
  heart.push(scale*x+jitter()*spread,scale*y+jitter()*spread,line?.51*cos(7*theta):outer?0:q*.69,theta);
}
const mixShape={value:new T.Vector4(1,0,0,0)}, morph={value:0}, beat={value:0}, turnByHand={value:0};
field({galaxy:[cloud,4],garland:[wreath,4],love:[heart,4],position:[pos,3],tone:[tint,3],trait:[info,4],orbit:[halo,3]},
  {spans,weights:mixShape,morph,beat,twist:turnByHand,time,open,pixel,spin,pulse,aspect,intro,direction,wall,pitch:{get value(){return tilt}}},`
  uniform float time,open,pixel,spin,pulse,aspect,intro,direction,wall,pitch;
  uniform vec4 weights,spans;uniform float morph,beat,twist;
  attribute vec4 galaxy,garland,love;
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
    if(kind==4.){
      p.y+=.035*sin(time*1.1+p.x*2.+p.z*3.);
      p.x+=.21*sin(time*.76+seed);
    }else{
      p.xz=turn(spin)*p.xz*spans.x;
      p.yz=turn(.052+pitch)*p.yz;
      p.y+=.011*sin(phase*.57);
    }
    vec3 lamp=tone;
    vec3 tint=mix(vec3(1.,.75,.36),vec3(.52,.91,1.),step(.6,fract(seed*5.)));
    float gain=1.;
    p*=weights.x;lamp*=weights.x;
    if(weights.y>0.){
      vec3 c=galaxy.xyz;
      float rad=galaxy.w;
      c.xy=turn(time*.245+.19*sin(.56*time+rad*4.)+twist)*c.xy;
      c.yz=turn(.71+pitch+.12*sin(time*.44)+(rad>1.5?(rad-2.5)*.57:0.))*c.yz;
      c.xy=turn(.41)*c.xy;
      c*=spans.y;
      c.y*=1.+.26*max(0.,1.15-spans.y);
      p+=c*weights.y;
      vec3 blue=mix(vec3(.36,.24,.95),vec3(.07,.73,1.),fract(seed*13.));
      vec3 col=mix(vec3(1.,.58,.25),blue,smoothstep(.09,.53,rad));
      if(kind==1.||kind==2.)col=tint;
      if(kind==3.)col=mix(vec3(.44,.78,1.),vec3(1.,.53,.26),step(.56,fract(seed*2.)));
      if(rad>1.5)col=mix(tint,vec3(.22,.47,1.),.45);
      lamp+=col*weights.y;
      gain+=weights.y*(rad>1.5?-.25:-.38+.16*rad);
    }
    if(weights.z>0.){
      vec3 c=garland.xyz;
      float tag=garland.w;
      if(tag==5.)c.x+=.078*sin(1.63*time)*(1.-c.y/1.2);
      if(tag==2.)c.xy=turn(time*.13)*c.xy;
      if(tag<2.)c.xy=turn(.045*sin(.84*time))*c.xy;
      c.xz=turn(.13*sin(time*.91)+twist*.46)*c.xz;
      c.yz=turn(pitch*.75)*c.yz;
      c*=spans.z;
      c.y*=1.+.24*(1.1-spans.z);
      p+=c*weights.z;
      vec3 col=mix(vec3(.035,.52,.22),vec3(.09,.76,.6),fract(seed*7.));
      if(kind==1.)col=tint;
      if(kind==2.)col=vec3(1.,.019,.028);
      if(tag==1.||tag==2.)col=vec3(1.,.54,.12);
      if(tag==3.)col=vec3(1.,.013,.033);
      if(tag==4.)col=vec3(1.,.66,.18);
      if(tag==5.)col=vec3(.73,.97,1.);
      float sweep=pow(max(0.,cos(atan(c.y,c.x)-time*1.62)),14.);
      lamp+=col*weights.z;
      gain+=weights.z*(tag==2.?-.48:tag==3.?-.12:tag==5.?-.18:.08+sweep*.73);
    }
    if(weights.w>0.){
      vec3 h=love.xyz;
      float echo=fract(.55*time);
      h*=1.+beat*.065;
      if(kind==4.)h.xy*=1.+.38*echo;
      h.xz=turn(twist*.5+.19*sin(.83*time))*h.xz;
      h.yz=turn(pitch*.74)*h.yz;
      h*=spans.w;
      h.y*=1.+.29*(1.14-spans.w);
      p+=h*weights.w;
      float trace=pow(max(0.,cos(love.w*2.-time*2.9)),10.);
      vec3 col=mix(vec3(.95,.014,.11),vec3(.94,.16,.49),fract(seed*8.));
      if(kind==3.)col=mix(vec3(1.,.2,.24),vec3(1.,.75,.27),trace);
      if(kind==1.||kind==2.)col=vec3(1.,.64,.46);
      lamp+=col*weights.w;
      gain+=weights.w*(kind==4.?-.97+.91*(1.-echo):-.16+.36*beat+trace*.45);
    }
    float front=smoothstep(-.65,.65,p.z);
    if(kind==3.)gain+=weights.x*1.8*pow(max(0.,cos(position.y*1.65-time*2.75)),24.);
    vec3 ring=orbit;
    ring.xy=turn(time*.115+direction*pulse*1.13+wall*.55)*ring.xy;
    ring.x*=mix(aspect,aspect*1.25,wall);
    ring.y*=1.-wall*.06;
    p=mix(p,ring,open);
    float force=swirl*1.2+pulse*.47+morph*.58+(1.-intro)*2.5;
    p.xy=turn(force*(.8+seed*.27)*direction)*p.xy;
    p.xy+=force*vec2(sin(seed),cos(seed))*(.6+fract(seed*23.)*2.);
    p.z+=force*2.18*sin(seed*8.);
    float bright=mix(.32,1.,front);
    if(kind==3.)bright=mix(.17,1.18,front);
    if(kind==4.)bright=.72;
    else bright*=mix(1.,.1+.9*smoothstep(-.25,.38,p.z),weights.x);
    lamp=mix(lamp,mod(seed,1.)>.58?vec3(1.,.65,.21):vec3(.14,.72,.63),open*.77);
    color=lamp*trait.w*mix(bright*gain,.36-wall*.13,open)*(.5+.73*blink)*(.32+.68*intro);
    if(kind==1.)color*=1.07;
    if(kind==2.)color*=mix(1.,1.48-.61*blink,weights.x);
    if(kind==3.)color*=1.+.7*pow(max(0.,cos(position.y*6.+time*3.)),12.);
    vec4 view=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*view;
    gl_PointSize=max(1.,pixel*trait.x*(kind==2.?mix(.58,1.12,weights.x*(1.-open)):mix(.84,1.,weights.x))*12./(-view.z)*(kind==1.?blink:1.)*(1.+force*.32));
  }`,`
  varying vec3 color;varying float kind;
  uniform vec4 weights;uniform float open;
  void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float r=length(p);
    if(r>=1.)discard;
    float cover=0.;
    vec3 c=color*(.64*pow(1.-r,3.)+1.09*exp(-r*r*16.));
    if(kind==1.){
      float star=pow(1.-min(abs(p.x),abs(p.y)),29.)*(1.-r);
      c=color*(1.6*star+.31*pow(1.-r,3.)+1.9*exp(-r*r*75.));
    }
    if(kind==2.){
      float edge=1.-smoothstep(.345,.38,r);
      cover=weights.x*(1.-open)*smoothstep(.38,.78,color.r)*edge;
      float spec=exp(-360.*dot(p+.115,p+.115));
      c=color*(.28*pow(1.-r,2.)+edge*(.64-.9*p.x-.97*p.y+.58*smoothstep(.29,.36,r)));
      c+=vec3(1.,.98,.79)*spec*min(1.,color.r*2.9);
    }
    gl_FragColor=vec4(c,cover);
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
  // Eight cut-glass points around a fine gilded halo.
  c.strokeStyle='#ffe39b';c.lineWidth=1.45;
  for(const radius of [55,60]){
    c.beginPath();c.arc(0,0,radius,0,tau);c.stroke();
  }
  for(let i=0;i<8;i++){
    const r=i%2?66:i%4?100:124;
    for(const side of [-1,1]){
      c.beginPath();c.moveTo(0,0);c.lineTo(side*13,31);c.lineTo(0,r);c.closePath();
      c.fillStyle=side===1?'#ffa72e':'#fff5d0';c.fill();c.stroke();
    }
    c.rotate(PI/4);
  }
});
const crown=new T.Group();scene.add(crown);crown.position.set(0,2.037,0);
function light(parent,map,color,w,h,opacity=1){
  const sprite=new T.Sprite(new T.SpriteMaterial({map,color,opacity,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
  sprite.material.depthTest=false;sprite.scale.set(w,h,1);parent.add(sprite);return sprite;
}
light(crown,glow,0xff8c21,2.32,2.32,.35);
light(crown,glow,0xffc36c,3.8,.031,.88);
light(crown,starMap,0xffffff,.67,.67);
const spark=light(crown,glow,0xffd48a,.35,.35,.9);
const mist=light(scene,glow,0x1160ce,4.3,4.65,.36);mist.position.z=-.45;
const core=light(scene,glow,0xffecd9,1.18,1.18,0);
const ray=light(scene,glow,0xffc776,3.86,.067,0);
const nebula=light(scene,glow,0x6376ff,7.4,4.26,0);
const ruby=light(scene,glow,0xff2468,5.8,5.6,0);
const lake=light(scene,glow,0x83d3ff,6.3,.52,.72);lake.position.y=-2.12;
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
export function drag(x,y){rotGoal+=x*.013;manual+=x*.012;tiltGoal=Math.max(-.34,Math.min(.36,tiltGoal+y*.004))}
export function guide(value){drift=value}
function loop(now){
  requestAnimationFrame(loop);
  const dt=Math.min(.08,(now-last)/1000);last=now;elapsed+=dt;
  time.value=elapsed*pace;
  const follow=Math.min(1,dt*8);
  if(!reduce)rotGoal+=dt*.14;
  rot+=(rotGoal+drift-rot)*follow;tilt+=(tiltGoal-tilt)*follow;spin.value=rot;
  const age=elapsed-burst;
  mixTime=reduce?1:clamp(mixTime+dt/1.48);
  const t=mixTime*mixTime*(3-2*mixTime);
  mixShape.value.lerpVectors(startMix,endMix,t);
  morph.value=Math.sin(t*PI);
  const phase=time.value*tau*.55;
  beat.value=reduce?0:Math.max(0,cos(phase))**16+.53*Math.max(0,cos(phase-1.31))**19;
  const twist=mixShape.value.y>.5?manual:Math.max(-1,Math.min(1,manual));
  turnByHand.value+=(twist+drift-turnByHand.value)*follow;
  intro.value=reduce?1:1-Math.pow(1-clamp((now-born)/1750),3);
  open.value+=Math.sign(target-open.value)*Math.min(Math.abs(target-open.value),reduce?1:dt*1.07);
  wall.value+=(showAll-wall.value)*follow;
  pulse.value=reduce?0:sin(PI*clamp(age/.87));
  shock.value=clamp(age/1.34);blast.visible=shock.value<1&&!reduce;
  trails.visible=blast.visible&&shock.value<.76;
  const weight=(1-open.value)*mixShape.value.x;
  firOpacity.value=weight*intro.value**5*(1-morph.value)**3;
  fir.visible=firOpacity.value>.02;
  crown.scale.setScalar(weight*intro.value*(1+.045*sin(time.value*3)));
  mist.material.opacity=.24*weight;lake.material.opacity=.64*weight;
  spark.material.opacity=.87+.38*sin(time.value*3.5);
  const {y:galaxy,z:garland,w:love}=mixShape.value;
  const visible=1-open.value;
  core.material.opacity=(galaxy*.96+garland*.36)*visible;
  ray.material.opacity=(galaxy*.88+garland*.33)*visible;
  nebula.material.opacity=galaxy*.72*visible;
  nebula.material.rotation=.41;
  ruby.material.opacity=love*(.44+.35*beat.value)*visible;
  if(!reduce)sky.style.transform='translate('+2.3*sin(elapsed*.22)+'%, '+2.1*cos(elapsed*.33)+'%) scale(1.08)';
  renderer.render(scene,camera);
}
requestAnimationFrame(loop);
