var R0=0,rf=1,C0=2;var lc=1,I0=2,Eo=3,Vs=0,Pn=1,ai=2,vr=0,Ao=1,hc=2,of=3,af=4,P0=5;var yr=100,L0=101,D0=102,N0=103,U0=104,F0=200,O0=201,B0=202,k0=203,cf=204,lf=205,z0=206,G0=207,V0=208,H0=209,W0=210,X0=211,q0=212,Y0=213,Z0=214,Fl=0,Ol=1,Bl=2,uo=3,kl=4,zl=5,Gl=6,Vl=7,hf=0,J0=1,$0=2,zi=0,uf=1,df=2,ff=3,pf=4,mf=5,gf=6,_f=7;var xf=300,Sr=301,Ro=302,yh=303,Sh=304,Hl=1e3,Fi=1001,Wl=1002,ln=1003,K0=1004;var uc=1005;var Cn=1006,Mh=1007;var fs=1008;var Un=1009,vf=1010,yf=1011,Co=1012,bh=1013,yi=1014,Si=1015,Mi=1016,wh=1017,Th=1018,Mr=1020,Sf=35902,Mf=35899,bf=1021,wf=1022,bi=1023,hs=1026,ps=1027,Tf=1028,Eh=1029,Hs=1030,Ah=1031;var Rh=1033,dc=33776,fc=33777,pc=33778,mc=33779,Ch=35840,Ih=35841,Ph=35842,Lh=35843,Dh=36196,Nh=37492,Uh=37496,Fh=37488,Oh=37489,gc=37490,Bh=37491,kh=37808,zh=37809,Gh=37810,Vh=37811,Hh=37812,Wh=37813,Xh=37814,qh=37815,Yh=37816,Zh=37817,Jh=37818,$h=37819,Kh=37820,jh=37821,Qh=36492,tu=36494,eu=36495,nu=36283,iu=36284,_c=36285,su=36286;var Ea=2300,Xl=2301,Nl=2302,qd=2303,Yd=2400,Zd=2401,Jd=2402;var j0=3200;var ru=0,Q0=1,ms="",Gn="srgb",Aa="srgb-linear",Ra="linear",ve="srgb";var Ul=7680;var tg=519,eg=512,ng=513,ig=514,Ef=515,sg=516,rg=517,Af=518,Rf=519,Cf=35044;var If="300 es",ii=2e3,fo=2001;function hy(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function uy(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ca(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function og(){let e=Ca("canvas");return e.style.display="block",e}var Zm={},po=null;function Ia(...e){let t="THREE."+e.shift();po?po("log",t,...e):console.log(t,...e)}function ag(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Xt(...e){e=ag(e);let t="THREE."+e.shift();if(po)po("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function qt(...e){e=ag(e);let t="THREE."+e.shift();if(po)po("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ba(...e){let t=e.join(" ");t in Zm||(Zm[t]=!0,Xt(...e))}function cg(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var lg={[Fl]:Fl,[Bl]:Gl,[kl]:kl,[uo]:zl,[Ol]:Ol,[Gl]:Bl,[Vl]:Vl,[zl]:uo},Oi=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yd=Math.PI/180,ql=180/Math.PI;function Ws(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[e&255]+xn[e>>8&255]+xn[e>>16&255]+xn[e>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[n&63|128]+xn[n>>8&255]+"-"+xn[n>>16&255]+xn[n>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function re(e,t,n){return Math.max(t,Math.min(n,e))}function dy(e,t){return(e%t+t)%t}function Sd(e,t,n){return(1-n)*e+n*t}function hg(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function ou(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ug(e,t){if(t.constructor===Float32Array)return e;let n=ou(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function dg(e,t){if(t.constructor===Float32Array)return e;let n=ou(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var Ff=class Ff{constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ff.prototype.isVector2=!0;var ut=Ff,Bi=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],m=r[o+2],S=r[o+3];if(d!==S||c!==u||l!==f||h!==m){let g=c*u+l*f+h*m+d*S;g<0&&(u=-u,f=-f,m=-m,S=-S,g=-g);let p=1-a;if(g<.9995){let M=Math.acos(g),w=Math.sin(M);p=Math.sin(p*M)/w,a=Math.sin(a*M)/w,c=c*p+u*a,l=l*p+f*a,h=h*p+m*a,d=d*p+S*a}else{c=c*p+u*a,l=l*p+f*a,h=h*p+m*a,d=d*p+S*a;let M=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=M,l*=M,h*=M,d*=M}}t[n]=c,t[n+1]=l,t[n+2]=h,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[n]=a*m+h*d+c*f-l*u,t[n+1]=c*m+h*u+l*d-a*f,t[n+2]=l*m+h*f+a*u-c*d,t[n+3]=h*m-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),d=a(r/2),u=c(i/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],c=n[9],l=n[2],h=n[6],d=n[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,c=n._y,l=n._z,h=n._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-n;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,n=Math.sin(n*l)/h,this._x=this._x*c+i*n,this._y=this._y*c+s*n,this._z=this._z*c+r*n,this._w=this._w*c+o*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+s*n,this._z=this._z*c+r*n,this._w=this._w*c+o*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Of=class Of{constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Jm.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Jm.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*n-r*s),d=2*(r*i-o*n);return this.x=n+c*l+o*d-a*h,this.y=i+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,c=n.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Md.copy(this).projectOnVector(t),this.sub(Md)}reflect(t){return this.sub(Md.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Of.prototype.isVector3=!0;var D=Of,Md=new D,Jm=new Bi,Bf=class Bf{constructor(t,n,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l)}set(t,n,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=n,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],S=s[0],g=s[3],p=s[6],M=s[1],w=s[4],y=s[7],A=s[2],E=s[5],_=s[8];return r[0]=o*S+a*M+c*A,r[3]=o*g+a*w+c*E,r[6]=o*p+a*y+c*_,r[1]=l*S+h*M+d*A,r[4]=l*g+h*w+d*E,r[7]=l*p+h*y+d*_,r[2]=u*S+f*M+m*A,r[5]=u*g+f*w+m*E,r[8]=u*p+f*y+m*_,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return n*o*h-n*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,m=n*d+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/m;return t[0]=d*S,t[1]=(s*l-h*i)*S,t[2]=(a*i-s*o)*S,t[3]=u*S,t[4]=(h*n-s*c)*S,t[5]=(s*r-a*n)*S,t[6]=f*S,t[7]=(i*c-l*n)*S,t[8]=(o*n-i*r)*S,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+n,0,0,1),this}scale(t,n){return ba("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bd.makeScale(t,n)),this}rotate(t){return ba("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bd.makeRotation(-t)),this}translate(t,n){return ba("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bd.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Bf.prototype.isMatrix3=!0;var Jt=Bf,bd=new Jt,$m=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Km=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fy(){let e={enabled:!0,workingColorSpace:Aa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ve&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(s.r=ho(s.r),s.g=ho(s.g),s.b=ho(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?Ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Aa]:{primaries:t,whitePoint:i,transfer:Ra,toXYZ:$m,fromXYZ:Km,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:$m,fromXYZ:Km,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),e}var le=fy();function ls(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ho(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Yr,Yl=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Yr===void 0&&(Yr=Ca("canvas")),Yr.width=t.width,Yr.height=t.height;let s=Yr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Yr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Ca("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ls(n[i]/255)*255):n[i]=ls(n[i]);return{data:n,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},py=0,mo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:py++}),this.uuid=Ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wd(s[o].image)):r.push(wd(s[o]))}else r=wd(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function wd(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Yl.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var my=0,Td=new D,In=class e extends Oi{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Fi,s=Fi,r=Cn,o=fs,a=bi,c=Un,l=e.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:my++}),this.uuid=Ws(),this.name="",this.source=new mo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Td).x}get height(){return this.source.getSize(Td).y}get depth(){return this.source.getSize(Td).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Xt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Xt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hl:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case Wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hl:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case Wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=xf;In.DEFAULT_ANISOTROPY=1;var kf=class kf{constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],S=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let w=(l+1)/2,y=(f+1)/2,A=(p+1)/2,E=(h+u)/4,_=(d+S)/4,b=(m+g)/4;return w>y&&w>A?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=E/i,r=_/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=_/r,s=b/r),this.set(i,s,r,n),this}let M=Math.sqrt((g-m)*(g-m)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-S)/M,this.z=(u-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this.w=re(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this.w=re(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kf.prototype.isVector4=!0;var Ce=kf,Zl=class extends Oi{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Ce(0,0,t,n),this.scissorTest=!1,this.viewport=new Ce(0,0,t,n),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:t,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new mo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Zl{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Pa=class extends In{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jl=class extends In{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var vh=class vh{constructor(t,n,i,s,r,o,a,c,l,h,d,u,f,m,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l,h,d,u,f,m,S,g)}set(t,n,i,s,r,o,a,c,l,h,d,u,f,m,S,g){let p=this.elements;return p[0]=t,p[4]=n,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=S,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vh().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Zr.setFromMatrixColumn(t,0).length(),r=1/Zr.setFromMatrixColumn(t,1).length(),o=1/Zr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,m=a*h,S=a*d;n[0]=c*h,n[4]=-c*d,n[8]=l,n[1]=f+m*l,n[5]=u-S*l,n[9]=-a*c,n[2]=S-u*l,n[6]=m+f*l,n[10]=o*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,m=l*h,S=l*d;n[0]=u+S*a,n[4]=m*a-f,n[8]=o*l,n[1]=o*d,n[5]=o*h,n[9]=-a,n[2]=f*a-m,n[6]=S+u*a,n[10]=o*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,m=l*h,S=l*d;n[0]=u-S*a,n[4]=-o*d,n[8]=m+f*a,n[1]=f+m*a,n[5]=o*h,n[9]=S-u*a,n[2]=-o*l,n[6]=a,n[10]=o*c}else if(t.order==="ZYX"){let u=o*h,f=o*d,m=a*h,S=a*d;n[0]=c*h,n[4]=m*l-f,n[8]=u*l+S,n[1]=c*d,n[5]=S*l+u,n[9]=f*l-m,n[2]=-l,n[6]=a*c,n[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,m=a*c,S=a*l;n[0]=c*h,n[4]=S-u*d,n[8]=m*d+f,n[1]=d,n[5]=o*h,n[9]=-a*h,n[2]=-l*h,n[6]=f*d+m,n[10]=u-S*d}else if(t.order==="XZY"){let u=o*c,f=o*l,m=a*c,S=a*l;n[0]=c*h,n[4]=-d,n[8]=l*h,n[1]=u*d+S,n[5]=o*h,n[9]=f*d-m,n[2]=m*d-f,n[6]=a*h,n[10]=S*d+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gy,t,_y)}lookAt(t,n,i){let s=this.elements;return kn.subVectors(t,n),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Ps.crossVectors(i,kn),Ps.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Ps.crossVectors(i,kn)),Ps.normalize(),al.crossVectors(kn,Ps),s[0]=Ps.x,s[4]=al.x,s[8]=kn.x,s[1]=Ps.y,s[5]=al.y,s[9]=kn.y,s[2]=Ps.z,s[6]=al.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],S=i[6],g=i[10],p=i[14],M=i[3],w=i[7],y=i[11],A=i[15],E=s[0],_=s[4],b=s[8],U=s[12],I=s[1],N=s[5],z=s[9],H=s[13],C=s[2],B=s[6],V=s[10],F=s[14],et=s[3],X=s[7],J=s[11],tt=s[15];return r[0]=o*E+a*I+c*C+l*et,r[4]=o*_+a*N+c*B+l*X,r[8]=o*b+a*z+c*V+l*J,r[12]=o*U+a*H+c*F+l*tt,r[1]=h*E+d*I+u*C+f*et,r[5]=h*_+d*N+u*B+f*X,r[9]=h*b+d*z+u*V+f*J,r[13]=h*U+d*H+u*F+f*tt,r[2]=m*E+S*I+g*C+p*et,r[6]=m*_+S*N+g*B+p*X,r[10]=m*b+S*z+g*V+p*J,r[14]=m*U+S*H+g*F+p*tt,r[3]=M*E+w*I+y*C+A*et,r[7]=M*_+w*N+y*B+A*X,r[11]=M*b+w*z+y*V+A*J,r[15]=M*U+w*H+y*F+A*tt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],S=t[7],g=t[11],p=t[15],M=c*f-l*u,w=a*f-l*d,y=a*u-c*d,A=o*f-l*h,E=o*u-c*h,_=o*d-a*h;return n*(S*M-g*w+p*y)-i*(m*M-g*A+p*E)+s*(m*w-S*A+p*_)-r*(m*y-S*E+g*_)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return n*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],S=t[13],g=t[14],p=t[15],M=n*a-i*o,w=n*c-s*o,y=n*l-r*o,A=i*c-s*a,E=i*l-r*a,_=s*l-r*c,b=h*S-d*m,U=h*g-u*m,I=h*p-f*m,N=d*g-u*S,z=d*p-f*S,H=u*p-f*g,C=M*H-w*z+y*N+A*I-E*U+_*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/C;return t[0]=(a*H-c*z+l*N)*B,t[1]=(s*z-i*H-r*N)*B,t[2]=(S*_-g*E+p*A)*B,t[3]=(u*E-d*_-f*A)*B,t[4]=(c*I-o*H-l*U)*B,t[5]=(n*H-s*I+r*U)*B,t[6]=(g*y-m*_-p*w)*B,t[7]=(h*_-u*y+f*w)*B,t[8]=(o*z-a*I+l*b)*B,t[9]=(i*I-n*z-r*b)*B,t[10]=(m*E-S*y+p*M)*B,t[11]=(d*y-h*E-f*M)*B,t[12]=(a*U-o*N-c*b)*B,t[13]=(n*N-i*U+s*b)*B,t[14]=(S*w-m*A-g*M)*B,t[15]=(h*A-d*w+u*M)*B,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,o=n._y,a=n._z,c=n._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,m=r*d,S=o*h,g=o*d,p=a*d,M=c*l,w=c*h,y=c*d,A=i.x,E=i.y,_=i.z;return s[0]=(1-(S+p))*A,s[1]=(f+y)*A,s[2]=(m-w)*A,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(u+p))*E,s[6]=(g+M)*E,s[7]=0,s[8]=(m+w)*_,s[9]=(g-M)*_,s[10]=(1-(u+S))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let o=Zr.set(s[0],s[1],s[2]).length(),a=Zr.set(s[4],s[5],s[6]).length(),c=Zr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mi.copy(this);let l=1/o,h=1/a,d=1/c;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=d,mi.elements[9]*=d,mi.elements[10]*=d,n.setFromRotationMatrix(mi),i.x=o,i.y=a,i.z=c,this}makePerspective(t,n,i,s,r,o,a=ii,c=!1){let l=this.elements,h=2*r/(n-t),d=2*r/(i-s),u=(n+t)/(n-t),f=(i+s)/(i-s),m,S;if(c)m=r/(o-r),S=o*r/(o-r);else if(a===ii)m=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===fo)m=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=ii,c=!1){let l=this.elements,h=2/(n-t),d=2/(i-s),u=-(n+t)/(n-t),f=-(i+s)/(i-s),m,S;if(c)m=1/(o-r),S=o/(o-r);else if(a===ii)m=-2/(o-r),S=-(o+r)/(o-r);else if(a===fo)m=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}};vh.prototype.isMatrix4=!0;var we=vh,Zr=new D,mi=new we,gy=new D(0,0,0),_y=new D(1,1,1),Ps=new D,al=new D,kn=new D,jm=new we,Qm=new Bi,us=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return jm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jm,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Qm.setFromEuler(this),this.setFromQuaternion(Qm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};us.DEFAULT_ORDER="XYZ";var La=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xy=0,t0=new D,Jr=new Bi,is=new we,cl=new D,ma=new D,vy=new D,yy=new Bi,e0=new D(1,0,0),n0=new D(0,1,0),i0=new D(0,0,1),s0={type:"added"},Sy={type:"removed"},$r={type:"childadded",child:null},Ed={type:"childremoved",child:null},hn=class e extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xy++}),this.uuid=Ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new D,n=new us,i=new Bi,s=new D(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new Jt}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new La,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Jr.setFromAxisAngle(t,n),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(t,n){return Jr.setFromAxisAngle(t,n),this.quaternion.premultiply(Jr),this}rotateX(t){return this.rotateOnAxis(e0,t)}rotateY(t){return this.rotateOnAxis(n0,t)}rotateZ(t){return this.rotateOnAxis(i0,t)}translateOnAxis(t,n){return t0.copy(t).applyQuaternion(this.quaternion),this.position.add(t0.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(e0,t)}translateY(t){return this.translateOnAxis(n0,t)}translateZ(t){return this.translateOnAxis(i0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?cl.copy(t):cl.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(ma,cl,this.up):is.lookAt(cl,ma,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Jr.setFromRotationMatrix(is),this.quaternion.premultiply(Jr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(s0),$r.child=t,this.dispatchEvent($r),$r.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(Sy),Ed.child=t,this.dispatchEvent(Ed),Ed.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(s0),$r.child=t,this.dispatchEvent($r),$r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,t,vy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,yy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(n){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new D(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},My={type:"move"},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let S of t.hand.values()){let g=n.getJointPose(S,i),p=this._getHandJoint(l,S);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(My)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new si;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},fg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},ll={h:0,s:0,l:0};function Ad(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ee=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=le.workingColorSpace){return this.r=t,this.g=n,this.b=i,le.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=le.workingColorSpace){if(t=dy(t,1),n=re(n,0,1),i=re(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=Ad(o,r,t+1/3),this.g=Ad(o,r,t),this.b=Ad(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,n=Gn){function i(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Gn){let i=fg[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=ho(t.r),this.g=ho(t.g),this.b=ho(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Gn){return le.workingToColorSpace(vn.copy(this),t),Math.round(re(vn.r*255,0,255))*65536+Math.round(re(vn.g*255,0,255))*256+Math.round(re(vn.b*255,0,255))}getHexString(t=Gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=le.workingColorSpace){le.workingToColorSpace(vn.copy(this),n);let i=vn.r,s=vn.g,r=vn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,n=le.workingColorSpace){return le.workingToColorSpace(vn.copy(this),n),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Gn){le.workingToColorSpace(vn.copy(this),t);let n=vn.r,i=vn.g,s=vn.b;return t!==Gn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Ls),this.setHSL(Ls.h+t,Ls.s+n,Ls.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Ls),t.getHSL(ll);let i=Sd(Ls.h,ll.h,n),s=Sd(Ls.s,ll.s,n),r=Sd(Ls.l,ll.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new ee;ee.NAMES=fg;var Da=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new us,this.environmentIntensity=1,this.environmentRotation=new us,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},gi=new D,ss=new D,Rd=new D,rs=new D,Kr=new D,jr=new D,r0=new D,Cd=new D,Id=new D,Pd=new D,Ld=new Ce,Dd=new Ce,Nd=new Ce,cs=class e{constructor(t=new D,n=new D,i=new D){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),gi.subVectors(t,n),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){gi.subVectors(s,n),ss.subVectors(i,n),Rd.subVectors(t,n);let o=gi.dot(gi),a=gi.dot(ss),c=gi.dot(Rd),l=ss.dot(ss),h=ss.dot(Rd),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,m=(o*h-a*c)*u;return r.set(1-f-m,m,f)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,n,i,s,r,o,a,c){return this.getBarycoord(t,n,i,s,rs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,rs.x),c.addScaledVector(o,rs.y),c.addScaledVector(a,rs.z),c)}static getInterpolatedAttribute(t,n,i,s,r,o){return Ld.setScalar(0),Dd.setScalar(0),Nd.setScalar(0),Ld.fromBufferAttribute(t,n),Dd.fromBufferAttribute(t,i),Nd.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ld,r.x),o.addScaledVector(Dd,r.y),o.addScaledVector(Nd,r.z),o}static isFrontFacing(t,n,i,s){return gi.subVectors(i,n),ss.subVectors(t,n),gi.cross(ss).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),gi.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,o,a;Kr.subVectors(s,i),jr.subVectors(r,i),Cd.subVectors(t,i);let c=Kr.dot(Cd),l=jr.dot(Cd);if(c<=0&&l<=0)return n.copy(i);Id.subVectors(t,s);let h=Kr.dot(Id),d=jr.dot(Id);if(h>=0&&d<=h)return n.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),n.copy(i).addScaledVector(Kr,o);Pd.subVectors(t,r);let f=Kr.dot(Pd),m=jr.dot(Pd);if(m>=0&&f<=m)return n.copy(r);let S=f*l-c*m;if(S<=0&&l>=0&&m<=0)return a=l/(l-m),n.copy(i).addScaledVector(jr,a);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return r0.subVectors(r,s),a=(d-h)/(d-h+(f-m)),n.copy(s).addScaledVector(r0,a);let p=1/(g+S+u);return o=S*p,a=u*p,n.copy(i).addScaledVector(Kr,o).addScaledVector(jr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fs=class{constructor(t=new D(1/0,1/0,1/0),n=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(_i.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(_i.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=_i.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hl.copy(i.boundingBox)),hl.applyMatrix4(t.matrixWorld),this.union(hl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ga),ul.subVectors(this.max,ga),Qr.subVectors(t.a,ga),to.subVectors(t.b,ga),eo.subVectors(t.c,ga),Ds.subVectors(to,Qr),Ns.subVectors(eo,to),ur.subVectors(Qr,eo);let n=[0,-Ds.z,Ds.y,0,-Ns.z,Ns.y,0,-ur.z,ur.y,Ds.z,0,-Ds.x,Ns.z,0,-Ns.x,ur.z,0,-ur.x,-Ds.y,Ds.x,0,-Ns.y,Ns.x,0,-ur.y,ur.x,0];return!Ud(n,Qr,to,eo,ul)||(n=[1,0,0,0,1,0,0,0,1],!Ud(n,Qr,to,eo,ul))?!1:(dl.crossVectors(Ds,Ns),n=[dl.x,dl.y,dl.z],Ud(n,Qr,to,eo,ul))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},os=[new D,new D,new D,new D,new D,new D,new D,new D],_i=new D,hl=new Fs,Qr=new D,to=new D,eo=new D,Ds=new D,Ns=new D,ur=new D,ga=new D,ul=new D,dl=new D,dr=new D;function Ud(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){dr.fromArray(e,r);let a=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),c=t.dot(dr),l=n.dot(dr),h=i.dot(dr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var qe=new D,fl=new ut,by=0,vi=class extends Oi{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:by++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Cf,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=t!==void 0?ou(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)fl.fromBufferAttribute(this,n),fl.applyMatrix3(t),this.setXY(n,fl.x,fl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)qe.fromBufferAttribute(this,n),qe.applyMatrix3(t),this.setXYZ(n,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)qe.fromBufferAttribute(this,n),qe.applyMatrix4(t),this.setXYZ(n,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)qe.fromBufferAttribute(this,n),qe.applyNormalMatrix(t),this.setXYZ(n,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)qe.fromBufferAttribute(this,n),qe.transformDirection(t),this.setXYZ(n,qe.x,qe.y,qe.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):ug(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):dg(t,this.array)}};var Na=class extends vi{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Ua=class extends vi{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Re=class extends vi{constructor(t,n,i){super(new Float32Array(t),n,i)}},wy=new Fs,_a=new D,Fd=new D,gr=class{constructor(t=new D,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):wy.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_a.subVectors(t,this.center);let n=_a.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(_a,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_a.copy(t.center).add(Fd)),this.expandByPoint(_a.copy(t.center).sub(Fd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ty=0,ni=new we,Od=new hn,no=new D,zn=new Fs,xa=new Fs,cn=new D,fn=class e extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ty++}),this.uuid=Ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hy(t)?Ua:Na)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,n,i){return ni.makeTranslation(t,n,i),this.applyMatrix4(ni),this}scale(t,n,i){return ni.makeScale(t,n,i),this.applyMatrix4(ni),this}lookAt(t){return Od.lookAt(t),Od.updateMatrix(),this.applyMatrix4(Od.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fs);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gr);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){let a=n[r];xa.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(zn.min,xa.min),zn.expandByPoint(cn),cn.addVectors(zn.max,xa.max),zn.expandByPoint(cn)):(zn.expandByPoint(xa.min),zn.expandByPoint(xa.max))}zn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(cn));if(n)for(let r=0,o=n.length;r<o;r++){let a=n[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)cn.fromBufferAttribute(a,l),c&&(no.fromBufferAttribute(t,l),cn.add(no)),s=Math.max(s,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new vi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let U=0;U<i.count;U++)a[U]=new D,c[U]=new D;let h=new D,d=new D,u=new D,f=new ut,m=new ut,S=new ut,g=new D,p=new D;function M(U,I,N){l[U]=l[I]=l[N]=1,h.fromBufferAttribute(i,U),d.fromBufferAttribute(i,I),u.fromBufferAttribute(i,N),f.fromBufferAttribute(r,U),m.fromBufferAttribute(r,I),S.fromBufferAttribute(r,N),d.sub(h),u.sub(h),m.sub(f),S.sub(f);let z=1/(m.x*S.y-S.x*m.y);isFinite(z)&&(g.copy(d).multiplyScalar(S.y).addScaledVector(u,-m.y).multiplyScalar(z),p.copy(u).multiplyScalar(m.x).addScaledVector(d,-S.x).multiplyScalar(z),a[U].add(g),a[I].add(g),a[N].add(g),c[U].add(p),c[I].add(p),c[N].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let U=0,I=w.length;U<I;++U){let N=w[U],z=N.start,H=N.count;for(let C=z,B=z+H;C<B;C+=3)M(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new D,A=new D,E=new D,_=new D;function b(U){E.fromBufferAttribute(s,U),_.copy(E);let I=a[U];y.copy(I),y.sub(E.multiplyScalar(E.dot(I))).normalize(),A.crossVectors(_,I);let z=A.dot(c[U])<0?-1:1;o.setXYZW(U,y.x,y.y,y.z,z)}for(let U=0,I=i.count;U<I;++U)l[U]&&b(U);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new vi(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),S=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(n,m),r.fromBufferAttribute(n,S),o.fromBufferAttribute(n,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,S),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=n.count;u<f;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),o.fromBufferAttribute(n,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)cn.fromBufferAttribute(t,n),cn.normalize(),t.setXYZ(n,cn.x,cn.y,cn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,m=0;for(let S=0,g=c.length;S<g;S++){a.isInterleavedBufferAttribute?f=c[S]*a.data.stride+a.offset:f=c[S]*h;for(let p=0;p<h;p++)u[m++]=l[f++]}return new vi(u,h,d)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);n.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,i);c.push(f)}n.morphAttributes[a]=c}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(n))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(n));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$l=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=Cf,this.updateRanges=[],this.version=0,this.uuid=Ws()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=n.array[i+s];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let n=o0(this.array);t.arrayBuffers[n]===void 0&&(t.arrayBuffers[n]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[n]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let n=o0(this.array);t.arrayBuffers[n]===void 0&&(t.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function o0(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Ws()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var Rn=new D,Fa=class e{constructor(t,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?ou(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)Rn.fromBufferAttribute(this,n),Rn.applyMatrix4(t),this.setXYZ(n,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Rn.fromBufferAttribute(this,n),Rn.applyNormalMatrix(t),this.setXYZ(n,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Rn.fromBufferAttribute(this,n),Rn.transformDirection(t),this.setXYZ(n,Rn.x,Rn.y,Rn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ia("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new vi(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ia("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):ug(t,this.data.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):dg(t,this.data.array)}},Bd=new D,Ey=new D,Ay=new Jt,xi=class{constructor(t=new D(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Bd.subVectors(i,n).cross(Ey.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(Bd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:n.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||Ay.getNormalMatrix(t),s=this.coplanarPoint(Bd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ry=0,ki=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=Ws(),this.name="",this.type="Material",this.blending=Ao,this.side=Vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cf,this.blendDst=lf,this.blendEquation=yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ul,this.stencilZFail=Ul,this.stencilZPass=Ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Xt(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Xt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(n){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new xi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ut().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_o=class extends ki{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},io,va=new D,so=new D,ro=new D,oo=new ut,ya=new ut,pg=new we,pl=new D,Sa=new D,ml=new D,a0=new ut,kd=new ut,c0=new ut,Oa=class extends hn{constructor(t=new _o){if(super(),this.isSprite=!0,this.type="Sprite",io===void 0){io=new fn;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new $l(n,5);io.setIndex([0,1,2,0,2,3]),io.setAttribute("position",new Fa(i,3,0,!1)),io.setAttribute("uv",new Fa(i,2,3,!1))}this.geometry=io,this.material=t,this.center=new ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,n){t.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),so.setFromMatrixScale(this.matrixWorld),pg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ro.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&so.multiplyScalar(-ro.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;gl(pl.set(-.5,-.5,0),ro,o,so,s,r),gl(Sa.set(.5,-.5,0),ro,o,so,s,r),gl(ml.set(.5,.5,0),ro,o,so,s,r),a0.set(0,0),kd.set(1,0),c0.set(1,1);let a=t.ray.intersectTriangle(pl,Sa,ml,!1,va);if(a===null&&(gl(Sa.set(-.5,.5,0),ro,o,so,s,r),kd.set(0,1),a=t.ray.intersectTriangle(pl,ml,Sa,!1,va),a===null))return;let c=t.ray.origin.distanceTo(va);c<t.near||c>t.far||n.push({distance:c,point:va.clone(),uv:cs.getInterpolation(va,pl,Sa,ml,a0,kd,c0,new ut),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let n=super.toJSON(t);return n.object.center=this.center.toArray(),n}};function gl(e,t,n,i,s,r){oo.subVectors(e,n).addScalar(.5).multiply(i),s!==void 0?(ya.x=r*oo.x-s*oo.y,ya.y=s*oo.x+r*oo.y):ya.copy(oo),e.copy(t),e.x+=ya.x,e.y+=ya.y,e.applyMatrix4(pg)}var as=new D,zd=new D,_l=new D,xl=new D,Ba=class{constructor(t=new D,n=new D(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=as.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,n),as.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){zd.copy(t).add(n).multiplyScalar(.5),_l.copy(n).sub(t).normalize(),xl.copy(this.origin).sub(zd);let r=t.distanceTo(n)*.5,o=-this.direction.dot(_l),a=xl.dot(this.direction),c=-xl.dot(_l),l=xl.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*c-a,u=o*a-c,m=r*h,d>=0)if(u>=-m)if(u<=m){let S=1/h;d*=S,u*=S,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(zd).addScaledVector(_l,u),f}intersectSphere(t,n){if(t.radius<0)return null;as.subVectors(t.center,this.origin);let i=as.dot(this.direction),s=as.dot(as)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,n):this.at(a,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,n,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,m=n.x-o.x,S=n.y-o.y,g=n.z-o.z,p=i.x-o.x,M=i.y-o.y,w=i.z-o.z,y=Math.abs(c),A=Math.abs(l),E=Math.abs(h),_,b,U,I,N,z,H,C,B,V,F,et;if(y>=A&&y>=E?(U=c,z=d,B=m,et=p,c>=0?(_=l,b=h,I=u,N=f,H=S,C=g,V=M,F=w):(_=h,b=l,I=f,N=u,H=g,C=S,V=w,F=M)):A>=E?(U=l,z=u,B=S,et=M,l>=0?(_=h,b=c,I=f,N=d,H=g,C=m,V=w,F=p):(_=c,b=h,I=d,N=f,H=m,C=g,V=p,F=w)):(U=h,z=f,B=g,et=w,h>=0?(_=c,b=l,I=d,N=u,H=m,C=S,V=p,F=M):(_=l,b=c,I=u,N=d,H=S,C=m,V=M,F=p)),U===0)return null;let X=_/U,J=b/U,tt=1/U,Mt=I-X*z,Ct=N-J*z,q=H-X*B,at=C-J*B,bt=V-X*et,Lt=F-J*et,ct=bt*at-Lt*q,Nt=Mt*Lt-Ct*bt,he=q*Ct-at*Mt;if(s){if(ct<0||Nt<0||he<0)return null}else if((ct<0||Nt<0||he<0)&&(ct>0||Nt>0||he>0))return null;let Tt=ct+Nt+he;if(Tt===0)return null;let Et=tt*(ct*z+Nt*B+he*et);return(Tt>0?Et<0:Et>0)?null:this.at(Et/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xo=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.combine=hf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},l0=new we,fr=new Ba,vl=new gr,h0=new D,yl=new D,Sl=new D,Ml=new D,Gd=new D,bl=new D,u0=new D,wl=new D,ri=class extends hn{constructor(t=new fn,n=new xo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){bl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Gd.fromBufferAttribute(d,t),o?bl.addScaledVector(Gd,h):bl.addScaledVector(Gd.sub(n),h))}n.add(bl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vl.copy(i.boundingSphere),vl.applyMatrix4(r),fr.copy(t.ray).recast(t.near),!(vl.containsPoint(fr.origin)===!1&&(fr.intersectSphere(vl,h0)===null||fr.origin.distanceToSquared(h0)>(t.far-t.near)**2))&&(l0.copy(r).invert(),fr.copy(t.ray).applyMatrix4(l0),!(i.boundingBox!==null&&fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,fr)))}_computeIntersections(t,n,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,S=u.length;m<S;m++){let g=u[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),w=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,A=w;y<A;y+=3){let E=a.getX(y),_=a.getX(y+1),b=a.getX(y+2);s=Tl(this,p,t,i,l,h,d,E,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let m=Math.max(0,f.start),S=Math.min(a.count,f.start+f.count);for(let g=m,p=S;g<p;g+=3){let M=a.getX(g),w=a.getX(g+1),y=a.getX(g+2);s=Tl(this,o,t,i,l,h,d,M,w,y),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,S=u.length;m<S;m++){let g=u[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),w=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,A=w;y<A;y+=3){let E=y,_=y+1,b=y+2;s=Tl(this,p,t,i,l,h,d,E,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let m=Math.max(0,f.start),S=Math.min(c.count,f.start+f.count);for(let g=m,p=S;g<p;g+=3){let M=g,w=g+1,y=g+2;s=Tl(this,o,t,i,l,h,d,M,w,y),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function Cy(e,t,n,i,s,r,o,a){let c;if(t.side===Pn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Vs,a),c===null)return null;wl.copy(a),wl.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(wl);return l<n.near||l>n.far?null:{distance:l,point:wl.clone(),object:e}}function Tl(e,t,n,i,s,r,o,a,c,l){e.getVertexPosition(a,yl),e.getVertexPosition(c,Sl),e.getVertexPosition(l,Ml);let h=Cy(e,t,n,i,yl,Sl,Ml,u0);if(h){let d=new D;cs.getBarycoord(u0,yl,Sl,Ml,d),s&&(h.uv=cs.getInterpolatedAttribute(s,a,c,l,d,new ut)),r&&(h.uv1=cs.getInterpolatedAttribute(r,a,c,l,d,new ut)),o&&(h.normal=cs.getInterpolatedAttribute(o,a,c,l,d,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new D,materialIndex:0};cs.getNormal(yl,Sl,Ml,u.normal),h.face=u,h.barycoord=d}return h}var Kl=class extends In{constructor(t=null,n=1,i=1,s,r,o,a,c,l=ln,h=ln,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pr=new gr,Iy=new ut(.5,.5),El=new D,Os=class{constructor(t=new xi,n=new xi,i=new xi,s=new xi,r=new xi,o=new xi){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=ii,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],S=r[9],g=r[10],p=r[11],M=r[12],w=r[13],y=r[14],A=r[15];if(s[0].setComponents(l-o,f-h,p-m,A-M).normalize(),s[1].setComponents(l+o,f+h,p+m,A+M).normalize(),s[2].setComponents(l+a,f+d,p+S,A+w).normalize(),s[3].setComponents(l-a,f-d,p-S,A-w).normalize(),i)s[4].setComponents(c,u,g,y).normalize(),s[5].setComponents(l-c,f-u,p-g,A-y).normalize();else if(s[4].setComponents(l-c,f-u,p-g,A-y).normalize(),n===ii)s[5].setComponents(l+c,f+u,p+g,A+y).normalize();else if(n===fo)s[5].setComponents(c,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(t){pr.center.set(0,0,0);let n=Iy.distanceTo(t.center);return pr.radius=.7071067811865476+n,pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(El.x=s.normal.x>0?t.max.x:t.min.x,El.y=s.normal.y>0?t.max.y:t.min.y,El.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(El)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},d0=new we,jl=class e{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let r=n[s];d0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Os),i[s].setFromProjectionMatrix(d0,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new Os),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}};var Ql=class extends ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},f0=new we,$d=new Ba,Al=new gr,Rl=new D,ka=class extends hn{constructor(t=new fn,n=new Ql){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(s),Al.radius+=r,t.ray.intersectsSphere(Al)===!1)return;f0.copy(s).invert(),$d.copy(t.ray).applyMatrix4(f0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){let u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=u,S=f;m<S;m++){let g=l.getX(m);Rl.fromBufferAttribute(d,g),p0(Rl,g,c,s,t,n,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,S=f;m<S;m++)Rl.fromBufferAttribute(d,m),p0(Rl,m,c,s,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function p0(e,t,n,i,s,r,o){let a=$d.distanceSqToPoint(e);if(a<n){let c=new D;$d.closestPointToPoint(e,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var za=class extends In{constructor(t=[],n=Sr,i,s,r,o,a,c,l,h){super(t,n,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ga=class extends In{constructor(t,n,i,s,r,o,a,c,l){super(t,n,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ds=class extends In{constructor(t,n,i=yi,s,r,o,a=ln,c=ln,l,h=hs,d=1){if(h!==hs&&h!==ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:n,depth:d};super(u,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},Va=class extends ds{constructor(t,n=yi,i=Sr,s,r,o=ln,a=ln,c,l=hs){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,n,i,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ha=class extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bs=class e extends fn{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,n,t,o,r,0),m("z","y","x",1,-1,i,n,-t,o,r,1),m("x","z","y",1,1,t,i,n,s,o,2),m("x","z","y",1,-1,t,i,-n,s,o,3),m("x","y","z",1,-1,t,n,i,s,r,4),m("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(d,2));function m(S,g,p,M,w,y,A,E,_,b,U){let I=y/_,N=A/b,z=y/2,H=A/2,C=E/2,B=_+1,V=b+1,F=0,et=0,X=new D;for(let J=0;J<V;J++){let tt=J*N-H;for(let Mt=0;Mt<B;Mt++){let Ct=Mt*I-z;X[S]=Ct*M,X[g]=tt*w,X[p]=C,l.push(X.x,X.y,X.z),X[S]=0,X[g]=0,X[p]=E>0?1:-1,h.push(X.x,X.y,X.z),d.push(Mt/_),d.push(1-J/b),F+=1}}for(let J=0;J<b;J++)for(let tt=0;tt<_;tt++){let Mt=u+tt+B*J,Ct=u+tt+B*(J+1),q=u+(tt+1)+B*(J+1),at=u+(tt+1)+B*J;c.push(Mt,Ct,at),c.push(Ct,q,at),et+=6}a.addGroup(f,et,U),f+=et,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),s=0,r=i.length,o;n?o=n:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,n){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=n||(o.isVector2?new ut:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new D,s=[],r=[],o=[],a=new D,c=new we;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(re(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(n===!0){let f=Math.acos(re(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},vo=class extends Hn{constructor(t=0,n=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,n=new ut){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},th=class extends vo{constructor(t,n,i,s,r,o){super(t,n,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Pf(){let e=0,t=0,n=0,i=0;function s(r,o,a,c){e=r,t=a,n=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return e+t*r+n*o+i*a}}}var m0=new D,g0=new D,Vd=new Pf,Hd=new Pf,Wd=new Pf,_r=class extends Hn{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new D){let i=n,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(g0.subVectors(s[0],s[1]).add(s[0]),l=g0);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(m0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=m0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),f),S=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);S<1e-4&&(S=1),m<1e-4&&(m=S),g<1e-4&&(g=S),Vd.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,S,g),Hd.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,S,g),Wd.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,S,g)}else this.curveType==="catmullrom"&&(Vd.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Hd.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Wd.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return i.set(Vd.calc(c),Hd.calc(c),Wd.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _0(e,t,n,i,s){let r=(i-t)*.5,o=(s-n)*.5,a=e*e,c=e*a;return(2*n-2*i+r+o)*c+(-3*n+3*i-2*r-o)*a+r*e+n}function Py(e,t){let n=1-e;return n*n*t}function Ly(e,t){return 2*(1-e)*e*t}function Dy(e,t){return e*e*t}function wa(e,t,n,i){return Py(e,t)+Ly(e,n)+Dy(e,i)}function Ny(e,t){let n=1-e;return n*n*n*t}function Uy(e,t){let n=1-e;return 3*n*n*e*t}function Fy(e,t){return 3*(1-e)*e*e*t}function Oy(e,t){return e*e*e*t}function Ta(e,t,n,i,s){return Ny(e,t)+Uy(e,n)+Fy(e,i)+Oy(e,s)}var Wa=class extends Hn{constructor(t=new ut,n=new ut,i=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new ut){let i=n,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ta(t,s.x,r.x,o.x,a.x),Ta(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eh=class extends Hn{constructor(t=new D,n=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new D){let i=n,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ta(t,s.x,r.x,o.x,a.x),Ta(t,s.y,r.y,o.y,a.y),Ta(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xa=class extends Hn{constructor(t=new ut,n=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new ut){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new ut){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nh=class extends Hn{constructor(t=new D,n=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new D){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new D){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends Hn{constructor(t=new ut,n=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new ut){let i=n,s=this.v0,r=this.v1,o=this.v2;return i.set(wa(t,s.x,r.x,o.x),wa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends Hn{constructor(t=new D,n=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new D){let i=n,s=this.v0,r=this.v1,o=this.v2;return i.set(wa(t,s.x,r.x,o.x),wa(t,s.y,r.y,o.y),wa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new ut){let i=n,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(_0(a,c.x,l.x,h.x,d.x),_0(a,c.y,l.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new ut().fromArray(s))}return this}},ih=Object.freeze({__proto__:null,ArcCurve:th,CatmullRomCurve3:_r,CubicBezierCurve:Wa,CubicBezierCurve3:eh,EllipseCurve:vo,LineCurve:Xa,LineCurve3:nh,QuadraticBezierCurve:qa,QuadraticBezierCurve3:Ya,SplineCurve:Za}),sh=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ih[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,n)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new ih[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ja=class extends sh{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new Xa(this.currentPoint.clone(),new ut(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let r=new qa(this.currentPoint.clone(),new ut(t,n),new ut(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,r,o){let a=new Wa(this.currentPoint.clone(),new ut(t,n),new ut(i,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new Za(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,n+c,i,s,r,o),this}absarc(t,n,i,s,r,o){return this.absellipse(t,n,i,i,s,r,o),this}ellipse(t,n,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,n+h,i,s,r,o,a,c),this}absellipse(t,n,i,s,r,o,a,c){let l=new vo(t,n,i,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},yo=class extends Ja{constructor(t){super(t),this.uuid=Ws(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new Ja().fromJSON(s))}return this}};function By(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=mg(e,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Hy(e,t,r,n)),e.length>80*n){a=e[0],c=e[1];let h=a,d=c;for(let u=n;u<s;u+=n){let f=e[u],m=e[u+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>d&&(d=m)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return $a(r,o,n,a,c,l,0),o}function mg(e,t,n,i,s){let r;if(s===t2(e,t,n,i)>0)for(let o=t;o<n;o+=i)r=x0(o/i|0,e[o],e[o+1],r);else for(let o=n-i;o>=t;o-=i)r=x0(o/i|0,e[o],e[o+1],r);return r&&So(r,r.next)&&(ja(r),r=r.next),r}function xr(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(So(n,n.next)||Ne(n.prev,n,n.next)===0)){if(ja(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function $a(e,t,n,i,s,r,o){if(!e)return;!o&&r&&Zy(e,i,s,r);let a=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(r?zy(e,i,s,r):ky(e)){t.push(c.i,e.i,l.i),ja(e),e=l.next,a=l.next;continue}if(e=l,e===a){o?o===1?(e=Gy(xr(e),t),$a(e,t,n,i,s,r,2)):o===2&&Vy(e,t,n,i,s,r):$a(xr(e),t,n,i,s,r,1);break}}}function ky(e){let t=e.prev,n=e,i=e.next;if(Ne(t,n,i)>=0)return!1;let s=t.x,r=n.x,o=i.x,a=t.y,c=n.y,l=i.y,h=Math.min(s,r,o),d=Math.min(a,c,l),u=Math.max(s,r,o),f=Math.max(a,c,l),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Ma(s,a,r,c,o,l,m.x,m.y)&&Ne(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function zy(e,t,n,i){let s=e.prev,r=e,o=e.next;if(Ne(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,c,l),m=Math.min(h,d,u),S=Math.max(a,c,l),g=Math.max(h,d,u),p=Kd(f,m,t,n,i),M=Kd(S,g,t,n,i),w=e.prevZ,y=e.nextZ;for(;w&&w.z>=p&&y&&y.z<=M;){if(w.x>=f&&w.x<=S&&w.y>=m&&w.y<=g&&w!==s&&w!==o&&Ma(a,h,c,d,l,u,w.x,w.y)&&Ne(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=f&&y.x<=S&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Ma(a,h,c,d,l,u,y.x,y.y)&&Ne(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=S&&w.y>=m&&w.y<=g&&w!==s&&w!==o&&Ma(a,h,c,d,l,u,w.x,w.y)&&Ne(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=S&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Ma(a,h,c,d,l,u,y.x,y.y)&&Ne(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Gy(e,t){let n=e;do{let i=n.prev,s=n.next.next;!So(i,s)&&_g(i,n,n.next,s)&&Ka(i,s)&&Ka(s,i)&&(t.push(i.i,n.i,s.i),ja(n),ja(n.next),n=e=s),n=n.next}while(n!==e);return xr(n)}function Vy(e,t,n,i,s,r){let o=e;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ky(o,a)){let c=xg(o,a);o=xr(o,o.next),c=xr(c,c.next),$a(o,t,n,i,s,r,0),$a(c,t,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==e)}function Hy(e,t,n,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:e.length,l=mg(e,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push($y(l))}s.sort(Wy);for(let r=0;r<s.length;r++)n=Xy(s[r],n);return n}function Wy(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function Xy(e,t){let n=qy(e,t);if(!n)return t;let i=xg(n,e);return xr(i,i.next),xr(n,n.next)}function qy(e,t){let n=t,i=e.x,s=e.y,r=-1/0,o;if(So(e,n))return n;do{if(So(e,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r&&(r=d,o=n.x<n.next.x?n:n.next,d===i))return o}n=n.next}while(n!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;n=o;do{if(i>=n.x&&n.x>=c&&i!==n.x&&gg(s<l?i:r,s,c,l,s<l?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);Ka(n,e)&&(d<h||d===h&&(n.x>o.x||n.x===o.x&&Yy(o,n)))&&(o=n,h=d)}n=n.next}while(n!==a);return o}function Yy(e,t){return Ne(e.prev,e,t.prev)<0&&Ne(t.next,e,e.next)<0}function Zy(e,t,n,i){let s=e;do s.z===0&&(s.z=Kd(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Jy(s)}function Jy(e){let t,n=1;do{let i=e,s;e=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<n&&(a++,o=o.nextZ,!!o);l++);let c=n;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:e=s,s.prevZ=r,r=s;i=o}r.nextZ=null,n*=2}while(t>1);return e}function Kd(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function $y(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function gg(e,t,n,i,s,r,o,a){return(s-o)*(t-a)>=(e-o)*(r-a)&&(e-o)*(i-a)>=(n-o)*(t-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function Ma(e,t,n,i,s,r,o,a){return!(e===o&&t===a)&&gg(e,t,n,i,s,r,o,a)}function Ky(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!jy(e,t)&&(Ka(e,t)&&Ka(t,e)&&Qy(e,t)&&(Ne(e.prev,e,t.prev)||Ne(e,t.prev,t))||So(e,t)&&Ne(e.prev,e,e.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function So(e,t){return e.x===t.x&&e.y===t.y}function _g(e,t,n,i){let s=Il(Ne(e,t,n)),r=Il(Ne(e,t,i)),o=Il(Ne(n,i,e)),a=Il(Ne(n,i,t));return!!(s!==r&&o!==a||s===0&&Cl(e,n,t)||r===0&&Cl(e,i,t)||o===0&&Cl(n,e,i)||a===0&&Cl(n,t,i))}function Cl(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Il(e){return e>0?1:e<0?-1:0}function jy(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&_g(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Ka(e,t){return Ne(e.prev,e,e.next)<0?Ne(e,t,e.next)>=0&&Ne(e,e.prev,t)>=0:Ne(e,t,e.prev)<0||Ne(e,e.next,t)<0}function Qy(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function xg(e,t){let n=jd(e.i,e.x,e.y),i=jd(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function x0(e,t,n,i){let s=jd(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ja(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function jd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function t2(e,t,n,i){let s=0;for(let r=t,o=n-i;r<n;r+=i)s+=(e[o]-e[r])*(e[r+1]+e[o+1]),o=r;return s}var Qd=class{static triangulate(t,n,i=2){return By(t,n,i)}},mr=class e{static area(t){let n=t.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],s=[],r=[];v0(t),y0(i,t);let o=t.length;n.forEach(v0);for(let c=0;c<n.length;c++)s.push(o),o+=n[c].length,y0(i,n[c]);let a=Qd.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function v0(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function y0(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Mo=class e extends fn{constructor(t=new yo([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Re(s,3)),this.setAttribute("uv",new Re(r,2)),this.computeVertexNormals();function o(a){let c=[],l=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,d=n.depth!==void 0?n.depth:1,u=n.bevelEnabled!==void 0?n.bevelEnabled:!0,f=n.bevelThickness!==void 0?n.bevelThickness:.2,m=n.bevelSize!==void 0?n.bevelSize:f-.1,S=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,p=n.extrudePath,M=n.UVGenerator!==void 0?n.UVGenerator:e2,w,y=!1,A,E,_,b;if(p){w=p.getSpacedPoints(h),y=!0,u=!1;let j=p.isCatmullRomCurve3?p.closed:!1;A=p.computeFrenetFrames(h,j),E=new D,_=new D,b=new D}u||(g=0,f=0,m=0,S=0);let U=a.extractPoints(l),I=U.shape,N=U.holes;if(!mr.isClockWise(I)){I=I.reverse();for(let j=0,rt=N.length;j<rt;j++){let nt=N[j];mr.isClockWise(nt)&&(N[j]=nt.reverse())}}function H(j){let nt=10000000000000001e-36,wt=j[0];for(let xt=1;xt<=j.length;xt++){let Kt=xt%j.length,Ut=j[Kt],se=Ut.x-wt.x,oe=Ut.y-wt.y,pe=se*se+oe*oe,L=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(wt.x),Math.abs(wt.y)),We=nt*L*L;if(pe<=We){j.splice(Kt,1),xt--;continue}wt=Ut}}H(I),N.forEach(H);let C=N.length,B=I;for(let j=0;j<C;j++){let rt=N[j];I=I.concat(rt)}function V(j,rt,nt){return rt||qt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(rt,nt)}let F=I.length;function et(j,rt,nt){let wt,xt,Kt,Ut=j.x-rt.x,se=j.y-rt.y,oe=nt.x-j.x,pe=nt.y-j.y,L=Ut*Ut+se*se,We=Ut*pe-se*oe;if(Math.abs(We)>Number.EPSILON){let ne=Math.sqrt(L),Me=Math.sqrt(oe*oe+pe*pe),mt=rt.x-se/ne,ke=rt.y+Ut/ne,Ht=nt.x-pe/Me,Zt=nt.y+oe/Me,T=((Ht-mt)*pe-(Zt-ke)*oe)/(Ut*pe-se*oe);wt=mt+Ut*T-j.x,xt=ke+se*T-j.y;let x=wt*wt+xt*xt;if(x<=2)return new ut(wt,xt);Kt=Math.sqrt(x/2)}else{let ne=!1;Ut>Number.EPSILON?oe>Number.EPSILON&&(ne=!0):Ut<-Number.EPSILON?oe<-Number.EPSILON&&(ne=!0):Math.sign(se)===Math.sign(pe)&&(ne=!0),ne?(wt=-se,xt=Ut,Kt=Math.sqrt(L)):(wt=Ut,xt=se,Kt=Math.sqrt(L/2))}return new ut(wt/Kt,xt/Kt)}let X=[];for(let j=0,rt=B.length,nt=rt-1,wt=j+1;j<rt;j++,nt++,wt++)nt===rt&&(nt=0),wt===rt&&(wt=0),X[j]=et(B[j],B[nt],B[wt]);let J=[],tt,Mt=X.concat();for(let j=0,rt=C;j<rt;j++){let nt=N[j];tt=[];for(let wt=0,xt=nt.length,Kt=xt-1,Ut=wt+1;wt<xt;wt++,Kt++,Ut++)Kt===xt&&(Kt=0),Ut===xt&&(Ut=0),tt[wt]=et(nt[wt],nt[Kt],nt[Ut]);J.push(tt),Mt=Mt.concat(tt)}let Ct;if(g===0)Ct=mr.triangulateShape(B,N);else{let j=[],rt=[];for(let nt=0;nt<g;nt++){let wt=nt/g,xt=f*Math.cos(wt*Math.PI/2),Kt=m*Math.sin(wt*Math.PI/2)+S;for(let Ut=0,se=B.length;Ut<se;Ut++){let oe=V(B[Ut],X[Ut],Kt);Nt(oe.x,oe.y,-xt),wt===0&&j.push(oe)}for(let Ut=0,se=C;Ut<se;Ut++){let oe=N[Ut];tt=J[Ut];let pe=[];for(let L=0,We=oe.length;L<We;L++){let ne=V(oe[L],tt[L],Kt);Nt(ne.x,ne.y,-xt),wt===0&&pe.push(ne)}wt===0&&rt.push(pe)}}Ct=mr.triangulateShape(j,rt)}let q=Ct.length,at=m+S;for(let j=0;j<F;j++){let rt=u?V(I[j],Mt[j],at):I[j];y?(_.copy(A.normals[0]).multiplyScalar(rt.x),E.copy(A.binormals[0]).multiplyScalar(rt.y),b.copy(w[0]).add(_).add(E),Nt(b.x,b.y,b.z)):Nt(rt.x,rt.y,0)}for(let j=1;j<=h;j++)for(let rt=0;rt<F;rt++){let nt=u?V(I[rt],Mt[rt],at):I[rt];y?(_.copy(A.normals[j]).multiplyScalar(nt.x),E.copy(A.binormals[j]).multiplyScalar(nt.y),b.copy(w[j]).add(_).add(E),Nt(b.x,b.y,b.z)):Nt(nt.x,nt.y,d/h*j)}for(let j=g-1;j>=0;j--){let rt=j/g,nt=f*Math.cos(rt*Math.PI/2),wt=m*Math.sin(rt*Math.PI/2)+S;for(let xt=0,Kt=B.length;xt<Kt;xt++){let Ut=V(B[xt],X[xt],wt);Nt(Ut.x,Ut.y,d+nt)}for(let xt=0,Kt=N.length;xt<Kt;xt++){let Ut=N[xt];tt=J[xt];for(let se=0,oe=Ut.length;se<oe;se++){let pe=V(Ut[se],tt[se],wt);y?Nt(pe.x,pe.y+w[h-1].y,w[h-1].x+nt):Nt(pe.x,pe.y,d+nt)}}}bt(),Lt();function bt(){let j=s.length/3;if(u){let rt=0,nt=F*rt;for(let wt=0;wt<q;wt++){let xt=Ct[wt];he(xt[2]+nt,xt[1]+nt,xt[0]+nt)}rt=h+g*2,nt=F*rt;for(let wt=0;wt<q;wt++){let xt=Ct[wt];he(xt[0]+nt,xt[1]+nt,xt[2]+nt)}}else{for(let rt=0;rt<q;rt++){let nt=Ct[rt];he(nt[2],nt[1],nt[0])}for(let rt=0;rt<q;rt++){let nt=Ct[rt];he(nt[0]+F*h,nt[1]+F*h,nt[2]+F*h)}}i.addGroup(j,s.length/3-j,0)}function Lt(){let j=s.length/3,rt=0;ct(B,rt),rt+=B.length;for(let nt=0,wt=N.length;nt<wt;nt++){let xt=N[nt];ct(xt,rt),rt+=xt.length}i.addGroup(j,s.length/3-j,1)}function ct(j,rt){let nt=j.length;for(;--nt>=0;){let wt=nt,xt=nt-1;xt<0&&(xt=j.length-1);for(let Kt=0,Ut=h+g*2;Kt<Ut;Kt++){let se=F*Kt,oe=F*(Kt+1),pe=rt+wt+se,L=rt+xt+se,We=rt+xt+oe,ne=rt+wt+oe;Tt(pe,L,We,ne)}}}function Nt(j,rt,nt){c.push(j),c.push(rt),c.push(nt)}function he(j,rt,nt){Et(j),Et(rt),Et(nt);let wt=s.length/3,xt=M.generateTopUV(i,s,wt-3,wt-2,wt-1);Yt(xt[0]),Yt(xt[1]),Yt(xt[2])}function Tt(j,rt,nt,wt){Et(j),Et(rt),Et(wt),Et(rt),Et(nt),Et(wt);let xt=s.length/3,Kt=M.generateSideWallUV(i,s,xt-6,xt-3,xt-2,xt-1);Yt(Kt[0]),Yt(Kt[1]),Yt(Kt[3]),Yt(Kt[1]),Yt(Kt[2]),Yt(Kt[3])}function Et(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function Yt(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return n2(n,i,t)}static fromJSON(t,n){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=n[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ih[s.type]().fromJSON(s)),new e(i,t.options)}},e2={generateTopUV:function(e,t,n,i,s){let r=t[n*3],o=t[n*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new ut(r,o),new ut(a,c),new ut(l,h)]},generateSideWallUV:function(e,t,n,i,s,r){let o=t[n*3],a=t[n*3+1],c=t[n*3+2],l=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],S=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ut(o,1-c),new ut(l,1-d),new ut(u,1-m),new ut(S,1-p)]:[new ut(a,1-c),new ut(h,1-d),new ut(f,1-m),new ut(g,1-p)]}};function n2(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Qa=class e extends fn{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,o=n/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=n/c,f=[],m=[],S=[],g=[];for(let p=0;p<h;p++){let M=p*u-o;for(let w=0;w<l;w++){let y=w*d-r;m.push(y,-M,0),S.push(0,0,1),g.push(w/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let w=M+l*p,y=M+l*(p+1),A=M+1+l*(p+1),E=M+1+l*p;f.push(w,y,E),f.push(y,A,E)}this.setIndex(f),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(S,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var tc=class e extends fn{constructor(t=1,n=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new D,u=new D,f=[],m=[],S=[],g=[];for(let p=0;p<=i;p++){let M=[],w=p/i,y=o+w*a,A=t*Math.cos(y),E=Math.sqrt(t*t-A*A),_=0;p===0&&o===0?_=.5/n:p===i&&c===Math.PI&&(_=-.5/n);for(let b=0;b<=n;b++){let U=b/n,I=s+U*r;d.x=-E*Math.cos(I),d.y=A,d.z=E*Math.sin(I),m.push(d.x,d.y,d.z),u.copy(d).normalize(),S.push(u.x,u.y,u.z),g.push(U+_,1-w),M.push(l++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<n;M++){let w=h[p][M+1],y=h[p][M],A=h[p+1][M],E=h[p+1][M+1];(p!==0||o>0)&&f.push(w,y,E),(p!==i-1||c<Math.PI)&&f.push(y,A,E)}this.setIndex(f),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(S,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ec=class e extends fn{constructor(t=new Ya(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),n=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(n,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new ut,h=new D,d=[],u=[],f=[],m=[];S(),this.setIndex(m),this.setAttribute("position",new Re(d,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(f,2));function S(){for(let w=0;w<n;w++)g(w);g(r===!1?n:0),M(),p()}function g(w){h=t.getPointAt(w/n,h);let y=o.normals[w],A=o.binormals[w];for(let E=0;E<=s;E++){let _=E/s*Math.PI*2,b=Math.sin(_),U=-Math.cos(_);c.x=U*y.x+b*A.x,c.y=U*y.y+b*A.y,c.z=U*y.z+b*A.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let w=1;w<=n;w++)for(let y=1;y<=s;y++){let A=(s+1)*(w-1)+(y-1),E=(s+1)*w+(y-1),_=(s+1)*w+y,b=(s+1)*(w-1)+y;m.push(A,E,b),m.push(E,_,b)}}function M(){for(let w=0;w<=n;w++)for(let y=0;y<=s;y++)l.x=w/n,l.y=y/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new e(new ih[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function br(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(S0(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(S0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Sn(e){let t={};for(let n=0;n<e.length;n++){let i=br(e[n]);for(let s in i)t[s]=i[s]}return t}function S0(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function i2(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Lf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var vg={clone:br,merge:Sn},s2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=s2,this.fragmentShader=r2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=i2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new ee().setHex(s.value);break;case"v2":this.uniforms[i].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new we().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},rh=class extends oi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nc=class extends ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ru,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var oh=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=j0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ah=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ao(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Pl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ks=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=n[++i],t<s)break e}o=n.length;break n}if(!(t>=r)){let a=n[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=n[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<n[a]?o=a:i=a+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)n[o]=i[r+o];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ch=class extends ks{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yd,endingEnd:Yd}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zd:r=t,a=2*n-i;break;case Jd:r=s.length-2,a=n+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Zd:o=t,c=2*i-n;break;case Jd:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=n}let l=(i-n)*.5,h=this.valueSize;this._weightPrev=l/(n-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-n)/(s-n),S=m*m,g=S*m,p=-u*g+2*u*S-u*m,M=(1+u)*g+(-1.5-2*u)*S+(-.5+u)*m+1,w=(-1-f)*g+(1.5+f)*S+.5*m,y=f*g-f*S;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+M*o[l+A]+w*o[c+A]+y*o[d+A];return r}},lh=class extends ks{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-n)/(s-n),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},hh=class extends ks{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},uh=class extends ks{interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-n)/(s-n),S=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*S+o[c+g]*m;return r}let u=a*2,f=t-1;for(let m=0;m!==a;++m){let S=o[l+m],g=o[c+m],p=f*u+m*2,M=d[p],w=d[p+1],y=t*u+m*2,A=h[y],E=h[y+1],_=a2(i,n,M,A,s);r[m]=yg(_,S,w,E,g)}return r}};function yg(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function o2(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function a2(e,t,n,i,s){let r=(e-t)/(s-t);for(let o=0;o<8;o++){let a=yg(r,t,n,i,s)-e;if(Math.abs(a)<1e-10)break;let c=o2(r,t,n,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Wn=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ao(n,this.TimeBufferType),this.values=ao(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:ao(t.times,Array),values:ao(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Pl(t.settings)&&(i.settings={inTangents:ao(t.settings.inTangents,Array),outTangents:ao(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new hh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new uh(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case Ea:n=this.InterpolantFactoryMethodDiscrete;break;case Xl:n=this.InterpolantFactoryMethodLinear;break;case Nl:n=this.InterpolantFactoryMethodSmooth;break;case qd:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return Xl;case this.InterpolantFactoryMethodSmooth:return Nl;case this.InterpolantFactoryMethodBezier:return qd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;Pl(this.settings)&&(M0(this.settings.inTangents,t),M0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;Pl(this.settings)&&(b0(this.settings.inTangents,t),b0(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>n;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){qt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){qt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&uy(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){qt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Nl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let S=n[d+m];if(S!==n[u+m]||S!==n[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)n[u+f]=n[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)n[c+l]=n[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,Pl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function M0(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function b0(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Xl;var zs=class extends Wn{constructor(t,n,i){super(t,n,i)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Ea;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var dh=class extends Wn{constructor(t,n,i,s){super(t,n,i,s)}};dh.prototype.ValueTypeName="color";var fh=class extends Wn{constructor(t,n,i,s){super(t,n,i,s)}};fh.prototype.ValueTypeName="number";var ph=class extends ks{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-n)/(s-n),l=t*a;for(let h=l+a;l!==h;l+=4)Bi.slerpFlat(r,0,o,l-a,o,l,c);return r}},ic=class extends Wn{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new ph(this.times,this.values,this.getValueSize(),t)}};ic.prototype.ValueTypeName="quaternion";ic.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends Wn{constructor(t,n,i){super(t,n,i)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Ea;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var mh=class extends Wn{constructor(t,n,i,s){super(t,n,i,s)}};mh.prototype.ValueTypeName="vector";var gh=class{constructor(t,n,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sg=new gh,_h=class{constructor(t){this.manager=t!==void 0?t:Sg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_h.DEFAULT_MATERIAL_NAME="__DEFAULT";var bo=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},sc=class extends bo{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){let n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}},Xd=new we,w0=new D,T0=new D,rc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;w0.setFromMatrixPosition(t.matrixWorld),n.position.copy(w0),T0.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(T0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){Xd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Xd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===fo||t.reversedDepth?n.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),n.multiply(Xd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ll=new D,Dl=new Bi,Ui=new D,oc=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ll,Dl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Dl,Ui.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(Ll,Dl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Dl,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Us=new D,E0=new ut,A0=new ut,yn=class extends oc{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=ql*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yd*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ql*2*Math.atan(Math.tan(yd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-t/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Us.x,Us.y).multiplyScalar(-t/Us.z)}getViewSize(t,n){return this.getViewBounds(t,E0,A0),n.subVectors(A0,E0)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(yd*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,n-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var tf=class extends rc{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},ac=class extends bo{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new tf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},cc=class extends oc{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+n,c=s-n;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},ef=class extends rc{constructor(){super(new cc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wo=class extends bo{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new ef}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}};var co=-90,lo=1,To=class extends hn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(co,lo,t,n);s.layers=this.layers,this.add(s);let r=new yn(co,lo,t,n);r.layers=this.layers,this.add(r);let o=new yn(co,lo,t,n);o.layers=this.layers,this.add(o);let a=new yn(co,lo,t,n);a.layers=this.layers,this.add(a);let c=new yn(co,lo,t,n);c.layers=this.layers,this.add(c);let l=new yn(co,lo,t,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,c]=n;for(let l of n)this.remove(l);if(t===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of n)this.add(l),l.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),i.texture.mipmapsAutoUpdate=S,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},xh=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Df="\\[\\]\\.:\\/",c2=new RegExp("["+Df+"]","g"),Nf="[^"+Df+"]",l2="[^"+Df.replace("\\.","")+"]",h2=/((?:WC+[\/:])*)/.source.replace("WC",Nf),u2=/(WCOD+)?/.source.replace("WCOD",l2),d2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nf),f2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nf),p2=new RegExp("^"+h2+u2+d2+f2+"$"),m2=["material","materials","bones","map"],nf=class{constructor(t,n,i){let s=i||Ae.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Ae=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(c2,"")}static parseTrackName(t){let n=p2.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);m2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===n||a.uuid===n)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=n.objectIndex;switch(i){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=n.nodeName;qt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=nf;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dE=new Float32Array(1);var zf=class zf{constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let r=this.elements;return r[0]=t,r[2]=n,r[1]=i,r[3]=s,this}};zf.prototype.isMatrix2=!0;var sf=zf;function Uf(e,t,n,i){let s=g2(i);switch(n){case bf:return e*t;case Tf:return e*t/s.components*s.byteLength;case Eh:return e*t/s.components*s.byteLength;case Hs:return e*t*2/s.components*s.byteLength;case Ah:return e*t*2/s.components*s.byteLength;case wf:return e*t*3/s.components*s.byteLength;case bi:return e*t*4/s.components*s.byteLength;case Rh:return e*t*4/s.components*s.byteLength;case dc:case fc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pc:case mc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ih:case Lh:return Math.max(e,16)*Math.max(t,8)/4;case Ch:case Ph:return Math.max(e,8)*Math.max(t,8)/2;case Dh:case Nh:case Fh:case Oh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Uh:case gc:case Bh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case kh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case zh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Gh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Vh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Hh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Wh:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Xh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case qh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Yh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Zh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Jh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case $h:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Kh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case jh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Qh:case tu:case eu:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nu:case iu:return Math.ceil(e/4)*Math.ceil(t/4)*8;case _c:case su:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function g2(e){switch(e){case Un:case vf:return{byteLength:1,components:1};case Co:case yf:case Mi:return{byteLength:2,components:1};case wh:case Th:return{byteLength:2,components:4};case yi:case bh:case Si:return{byteLength:4,components:1};case Sf:case Mf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Hg(){let e=null,t=!1,n=null,i=null;function s(r,o){i=e.requestAnimationFrame(s),n(r,o)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function x2(e){let t=new WeakMap;function n(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=e.createBuffer();e.bindBuffer(c,u),e.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=e.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=e.SHORT;else if(l instanceof Uint32Array)f=e.UNSIGNED_INT;else if(l instanceof Int32Array)f=e.INT;else if(l instanceof Int8Array)f=e.BYTE;else if(l instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let h=c.array,d=c.updateRanges;if(e.bindBuffer(l,a),d.length===0)e.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],S=d[f];S.start<=m.start+m.count+1?m.count=Math.max(m.count,S.start+S.count-m.start):(++u,d[u]=S)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let S=d[f];e.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(e.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,n(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var v2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y2=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,S2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,E2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A2=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,R2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P2=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,L2=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,D2=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,N2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,U2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,k2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,z2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,G2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,V2=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,H2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,W2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z2="gl_FragColor = linearToOutputTexel( gl_FragColor );",J2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,K2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,j2=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Q2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,e3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r3=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,o3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c3=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l3=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,h3=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,u3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d3=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p3=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m3=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,g3=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_3=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,x3=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,v3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y3=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,S3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,R3=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L3=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N3=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,U3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,O3=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,B3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G3=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,V3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y3=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Z3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,eS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,nS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,iS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,sS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,oS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,aS=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,cS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uS=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,dS=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fS=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,pS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,_S=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vS=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SS=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,TS=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ES=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,AS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,RS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,CS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IS=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,PS=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,LS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,DS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,NS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,US=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,FS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,OS=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,BS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,kS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,zS=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,GS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,VS=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,HS=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,WS=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,XS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qS=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,YS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ZS=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,JS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$S=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,KS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,te={alphahash_fragment:v2,alphahash_pars_fragment:y2,alphamap_fragment:S2,alphamap_pars_fragment:M2,alphatest_fragment:b2,alphatest_pars_fragment:w2,aomap_fragment:T2,aomap_pars_fragment:E2,batching_pars_vertex:A2,batching_vertex:R2,begin_vertex:C2,beginnormal_vertex:I2,bsdfs:P2,iridescence_fragment:L2,bumpmap_pars_fragment:D2,clipping_planes_fragment:N2,clipping_planes_pars_fragment:U2,clipping_planes_pars_vertex:F2,clipping_planes_vertex:O2,color_fragment:B2,color_pars_fragment:k2,color_pars_vertex:z2,color_vertex:G2,common:V2,defaultnormal_vertex:H2,displacementmap_pars_vertex:W2,displacementmap_vertex:X2,emissivemap_fragment:q2,emissivemap_pars_fragment:Y2,colorspace_fragment:Z2,colorspace_pars_fragment:J2,envmap_fragment:$2,envmap_common_pars_fragment:K2,envmap_pars_fragment:j2,envmap_pars_vertex:Q2,envmap_physical_pars_fragment:h3,envmap_vertex:t3,fog_vertex:e3,fog_pars_vertex:n3,fog_fragment:i3,fog_pars_fragment:s3,gradientmap_pars_fragment:r3,lightmap_pars_fragment:o3,lights_lambert_fragment:a3,lights_lambert_pars_fragment:c3,lights_pars_begin:l3,lights_toon_fragment:u3,lights_toon_pars_fragment:d3,lights_phong_fragment:f3,lights_phong_pars_fragment:p3,lights_physical_fragment:m3,lights_physical_pars_fragment:g3,lights_fragment_begin:_3,lights_fragment_maps:x3,lights_fragment_end:v3,lightprobes_pars_fragment:y3,logdepthbuf_fragment:S3,logdepthbuf_pars_fragment:M3,logdepthbuf_pars_vertex:b3,logdepthbuf_vertex:w3,map_fragment:T3,map_pars_fragment:E3,map_particle_fragment:A3,map_particle_pars_fragment:R3,metalnessmap_fragment:C3,metalnessmap_pars_fragment:I3,morphinstance_vertex:P3,morphcolor_vertex:L3,morphnormal_vertex:D3,morphtarget_pars_vertex:N3,morphtarget_vertex:U3,normal_fragment_begin:F3,normal_fragment_maps:O3,normal_pars_fragment:B3,normal_pars_vertex:k3,normal_vertex:z3,normalmap_pars_fragment:G3,clearcoat_normal_fragment_begin:V3,clearcoat_normal_fragment_maps:H3,clearcoat_pars_fragment:W3,iridescence_pars_fragment:X3,opaque_fragment:q3,packing:Y3,premultiplied_alpha_fragment:Z3,project_vertex:J3,dithering_fragment:$3,dithering_pars_fragment:K3,roughnessmap_fragment:j3,roughnessmap_pars_fragment:Q3,shadowmap_pars_fragment:tS,shadowmap_pars_vertex:eS,shadowmap_vertex:nS,shadowmask_pars_fragment:iS,skinbase_vertex:sS,skinning_pars_vertex:rS,skinning_vertex:oS,skinnormal_vertex:aS,specularmap_fragment:cS,specularmap_pars_fragment:lS,tonemapping_fragment:hS,tonemapping_pars_fragment:uS,transmission_fragment:dS,transmission_pars_fragment:fS,uv_pars_fragment:pS,uv_pars_vertex:mS,uv_vertex:gS,worldpos_vertex:_S,background_vert:xS,background_frag:vS,backgroundCube_vert:yS,backgroundCube_frag:SS,cube_vert:MS,cube_frag:bS,depth_vert:wS,depth_frag:TS,distance_vert:ES,distance_frag:AS,equirect_vert:RS,equirect_frag:CS,linedashed_vert:IS,linedashed_frag:PS,meshbasic_vert:LS,meshbasic_frag:DS,meshlambert_vert:NS,meshlambert_frag:US,meshmatcap_vert:FS,meshmatcap_frag:OS,meshnormal_vert:BS,meshnormal_frag:kS,meshphong_vert:zS,meshphong_frag:GS,meshphysical_vert:VS,meshphysical_frag:HS,meshtoon_vert:WS,meshtoon_frag:XS,points_vert:qS,points_frag:YS,shadow_vert:ZS,shadow_frag:JS,sprite_vert:$S,sprite_frag:KS},yt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Vi={basic:{uniforms:Sn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Sn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Sn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Sn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Sn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new ee(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Sn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Sn([yt.points,yt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Sn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Sn([yt.common,yt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Sn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Sn([yt.sprite,yt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:Sn([yt.common,yt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:Sn([yt.lights,yt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Vi.physical={uniforms:Sn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var au={r:0,b:0,g:0},jS=new we,Wg=new Jt;Wg.set(-1,0,0,0,1,0,0,0,1);function QS(e,t,n,i,s,r){let o=new ee(0),a=s===!0?0:1,c,l,h=null,d=0,u=null;function f(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){let y=M.backgroundBlurriness>0;w=t.get(w,y)}return w}function m(M){let w=!1,y=f(M);y===null?g(o,a):y&&y.isColor&&(g(y,1),w=!0);let A=e.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(e.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(M,w){let y=f(w);y&&y.isCubeTexture?(l===void 0&&(l=new ri(new Bs(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:br(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(jS.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Wg),l.material.toneMapped=le.getTransfer(y.colorSpace)!==ve,(h!==y||d!==y.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=e.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ri(new Qa(2,2),new oi({name:"BackgroundMaterial",uniforms:br(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=le.getTransfer(y.colorSpace)!==ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=e.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,w){M.getRGB(au,Lf(e)),n.buffers.color.setClear(au.r,au.g,au.b,w,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,w=1){o.set(M),a=w,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,g(o,a)},render:m,addToRenderList:S,dispose:p}}function tM(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(N,z,H,C,B){let V=!1,F=d(N,C,H,z);r!==F&&(r=F,l(r.object)),V=f(N,C,H,B),V&&m(N,C,H,B),B!==null&&t.update(B,e.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(N,z,H,C),B!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return e.createVertexArray()}function l(N){return e.bindVertexArray(N)}function h(N){return e.deleteVertexArray(N)}function d(N,z,H,C){let B=C.wireframe===!0,V=i[z.id];V===void 0&&(V={},i[z.id]=V);let F=N.isInstancedMesh===!0?N.id:0,et=V[F];et===void 0&&(et={},V[F]=et);let X=et[H.id];X===void 0&&(X={},et[H.id]=X);let J=X[B];return J===void 0&&(J=u(c()),X[B]=J),J}function u(N){let z=[],H=[],C=[];for(let B=0;B<n;B++)z[B]=0,H[B]=0,C[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:H,attributeDivisors:C,object:N,attributes:{},index:null}}function f(N,z,H,C){let B=r.attributes,V=z.attributes,F=0,et=H.getAttributes();for(let X in et)if(et[X].location>=0){let tt=B[X],Mt=V[X];if(Mt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(Mt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(Mt=N.instanceColor)),tt===void 0||tt.attribute!==Mt||Mt&&tt.data!==Mt.data)return!0;F++}return r.attributesNum!==F||r.index!==C}function m(N,z,H,C){let B={},V=z.attributes,F=0,et=H.getAttributes();for(let X in et)if(et[X].location>=0){let tt=V[X];tt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(tt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(tt=N.instanceColor));let Mt={};Mt.attribute=tt,tt&&tt.data&&(Mt.data=tt.data),B[X]=Mt,F++}r.attributes=B,r.attributesNum=F,r.index=C}function S(){let N=r.newAttributes;for(let z=0,H=N.length;z<H;z++)N[z]=0}function g(N){p(N,0)}function p(N,z){let H=r.newAttributes,C=r.enabledAttributes,B=r.attributeDivisors;H[N]=1,C[N]===0&&(e.enableVertexAttribArray(N),C[N]=1),B[N]!==z&&(e.vertexAttribDivisor(N,z),B[N]=z)}function M(){let N=r.newAttributes,z=r.enabledAttributes;for(let H=0,C=z.length;H<C;H++)z[H]!==N[H]&&(e.disableVertexAttribArray(H),z[H]=0)}function w(N,z,H,C,B,V,F){F===!0?e.vertexAttribIPointer(N,z,H,B,V):e.vertexAttribPointer(N,z,H,C,B,V)}function y(N,z,H,C){S();let B=C.attributes,V=H.getAttributes(),F=z.defaultAttributeValues;for(let et in V){let X=V[et];if(X.location>=0){let J=B[et];if(J===void 0&&(et==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),et==="instanceColor"&&N.instanceColor&&(J=N.instanceColor)),J!==void 0){let tt=J.normalized,Mt=J.itemSize,Ct=t.get(J);if(Ct===void 0)continue;let q=Ct.buffer,at=Ct.type,bt=Ct.bytesPerElement,Lt=at===e.INT||at===e.UNSIGNED_INT||J.gpuType===bh;if(J.isInterleavedBufferAttribute){let ct=J.data,Nt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,he=J.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Tt=0;Tt<X.locationSize;Tt++)p(X.location+Tt,ct.meshPerAttribute);N.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Tt=0;Tt<X.locationSize;Tt++)g(X.location+Tt);e.bindBuffer(e.ARRAY_BUFFER,q);for(let Tt=0;Tt<X.locationSize;Tt++)w(X.location+Tt,Mt/X.locationSize,at,tt,Nt*bt,(he+Mt/X.locationSize*Tt)*bt,Lt)}else{if(J.isInstancedBufferAttribute){for(let ct=0;ct<X.locationSize;ct++)p(X.location+ct,J.meshPerAttribute);N.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ct=0;ct<X.locationSize;ct++)g(X.location+ct);e.bindBuffer(e.ARRAY_BUFFER,q);for(let ct=0;ct<X.locationSize;ct++)w(X.location+ct,Mt/X.locationSize,at,tt,Mt*bt,Mt/X.locationSize*ct*bt,Lt)}}else if(F!==void 0){let tt=F[et];if(tt!==void 0)switch(tt.length){case 2:e.vertexAttrib2fv(X.location,tt);break;case 3:e.vertexAttrib3fv(X.location,tt);break;case 4:e.vertexAttrib4fv(X.location,tt);break;default:e.vertexAttrib1fv(X.location,tt)}}}}M()}function A(){U();for(let N in i){let z=i[N];for(let H in z){let C=z[H];for(let B in C){let V=C[B];for(let F in V)h(V[F].object),delete V[F];delete C[B]}}delete i[N]}}function E(N){if(i[N.id]===void 0)return;let z=i[N.id];for(let H in z){let C=z[H];for(let B in C){let V=C[B];for(let F in V)h(V[F].object),delete V[F];delete C[B]}}delete i[N.id]}function _(N){for(let z in i){let H=i[z];for(let C in H){let B=H[C];if(B[N.id]===void 0)continue;let V=B[N.id];for(let F in V)h(V[F].object),delete V[F];delete B[N.id]}}}function b(N){for(let z in i){let H=i[z],C=N.isInstancedMesh===!0?N.id:0,B=H[C];if(B!==void 0){for(let V in B){let F=B[V];for(let et in F)h(F[et].object),delete F[et];delete B[V]}delete H[C],Object.keys(H).length===0&&delete i[z]}}}function U(){I(),o=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:g,disableUnusedAttributes:M}}function eM(e,t,n){let i;function s(c){i=c}function r(c,l){e.drawArrays(i,c,l),n.update(l,i,1)}function o(c,l,h){h!==0&&(e.drawArraysInstanced(i,c,l,h),n.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function nM(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==bi&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===Mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Un&&_!==Si&&!b&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp",h=c(l);h!==l&&(Xt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&d===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:y,maxSamples:A,samples:E}}function iM(e){let t=this,n=null,i=0,s=!1,r=!1,o=new xi,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,S=d.clipIntersection,g=d.clipShadows,p=e.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let M=r?0:i,w=M*4,y=p.clippingState||null;c.value=y,y=h(m,u,w,f);for(let A=0;A!==w;++A)y[A]=n[A];p.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,m){let S=d!==null?d.length:0,g=null;if(S!==0){if(g=c.value,m!==!0||g===null){let p=f+S*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,y=f;w!==S;++w,y+=4)o.copy(d[w]).applyMatrix4(M,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}var yc=class extends Vn{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new za(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Bs(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:vr});r.uniforms.tEquirect.value=n;let o=new ri(s,r),a=n.minFilter;return n.minFilter===fs&&(n.minFilter=Cn),new To(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}},Mg=256,sM=3,rM=20,Xg=256,qg=16,oM=3,aM=new D,cM=new ee,lu=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new To(1,10,null),this._boxMesh=new ri(new Bs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,r={}){let{size:o=256,position:a=aM}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,S=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(t.background=c.getClearColor(cM));let g=new To(i,s,h);return g.position.copy(a),g.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=m,t.background=S,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,n)),this._applyPMREM(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(Mg,hg(t))}_fromTexture(t,n){t.mapping===Sr||t.mapping===Ro?this._setSize(t.image.length===0?Mg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=bg(t,!1,!1),i=Math.log2(t)-sM;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=bg(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=n;let o=t.width>>n;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Sr||t.mapping===Ro?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wg()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lM(),this._integrationMaterial=hM());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/qg);for(let o=0;o<=i;o++){let a=e.lodToRoughness(o,i);if(o>i-oM)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(n)+.5*Math.log2(6/(Xg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=uM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function bg(e,t,n){return new yc(e,{minFilter:fs,generateMipmaps:t,type:Mi,colorSpace:Aa,depthBuffer:n})}function Sc(e,t,n){return new oi({name:e,uniforms:t,vertexShader:te.cube_vert,fragmentShader:n,side:Pn,blending:vr,depthTest:!1,depthWrite:!1})}function lM(){return Sc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function hM(){return Sc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function uM(){return Sc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function wg(){return Sc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Tg(){return Sc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function dM(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===yh||f===Sh)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let S=new yc(m.height);return S.fromEquirectangularTexture(e,u),t.set(u,S),u.addEventListener("dispose",l),a(S.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===yh||f===Sh,S=f===Sr||f===Ro;if(m||S){let g=n.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new lu(e)),g=m?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture;if(g!==void 0)return g.texture;{let M=u.image;return m&&M&&M.height>0||S&&M&&c(M)?(i===null&&(i=new lu(e)),g=m?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,f){return f===yh?u.mapping=Sr:f===Sh&&(u.mapping=Ro),u}function c(u){let f=0,m=6;for(let S=0;S<m;S++)u[S]!==void 0&&f++;return f===m}function l(u){let f=u.target;f.removeEventListener("dispose",l);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=n.get(f);m!==void 0&&(n.delete(f),m.dispose())}function d(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function fM(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&ba("WebGLRenderer: "+i+" extension not supported."),s}}}function pM(e,t,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let S=r.get(m);S&&(t.remove(S),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function l(m,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),n.memory.geometries++),S}function h(m){let S=m.attributes;for(let g in S)t.update(S[g],e.ARRAY_BUFFER)}function d(m){let S=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let M=S!==null?S.array.length:g.array.length/3-1,w=g.count>=65535?Ua:Na,y=new w(Math.ceil(M/3)*6,1),A=y.array;if(S!==null){let _=S.array;p=S.version;for(let b=0,U=0;b<M;b+=3){let I=_[b+0],N=_[b+1],z=_[b+2];A[U++]=I,A[U++]=N,A[U++]=N,A[U++]=z,A[U++]=z,A[U++]=I}}else{p=g.version;for(let _=0,b=0;_<M;_+=3){let U=_+0,I=_+1,N=_+2;A[b++]=U,A[b++]=I,A[b++]=I,A[b++]=N,A[b++]=N,A[b++]=U}}y.version=p;let E=r.get(m);E&&t.remove(E),r.set(m,y)}function u(m){let S=r.get(m);if(S){let g=m.index;g!==null&&S.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let S=s[m].deref();S!==void 0&&c(S)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function mM(e,t,n){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){e.drawElements(i,u,r,d*o),n.update(u,i,1)}function l(d,u,f){f!==0&&(e.drawElementsInstanced(i,u,r,d*o,f),n.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let S=0;for(let g=0;g<f;g++)S+=u[g];n.update(S,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function gM(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function _M(e,t,n){let i=new WeakMap,s=new Ce;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let U=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),S===!0&&(w=3);let y=a.attributes.position.count*w,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*A*4*d),_=new Pa(E,y,A,d);_.type=Si,_.needsUpdate=!0;let b=w*4;for(let I=0;I<d;I++){let N=g[I],z=p[I],H=M[I],C=y*A*4*I;for(let B=0;B<N.count;B++){let V=B*b;f===!0&&(s.fromBufferAttribute(N,B),E[C+V+0]=s.x,E[C+V+1]=s.y,E[C+V+2]=s.z,E[C+V+3]=0),m===!0&&(s.fromBufferAttribute(z,B),E[C+V+4]=s.x,E[C+V+5]=s.y,E[C+V+6]=s.z,E[C+V+7]=0),S===!0&&(s.fromBufferAttribute(H,B),E[C+V+8]=s.x,E[C+V+9]=s.y,E[C+V+10]=s.z,E[C+V+11]=H.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new ut(y,A)},i.set(a,u),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let f=0;for(let S=0;S<l.length;S++)f+=l[S];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(e,"morphTargetBaseInfluence",m),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),c.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function xM(e,t,n,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:o,dispose:a}}var vM={[uf]:"LINEAR_TONE_MAPPING",[df]:"REINHARD_TONE_MAPPING",[ff]:"CINEON_TONE_MAPPING",[pf]:"ACES_FILMIC_TONE_MAPPING",[gf]:"AGX_TONE_MAPPING",[_f]:"NEUTRAL_TONE_MAPPING",[mf]:"CUSTOM_TONE_MAPPING"};function yM(e,t,n,i,s,r){let o=new Vn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new fn;h.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Re([0,2,0,0,2,0],2));let d=new rh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ri(h,d),f=new cc(-1,1,1,-1,0,1),m=null,S=null,g=!1,p,M=null,w=[],y=!1;this.setSize=function(A,E){o.setSize(A,E),a!==null&&a.setSize(A,E),c!==null&&c.setSize(A,E);for(let _=0;_<w.length;_++){let b=w[_];b.setSize&&b.setSize(A,E)}},this.setEffects=function(A){w=A,y=w.length>0&&w[0].isRenderPass===!0;let E=o.width,_=o.height;w.length>0&&a===null&&(a=new Vn(E,_,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),c=new Vn(E,_,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&w.some(U=>U.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new ds(E,_),r===!0&&(l.format=ps,l.type=Mr)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let U=0;U<w.length;U++){let I=w[U];I.setSize&&I.setSize(E,_),b&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(A,E){if(g||A.toneMapping===zi&&w.length===0)return!1;if(M=E,E!==null){let _=E.width,b=E.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return y===!1&&A.setRenderTarget(o),p=A.toneMapping,A.toneMapping=zi,!0},this.hasRenderPass=function(){return y},this.end=function(A,E){A.toneMapping=p,g=!0;let _=o,b=a;for(let U=0;U<w.length;U++){let I=w[U];I.enabled!==!1&&(I.render(A,b,_,E),I.needsSwap!==!1&&(_=b,b=b===a?c:a))}if(m!==A.outputColorSpace||S!==A.toneMapping){m=A.outputColorSpace,S=A.toneMapping,d.defines={},le.getTransfer(m)===ve&&(d.defines.SRGB_TRANSFER="");let U=vM[S];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(M),A.render(u,f),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Yg=new In,Zg=new ds(1,1),Jg=new Va(1),$g=new Pa,Kg=new Jl,jg=new za,Eg=[],Ag=[],Rg=new Float32Array(16),Cg=new Float32Array(9),Ig=new Float32Array(4);function Po(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Eg[s];if(r===void 0&&(r=new Float32Array(s),Eg[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function je(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Qe(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function uu(e,t){let n=Ag[t];n===void 0&&(n=new Int32Array(t),Ag[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function SM(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function MM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(je(n,t))return;e.uniform2fv(this.addr,t),Qe(n,t)}}function bM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(je(n,t))return;e.uniform3fv(this.addr,t),Qe(n,t)}}function wM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(je(n,t))return;e.uniform4fv(this.addr,t),Qe(n,t)}}function TM(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(je(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Qe(n,t)}else{if(je(n,i))return;Ig.set(i),e.uniformMatrix2fv(this.addr,!1,Ig),Qe(n,i)}}function EM(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(je(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Qe(n,t)}else{if(je(n,i))return;Cg.set(i),e.uniformMatrix3fv(this.addr,!1,Cg),Qe(n,i)}}function AM(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(je(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Qe(n,t)}else{if(je(n,i))return;Rg.set(i),e.uniformMatrix4fv(this.addr,!1,Rg),Qe(n,i)}}function RM(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function CM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(je(n,t))return;e.uniform2iv(this.addr,t),Qe(n,t)}}function IM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(je(n,t))return;e.uniform3iv(this.addr,t),Qe(n,t)}}function PM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(je(n,t))return;e.uniform4iv(this.addr,t),Qe(n,t)}}function LM(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function DM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(je(n,t))return;e.uniform2uiv(this.addr,t),Qe(n,t)}}function NM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(je(n,t))return;e.uniform3uiv(this.addr,t),Qe(n,t)}}function UM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(je(n,t))return;e.uniform4uiv(this.addr,t),Qe(n,t)}}function du(e){return e.version===0&&(e.compareFunction=Rf,e.needsUpdate=!0),e}function FM(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?r=du(Zg):r=Yg,n.setTexture2D(t||r,s)}function OM(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||Kg,s)}function BM(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=du(Jg):r=jg,n.setTextureCube(t||r,s)}function kM(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||$g,s)}function zM(e){switch(e){case 5126:return SM;case 35664:return MM;case 35665:return bM;case 35666:return wM;case 35674:return TM;case 35675:return EM;case 35676:return AM;case 5124:case 35670:return RM;case 35667:case 35671:return CM;case 35668:case 35672:return IM;case 35669:case 35673:return PM;case 5125:return LM;case 36294:return DM;case 36295:return NM;case 36296:return UM;case 35678:case 36198:case 36298:case 36306:case 35682:return FM;case 35679:case 36299:case 36307:return OM;case 35680:case 36300:case 36308:case 36293:return BM;case 36289:case 36303:case 36311:case 36292:return kM}}function GM(e,t){e.uniform1fv(this.addr,t)}function VM(e,t){let n=Po(t,this.size,2);e.uniform2fv(this.addr,n)}function HM(e,t){let n=Po(t,this.size,3);e.uniform3fv(this.addr,n)}function WM(e,t){let n=Po(t,this.size,4);e.uniform4fv(this.addr,n)}function XM(e,t){let n=Po(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function qM(e,t){let n=Po(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function YM(e,t){let n=Po(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ZM(e,t){e.uniform1iv(this.addr,t)}function JM(e,t){e.uniform2iv(this.addr,t)}function $M(e,t){e.uniform3iv(this.addr,t)}function KM(e,t){e.uniform4iv(this.addr,t)}function jM(e,t){e.uniform1uiv(this.addr,t)}function QM(e,t){e.uniform2uiv(this.addr,t)}function tb(e,t){e.uniform3uiv(this.addr,t)}function eb(e,t){e.uniform4uiv(this.addr,t)}function nb(e,t,n){let i=this.cache,s=t.length,r=uu(n,s);je(i,r)||(e.uniform1iv(this.addr,r),Qe(i,r));let o;this.type===e.SAMPLER_2D_SHADOW?o=du(Zg):o=Yg;for(let a=0;a!==s;++a)n.setTexture2D(t[a]||o,r[a])}function ib(e,t,n){let i=this.cache,s=t.length,r=uu(n,s);je(i,r)||(e.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||Kg,r[o])}function sb(e,t,n){let i=this.cache,s=t.length,r=uu(n,s);je(i,r)||(e.uniform1iv(this.addr,r),Qe(i,r));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=du(Jg):o=jg;for(let a=0;a!==s;++a)n.setTextureCube(t[a]||o,r[a])}function rb(e,t,n){let i=this.cache,s=t.length,r=uu(n,s);je(i,r)||(e.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||$g,r[o])}function ob(e){switch(e){case 5126:return GM;case 35664:return VM;case 35665:return HM;case 35666:return WM;case 35674:return XM;case 35675:return qM;case 35676:return YM;case 5124:case 35670:return ZM;case 35667:case 35671:return JM;case 35668:case 35672:return $M;case 35669:case 35673:return KM;case 5125:return jM;case 36294:return QM;case 36295:return tb;case 36296:return eb;case 35678:case 36198:case 36298:case 36306:case 35682:return nb;case 35679:case 36299:case 36307:return ib;case 35680:case 36300:case 36308:case 36293:return sb;case 36289:case 36303:case 36311:case 36292:return rb}}var Hf=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=zM(n.type)}},Wf=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=ob(n.type)}},Xf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,n[a.id],i)}}},Gf=/(\w+)(\])?(\[|\.)?/g;function Pg(e,t){e.seq.push(t),e.map[t.id]=t}function ab(e,t,n){let i=e.name,s=i.length;for(Gf.lastIndex=0;;){let r=Gf.exec(i),o=Gf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Pg(n,l===void 0?new Hf(a,e,t):new Wf(a,e,t));break}else{let d=n.map[a];d===void 0&&(d=new Xf(a),Pg(n,d)),n=d}}}var Io=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(n,o),c=t.getUniformLocation(n,a.name);ab(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){let a=n[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in n&&i.push(o)}return i}};function Lg(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var cb=37297,lb=0;function hb(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Dg=new Jt;function ub(e){le._getMatrix(Dg,le.workingColorSpace,e);let t=`mat3( ${Dg.elements.map(n=>n.toFixed(4))} )`;switch(le.getTransfer(e)){case Ra:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Ng(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+hb(e.getShaderSource(t),a)}else return r}function db(e,t){let n=ub(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fb={[uf]:"Linear",[df]:"Reinhard",[ff]:"Cineon",[pf]:"ACESFilmic",[gf]:"AgX",[_f]:"Neutral",[mf]:"Custom"};function pb(e,t){let n=fb[t];return n===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var cu=new D;function mb(){le.getLuminanceCoefficients(cu);let e=cu.x.toFixed(4),t=cu.y.toFixed(4),n=cu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gb(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vc).join(`
`)}function _b(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function xb(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function vc(e){return e!==""}function Ug(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vb=/^[ \t]*#include +<([\w\d./]+)>/gm;function qf(e){return e.replace(vb,yb)}function yb(e,t){let n=te[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qf(n)}var Sb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Og(e){return e.replace(Sb,Mb)}function Mb(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bg(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var bb={[lc]:"SHADOWMAP_TYPE_PCF",[Eo]:"SHADOWMAP_TYPE_VSM"};function wb(e){return bb[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tb={[Ro]:"ENVMAP_MODE_REFRACTION"};function Eb(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Tb[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ab={[hf]:"ENVMAP_BLENDING_MULTIPLY",[J0]:"ENVMAP_BLENDING_MIX",[$0]:"ENVMAP_BLENDING_ADD"};function Rb(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Ab[e.combine]||"ENVMAP_BLENDING_NONE"}function Cb(e,t,n,i){let s=e.getContext(),r=n.defines,o=n.vertexShader,a=n.fragmentShader,c=wb(n),l=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Eb(n),d=Rb(n),u=gb(n),f=_b(r),m=s.createProgram(),S,g,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(vc).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(vc).join(`
`),g.length>0&&(g+=`
`)):(S=[Bg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vc).join(`
`),g=[Bg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==zi?"#define TONE_MAPPING":"",n.toneMapping!==zi?te.tonemapping_pars_fragment:"",n.toneMapping!==zi?pb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,db("linearToOutputTexel",n.outputColorSpace),mb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(vc).join(`
`)),o=qf(o),o=Ug(o,n),o=Fg(o,n),a=qf(a),a=Ug(a,n),a=Fg(a,n),o=Og(o),a=Og(a),n.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",n.glslVersion===If?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===If?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=p+S+o,w=p+g+a,y=Lg(s,s.VERTEX_SHADER,M),A=Lg(s,s.FRAGMENT_SHADER,w);s.attachShader(m,y),s.attachShader(m,A),n.index0AttributeName!==void 0?s.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(I){if(e.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",z=s.getShaderInfoLog(y)||"",H=s.getShaderInfoLog(A)||"",C=N.trim(),B=z.trim(),V=H.trim(),F=!0,et=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,m,y,A);else{let X=Ng(s,y,"vertex"),J=Ng(s,A,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+C+`
`+X+`
`+J)}else C!==""?Xt("WebGLProgram: Program Info Log:",C):(B===""||V==="")&&(et=!1);et&&(I.diagnostics={runnable:F,programLog:C,vertexShader:{log:B,prefix:S},fragmentShader:{log:V,prefix:g}})}s.deleteShader(y),s.deleteShader(A),_=new Io(s,m),b=xb(s,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let U=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(m,cb)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=lb++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=A,this}var Ib=0,Yf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Zf(t),n.set(t,i)),i}},Zf=class{constructor(t){this.id=Ib++,this.code=t,this.usedTimes=0}};function Pb(e){return e===Hs||e===gc||e===_c}function Lb(e,t,n,i,s,r){let o=new La,a=new Yf,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,b,U,I,N,z){let H=I.fog,C=N.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=t.get(_.envMap||B,V),et=u[_.type],X=i.precision;_.precision!==null&&(X=i.getMaxPrecision(_.precision),X!==_.precision&&Xt("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let J=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,tt=J!==void 0?J.length:0,Mt=0;C.morphAttributes.position!==void 0&&(Mt=1),C.morphAttributes.normal!==void 0&&(Mt=2),C.morphAttributes.color!==void 0&&(Mt=3);let Ct,q,at,bt;if(et){let vt=Vi[et];Ct=vt.vertexShader,q=vt.fragmentShader}else{Ct=_.vertexShader,q=_.fragmentShader;let vt=a.getVertexShaderStage(_),ye=a.getFragmentShaderStage(_);a.update(_,vt,ye),at=vt.id,bt=ye.id}let Lt=e.getRenderTarget(),ct=e.state.buffers.depth.getReversed(),Nt=N.isInstancedMesh===!0,he=N.isBatchedMesh===!0,Tt=!!_.map,Et=!!_.matcap,Yt=!!F,j=Yt&&F.isPMREMTexture===!0,rt=!!_.aoMap,nt=!!_.lightMap,wt=!!_.bumpMap&&_.wireframe===!1,xt=!!_.normalMap,Kt=!!_.displacementMap,Ut=!!_.emissiveMap,se=!!_.metalnessMap,oe=!!_.roughnessMap,pe=_.anisotropy>0,L=_.clearcoat>0,We=_.diffuseRoughness>0,ne=_.dispersion>0,Me=_.retroreflectivity>0,mt=_.iridescence>0,ke=_.sheen>0,Ht=_.transmission>0,Zt=pe&&!!_.anisotropyMap,T=L&&!!_.clearcoatMap,x=L&&!!_.clearcoatNormalMap,k=L&&!!_.clearcoatRoughnessMap,it=We&&!!_.diffuseRoughnessMap,Q=mt&&!!_.iridescenceMap,lt=mt&&!!_.iridescenceThicknessMap,gt=ke&&!!_.sheenColorMap,Z=ke&&!!_.sheenRoughnessMap,$=!!_.specularMap,dt=!!_.specularColorMap,R=!!_.specularIntensityMap,K=Ht&&!!_.transmissionMap,Y=Ht&&!!_.thicknessMap,ft=!!_.gradientMap,ot=!!_.alphaMap,ht=_.alphaTest>0,Bt=!!_.alphaHash,Qt=!!_.extensions,st=zi;_.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(st=e.toneMapping);let Vt=j?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,jt={shaderID:et,shaderType:_.type,shaderName:_.name,vertexShader:Ct,fragmentShader:q,defines:_.defines,customVertexShaderID:at,customFragmentShaderID:bt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:he,batchingColor:he&&N._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&N.instanceColor!==null,instancingMorph:Nt&&N.morphTexture!==null,outputColorSpace:Lt===null?e.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Tt,matcap:Et,envMap:Yt,envMapMode:Yt&&F.mapping,envMapPMREM:j,envMapMaxLod:j?Vt.length-1:null,envMapSize:j?Vt[0].width:null,aoMap:rt,lightMap:nt,bumpMap:wt,normalMap:xt,displacementMap:Kt,emissiveMap:Ut,normalMapObjectSpace:xt&&_.normalMapType===Q0,normalMapTangentSpace:xt&&_.normalMapType===ru,packedNormalMap:xt&&_.normalMapType===ru&&Pb(_.normalMap.format),metalnessMap:se,roughnessMap:oe,anisotropy:pe,anisotropyMap:Zt,clearcoat:L,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:k,diffuseRoughness:We,diffuseRoughnessMap:it,dispersion:ne,retroreflection:Me,iridescence:mt,iridescenceMap:Q,iridescenceThicknessMap:lt,sheen:ke,sheenColorMap:gt,sheenRoughnessMap:Z,specularMap:$,specularColorMap:dt,specularIntensityMap:R,transmission:Ht,transmissionMap:K,thicknessMap:Y,gradientMap:ft,opaque:_.transparent===!1&&_.blending===Ao&&_.alphaToCoverage===!1,alphaMap:ot,alphaTest:ht,alphaHash:Bt,combine:_.combine,mapUv:Tt&&f(_.map.channel),aoMapUv:rt&&f(_.aoMap.channel),lightMapUv:nt&&f(_.lightMap.channel),bumpMapUv:wt&&f(_.bumpMap.channel),normalMapUv:xt&&f(_.normalMap.channel),displacementMapUv:Kt&&f(_.displacementMap.channel),emissiveMapUv:Ut&&f(_.emissiveMap.channel),metalnessMapUv:se&&f(_.metalnessMap.channel),roughnessMapUv:oe&&f(_.roughnessMap.channel),anisotropyMapUv:Zt&&f(_.anisotropyMap.channel),clearcoatMapUv:T&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(_.sheenRoughnessMap.channel),specularMapUv:$&&f(_.specularMap.channel),specularColorMapUv:dt&&f(_.specularColorMap.channel),specularIntensityMapUv:R&&f(_.specularIntensityMap.channel),transmissionMapUv:K&&f(_.transmissionMap.channel),thicknessMapUv:Y&&f(_.thicknessMap.channel),alphaMapUv:ot&&f(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(xt||pe),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!C.attributes.uv&&(Tt||ot),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&xt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ct,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:Mt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:z.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&U.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:Tt&&_.map.isVideoTexture===!0&&le.getTransfer(_.map.colorSpace)===ve,decodeVideoTextureEmissive:Ut&&_.emissiveMap.isVideoTexture===!0&&le.getTransfer(_.emissiveMap.colorSpace)===ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ai,flipSided:_.side===Pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Qt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&_.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return jt.vertexUv1s=c.has(1),jt.vertexUv2s=c.has(2),jt.vertexUv3s=c.has(3),c.clear(),jt}function S(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)b.push(U),b.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(g(b,_),p(b,_),b.push(e.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let b=u[_.type],U;if(b){let I=Vi[b];U=vg.clone(I.uniforms)}else U=_.uniforms;return U}function w(_,b){let U=h.get(b);return U!==void 0?++U.usedTimes:(U=new Cb(e,b,_,s),l.push(U),h.set(b,U)),U}function y(_){if(--_.usedTimes===0){let b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){a.remove(_)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:M,acquireProgram:w,releaseProgram:y,releaseShaderCache:A,programs:l,dispose:E}}function Db(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function s(o,a,c){e.get(o)[a]=c}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Nb(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function kg(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function zg(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,S,g,p){let M=e[t];return M===void 0?(M={id:u.id,object:u,geometry:f,material:m,materialVariant:o(u),groupOrder:S,renderOrder:u.renderOrder,z:g,group:p},e[t]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=m,M.materialVariant=o(u),M.groupOrder=S,M.renderOrder=u.renderOrder,M.z=g,M.group=p),t++,M}function c(u,f,m,S,g,p,M){M.reversedDepth===!0&&(g=-g);let w=a(u,f,m,S,g,p);m.transmission>0?i.push(w):m.transparent===!0?s.push(w):n.push(w)}function l(u,f,m,S,g,p){let M=a(u,f,m,S,g,p);m.transmission>0?i.unshift(M):m.transparent===!0?s.unshift(M):n.unshift(M)}function h(u,f){n.length>1&&n.sort(u||Nb),i.length>1&&i.sort(f||kg),s.length>1&&s.sort(f||kg)}function d(){for(let u=t,f=e.length;u<f;u++){let m=e[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function Ub(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;return r===void 0?(o=new zg,e.set(i,[o])):s>=r.length?(o=new zg,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Fb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new D,color:new ee};break;case"SpotLight":n={position:new D,direction:new D,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new D,color:new ee,distance:0,decay:0};break;case"HemisphereLight":n={direction:new D,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":n={color:new ee,position:new D,halfWidth:new D,halfHeight:new D};break}return e[t.id]=n,n}}}function Ob(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var Bb=0;function kb(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function zb(e){let t=new Fb,n=Ob(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let s=new D,r=new we,o=new we;function a(l){let h=0,d=0,u=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let f=0,m=0,S=0,g=0,p=0,M=0,w=0,y=0,A=0,E=0,_=0,b=0,U=0,I=0;l.sort(kb);for(let z=0,H=l.length;z<H;z++){let C=l[z],B=C.color,V=C.intensity,F=C.distance,et=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Hs?et=C.shadow.map.texture:et=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=B.r*V,d+=B.g*V,u+=B.b*V;else if(C.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(C.sh.coefficients[X],V);I++}else if(C.isSunLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,tt=n.get(C);tt.shadowIntensity=J.intensity,tt.shadowBias=J.bias,tt.shadowNormalBias=J.normalBias,tt.shadowRadius=J.radius,tt.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[m]=tt,i.sunShadowMap[m]=et;let Mt=J.getViewportCount();for(let Ct=0;Ct<Mt;Ct++)i.sunShadowMatrix[S+Ct]=J.getMatrix(Ct),i.sunShadowCascade[S+Ct]=J._cascadeData[Ct];S+=Mt,m++}i.sun[f]=X,f++}else if(C.isDirectionalLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,tt=n.get(C);tt.shadowIntensity=J.intensity,tt.shadowBias=J.bias,tt.shadowNormalBias=J.normalBias,tt.shadowRadius=J.radius,tt.shadowMapSize=J.mapSize,i.directionalShadow[g]=tt,i.directionalShadowMap[g]=et,i.directionalShadowMatrix[g]=C.shadow.matrix,A++}i.directional[g]=X,g++}else if(C.isSpotLight){let X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(B).multiplyScalar(V),X.distance=F,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,i.spot[M]=X;let J=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,J.updateMatrices(C),C.castShadow&&U++),i.spotLightMatrix[M]=J.matrix,C.castShadow){let tt=n.get(C);tt.shadowIntensity=J.intensity,tt.shadowBias=J.bias,tt.shadowNormalBias=J.normalBias,tt.shadowRadius=J.radius,tt.shadowMapSize=J.mapSize,i.spotShadow[M]=tt,i.spotShadowMap[M]=et,_++}M++}else if(C.isRectAreaLight){let X=t.get(C);X.color.copy(B).multiplyScalar(V),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),i.rectArea[w]=X,w++}else if(C.isPointLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let J=C.shadow,tt=n.get(C);tt.shadowIntensity=J.intensity,tt.shadowBias=J.bias,tt.shadowNormalBias=J.normalBias,tt.shadowRadius=J.radius,tt.shadowMapSize=J.mapSize,tt.shadowCameraNear=J.camera.near,tt.shadowCameraFar=J.camera.far,i.pointShadow[p]=tt,i.pointShadowMap[p]=et,i.pointShadowMatrix[p]=C.shadow.matrix,E++}i.point[p]=X,p++}else if(C.isHemisphereLight){let X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(V),X.groundColor.copy(C.groundColor).multiplyScalar(V),i.hemi[y]=X,y++}}w>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let N=i.hash;(N.sunLength!==f||N.directionalLength!==g||N.pointLength!==p||N.spotLength!==M||N.rectAreaLength!==w||N.hemiLength!==y||N.numSunShadows!==m||N.numDirectionalShadows!==A||N.numPointShadows!==E||N.numSpotShadows!==_||N.numSpotMaps!==b||N.numLightProbes!==I)&&(i.sun.length=f,i.directional.length=g,i.spot.length=M,i.rectArea.length=w,i.point.length=p,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-U,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=I,N.sunLength=f,N.directionalLength=g,N.pointLength=p,N.spotLength=M,N.rectAreaLength=w,N.hemiLength=y,N.numSunShadows=m,N.numDirectionalShadows=A,N.numPointShadows=E,N.numSpotShadows=_,N.numSpotMaps=b,N.numLightProbes=I,i.version=Bb++)}function c(l,h){let d=0,u=0,f=0,m=0,S=0,g=0,p=h.matrixWorldInverse;for(let M=0,w=l.length;M<w;M++){let y=l[M];if(y.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(p),d++}else if(y.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(y.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let A=i.rectArea[S];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),S++}else if(y.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:i}}function Gg(e){let t=new zb(e),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):n.push(d)}function a(d){i.push(d)}function c(){t.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Gb(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gg(e),t.set(s,[a])):r>=o.length?(a=new Gg(e),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:n,dispose:i}}var Vb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Wb=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Xb=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Vg=new we,xc=new D,Vf=new D;function qb(e,t,n){let i=new Os,s=new ut,r=new ut,o=new Ce,a=new oh,c=new ah,l={},h=n.maxTextureSize,d={[Vs]:Pn,[Pn]:Vs,[ai]:ai},u=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Vb,fragmentShader:Hb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new fn;m.setAttribute("position",new vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ri(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lc;let p=this.type;this.render=function(E,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===I0&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lc);let U=e.getRenderTarget(),I=e.getActiveCubeFace(),N=e.getActiveMipmapLevel(),z=e.state;z.setBlending(vr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let H=p!==this.type;H&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(B=>B.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,B=E.length;C<B;C++){let V=E[C],F=V.shadow;if(F===void 0){Xt("WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let et=F.getFrameExtents();s.multiply(et),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,F.mapSize.y=r.y));let X=e.state.buffers.depth.getReversed();if(F.camera._reversedDepth=X,F.map===null||H===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Eo){if(V.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Vn(s.x,s.y,{format:Hs,type:Mi,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),F.map.texture.name=V.name+".shadowMap",F.map.depthTexture=new ds(s.x,s.y,Si),F.map.depthTexture.name=V.name+".shadowMapDepth",F.map.depthTexture.format=hs,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=ln,F.map.depthTexture.magFilter=ln}else V.isPointLight?(F.map=new yc(s.x),F.map.depthTexture=new Va(s.x,yi)):(F.map=new Vn(s.x,s.y),F.map.depthTexture=new ds(s.x,s.y,yi)),F.map.depthTexture.name=V.name+".shadowMap",F.map.depthTexture.format=hs,this.type===lc?(F.map.depthTexture.compareFunction=X?Af:Ef,F.map.depthTexture.minFilter=Cn,F.map.depthTexture.magFilter=Cn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=ln,F.map.depthTexture.magFilter=ln);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let J=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();V.isPointLight!==!0&&F.updateMatrices(V,b);let tt=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let Mt=0;Mt<J;Mt++){let Ct=F.getCamera(Mt);if(V.isPointLight){let q=F.camera,at=F.matrix,bt=V.distance||q.far;bt!==q.far&&(q.far=bt,q.updateProjectionMatrix()),xc.setFromMatrixPosition(V.matrixWorld),q.position.copy(xc),Vf.copy(q.position),Vf.add(Wb[Mt]),q.up.copy(Xb[Mt]),q.lookAt(Vf),q.updateMatrixWorld(),at.makeTranslation(-xc.x,-xc.y,-xc.z),Vg.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Vg,q.coordinateSystem,q.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)e.setRenderTarget(F.map,Mt),e.clear();else{Mt===0&&(e.setRenderTarget(F.map),e.clear());let q=F.getViewport(Mt);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),z.viewport(o)}i=F.getFrustum(Mt),y(_,b,Ct,V,tt,this.type)}F.isPointLightShadow!==!0&&this.type===Eo&&M(F,b),F.needsUpdate=!1}p=this.type,g.needsUpdate=!1,e.setRenderTarget(U,I,N)};function M(E,_){let b=t.update(S);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Vn(s.x,s.y,{format:Hs,type:Mi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(_,null,b,u,S,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(_,null,b,f,S,null)}function w(E,_,b,U){let I=null,N=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)I=N;else if(I=b.isPointLight===!0?c:a,e.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=I.uuid,H=_.uuid,C=l[z];C===void 0&&(C={},l[z]=C);let B=C[H];B===void 0&&(B=I.clone(),C[H]=B,_.addEventListener("dispose",A)),I=B}if(I.visible=_.visible,I.wireframe=_.wireframe,U===Eo?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:d[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let z=e.properties.get(I);z.light=b}return I}function y(E,_,b,U,I,N){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===Eo)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let C=t.update(E),B=E.material;if(Array.isArray(B)){let V=C.groups;for(let F=0,et=V.length;F<et;F++){let X=V[F],J=B[X.materialIndex];if(J&&J.visible){let tt=w(E,J,U,N);E.onBeforeShadow(e,E,_,b,C,tt,X),e.renderBufferDirect(b,null,C,tt,E,X),E.onAfterShadow(e,E,_,b,C,tt,X)}}}else if(B.visible){let V=w(E,B,U,N);E.onBeforeShadow(e,E,_,b,C,V,null),e.renderBufferDirect(b,null,C,V,E,null),E.onAfterShadow(e,E,_,b,C,V,null)}}let H=E.children;for(let C=0,B=H.length;C<B;C++)y(H[C],_,b,U,I,N)}function A(E){E.target.removeEventListener("dispose",A);for(let b in l){let U=l[b],I=E.target.uuid;I in U&&(U[I].dispose(),delete U[I])}}}function Yb(e,t){function n(){let R=!1,K=new Ce,Y=null,ft=new Ce(0,0,0,0);return{setMask:function(ot){Y!==ot&&!R&&(e.colorMask(ot,ot,ot,ot),Y=ot)},setLocked:function(ot){R=ot},setClear:function(ot,ht,Bt,Qt,st){st===!0&&(ot*=Qt,ht*=Qt,Bt*=Qt),K.set(ot,ht,Bt,Qt),ft.equals(K)===!1&&(e.clearColor(ot,ht,Bt,Qt),ft.copy(K))},reset:function(){R=!1,Y=null,ft.set(-1,0,0,0)}}}function i(){let R=!1,K=!1,Y=null,ft=null,ot=null;return{setReversed:function(ht){if(K!==ht){let Bt=t.get("EXT_clip_control");ht?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),K=ht;let Qt=ot;ot=null,this.setClear(Qt)}},getReversed:function(){return K},setTest:function(ht){ht?ct(e.DEPTH_TEST):Nt(e.DEPTH_TEST)},setMask:function(ht){Y!==ht&&!R&&(e.depthMask(ht),Y=ht)},setFunc:function(ht){if(K&&(ht=lg[ht]),ft!==ht){switch(ht){case Fl:e.depthFunc(e.NEVER);break;case Ol:e.depthFunc(e.ALWAYS);break;case Bl:e.depthFunc(e.LESS);break;case uo:e.depthFunc(e.LEQUAL);break;case kl:e.depthFunc(e.EQUAL);break;case zl:e.depthFunc(e.GEQUAL);break;case Gl:e.depthFunc(e.GREATER);break;case Vl:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ft=ht}},setLocked:function(ht){R=ht},setClear:function(ht){ot!==ht&&(ot=ht,K&&(ht=1-ht),e.clearDepth(ht))},reset:function(){R=!1,Y=null,ft=null,ot=null,K=!1}}}function s(){let R=!1,K=null,Y=null,ft=null,ot=null,ht=null,Bt=null,Qt=null,st=null;return{setTest:function(Vt){R||(Vt?ct(e.STENCIL_TEST):Nt(e.STENCIL_TEST))},setMask:function(Vt){K!==Vt&&!R&&(e.stencilMask(Vt),K=Vt)},setFunc:function(Vt,jt,vt){(Y!==Vt||ft!==jt||ot!==vt)&&(e.stencilFunc(Vt,jt,vt),Y=Vt,ft=jt,ot=vt)},setOp:function(Vt,jt,vt){(ht!==Vt||Bt!==jt||Qt!==vt)&&(e.stencilOp(Vt,jt,vt),ht=Vt,Bt=jt,Qt=vt)},setLocked:function(Vt){R=Vt},setClear:function(Vt){st!==Vt&&(e.clearStencil(Vt),st=Vt)},reset:function(){R=!1,K=null,Y=null,ft=null,ot=null,ht=null,Bt=null,Qt=null,st=null}}}let r=new n,o=new i,a=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],S=null,g=!1,p=null,M=null,w=null,y=null,A=null,E=null,_=null,b=new ee(0,0,0),U=0,I=!1,N=null,z=null,H=null,C=null,B=null,V=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,et=0,X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=et>=1):X.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=et>=2);let J=null,tt={},Mt=e.getParameter(e.SCISSOR_BOX),Ct=e.getParameter(e.VIEWPORT),q=new Ce().fromArray(Mt),at=new Ce().fromArray(Ct);function bt(R,K,Y,ft){let ot=new Uint8Array(4),ht=e.createTexture();e.bindTexture(R,ht),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Bt=0;Bt<Y;Bt++)R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY?e.texImage3D(K,0,e.RGBA,1,1,ft,0,e.RGBA,e.UNSIGNED_BYTE,ot):e.texImage2D(K+Bt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ot);return ht}let Lt={};Lt[e.TEXTURE_2D]=bt(e.TEXTURE_2D,e.TEXTURE_2D,1),Lt[e.TEXTURE_CUBE_MAP]=bt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[e.TEXTURE_2D_ARRAY]=bt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Lt[e.TEXTURE_3D]=bt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(e.DEPTH_TEST),o.setFunc(uo),wt(!1),xt(rf),ct(e.CULL_FACE),rt(vr);function ct(R){h[R]!==!0&&(e.enable(R),h[R]=!0)}function Nt(R){h[R]!==!1&&(e.disable(R),h[R]=!1)}function he(R,K){return u[R]!==K?(e.bindFramebuffer(R,K),u[R]=K,R===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=K),R===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=K),!0):!1}function Tt(R,K){let Y=m,ft=!1;if(R){Y=f.get(K),Y===void 0&&(Y=[],f.set(K,Y));let ot=R.textures;if(Y.length!==ot.length||Y[0]!==e.COLOR_ATTACHMENT0){for(let ht=0,Bt=ot.length;ht<Bt;ht++)Y[ht]=e.COLOR_ATTACHMENT0+ht;Y.length=ot.length,ft=!0}}else Y[0]!==e.BACK&&(Y[0]=e.BACK,ft=!0);ft&&e.drawBuffers(Y)}function Et(R){return S!==R?(e.useProgram(R),S=R,!0):!1}let Yt={[yr]:e.FUNC_ADD,[L0]:e.FUNC_SUBTRACT,[D0]:e.FUNC_REVERSE_SUBTRACT};Yt[N0]=e.MIN,Yt[U0]=e.MAX;let j={[F0]:e.ZERO,[O0]:e.ONE,[B0]:e.SRC_COLOR,[cf]:e.SRC_ALPHA,[W0]:e.SRC_ALPHA_SATURATE,[V0]:e.DST_COLOR,[z0]:e.DST_ALPHA,[k0]:e.ONE_MINUS_SRC_COLOR,[lf]:e.ONE_MINUS_SRC_ALPHA,[H0]:e.ONE_MINUS_DST_COLOR,[G0]:e.ONE_MINUS_DST_ALPHA,[X0]:e.CONSTANT_COLOR,[q0]:e.ONE_MINUS_CONSTANT_COLOR,[Y0]:e.CONSTANT_ALPHA,[Z0]:e.ONE_MINUS_CONSTANT_ALPHA};function rt(R,K,Y,ft,ot,ht,Bt,Qt,st,Vt){if(R===vr){g===!0&&(Nt(e.BLEND),g=!1);return}if(g===!1&&(ct(e.BLEND),g=!0),R!==P0){if(R!==p||Vt!==I){if((M!==yr||A!==yr)&&(e.blendEquation(e.FUNC_ADD),M=yr,A=yr),Vt)switch(R){case Ao:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case hc:e.blendFunc(e.ONE,e.ONE);break;case of:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case af:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:qt("WebGLState: Invalid blending: ",R);break}else switch(R){case Ao:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case hc:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case of:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case af:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",R);break}w=null,y=null,E=null,_=null,b.set(0,0,0),U=0,p=R,I=Vt}return}ot=ot||K,ht=ht||Y,Bt=Bt||ft,(K!==M||ot!==A)&&(e.blendEquationSeparate(Yt[K],Yt[ot]),M=K,A=ot),(Y!==w||ft!==y||ht!==E||Bt!==_)&&(e.blendFuncSeparate(j[Y],j[ft],j[ht],j[Bt]),w=Y,y=ft,E=ht,_=Bt),(Qt.equals(b)===!1||st!==U)&&(e.blendColor(Qt.r,Qt.g,Qt.b,st),b.copy(Qt),U=st),p=R,I=!1}function nt(R,K){R.side===ai?Nt(e.CULL_FACE):ct(e.CULL_FACE);let Y=R.side===Pn;K&&(Y=!Y),wt(Y),R.blending===Ao&&R.transparent===!1?rt(vr):rt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let ft=R.stencilWrite;a.setTest(ft),ft&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Ut(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ct(e.SAMPLE_ALPHA_TO_COVERAGE):Nt(e.SAMPLE_ALPHA_TO_COVERAGE)}function wt(R){N!==R&&(R?e.frontFace(e.CW):e.frontFace(e.CCW),N=R)}function xt(R){R!==R0?(ct(e.CULL_FACE),R!==z&&(R===rf?e.cullFace(e.BACK):R===C0?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Nt(e.CULL_FACE),z=R}function Kt(R){R!==H&&(F&&e.lineWidth(R),H=R)}function Ut(R,K,Y){R?(ct(e.POLYGON_OFFSET_FILL),(C!==K||B!==Y)&&(C=K,B=Y,o.getReversed()&&(K=-K,Y=-Y),e.polygonOffset(K,Y))):Nt(e.POLYGON_OFFSET_FILL)}function se(R){R?ct(e.SCISSOR_TEST):Nt(e.SCISSOR_TEST)}function oe(R){R===void 0&&(R=e.TEXTURE0+V-1),J!==R&&(e.activeTexture(R),J=R)}function pe(R,K,Y){Y===void 0&&(J===null?Y=e.TEXTURE0+V-1:Y=J);let ft=tt[Y];ft===void 0&&(ft={type:void 0,texture:void 0},tt[Y]=ft),(ft.type!==R||ft.texture!==K)&&(J!==Y&&(e.activeTexture(Y),J=Y),e.bindTexture(R,K||Lt[R]),ft.type=R,ft.texture=K)}function L(){let R=tt[J];R!==void 0&&R.type!==void 0&&(e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function We(){try{e.compressedTexImage2D(...arguments)}catch(R){qt("WebGLState:",R)}}function ne(){try{e.compressedTexImage3D(...arguments)}catch(R){qt("WebGLState:",R)}}function Me(){try{e.texSubImage2D(...arguments)}catch(R){qt("WebGLState:",R)}}function mt(){try{e.texSubImage3D(...arguments)}catch(R){qt("WebGLState:",R)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(R){qt("WebGLState:",R)}}function Ht(){try{e.compressedTexSubImage3D(...arguments)}catch(R){qt("WebGLState:",R)}}function Zt(){try{e.texStorage2D(...arguments)}catch(R){qt("WebGLState:",R)}}function T(){try{e.texStorage3D(...arguments)}catch(R){qt("WebGLState:",R)}}function x(){try{e.texImage2D(...arguments)}catch(R){qt("WebGLState:",R)}}function k(){try{e.texImage3D(...arguments)}catch(R){qt("WebGLState:",R)}}function it(R){return d[R]!==void 0?d[R]:e.getParameter(R)}function Q(R,K){d[R]!==K&&(e.pixelStorei(R,K),d[R]=K)}function lt(R){q.equals(R)===!1&&(e.scissor(R.x,R.y,R.z,R.w),q.copy(R))}function gt(R){at.equals(R)===!1&&(e.viewport(R.x,R.y,R.z,R.w),at.copy(R))}function Z(R,K){let Y=l.get(K);Y===void 0&&(Y=new WeakMap,l.set(K,Y));let ft=Y.get(R);ft===void 0&&(ft=e.getUniformBlockIndex(K,R.name),e.uniformBlockBinding(K,ft,ft),Y.set(R,ft))}function $(R,K,Y){let ot=l.get(K).get(R);c[ot]!==Y&&(e.bindBufferBase(e.UNIFORM_BUFFER,ot,Y),c[ot]=Y)}function dt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,tt={},u={},c={},f=new WeakMap,m=[],S=null,g=!1,p=null,M=null,w=null,y=null,A=null,E=null,_=null,b=new ee(0,0,0),U=0,I=!1,N=null,z=null,H=null,C=null,B=null,q.set(0,0,e.canvas.width,e.canvas.height),at.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:Nt,bindFramebuffer:he,drawBuffers:Tt,useProgram:Et,setBlending:rt,setMaterial:nt,setFlipSided:wt,setCullFace:xt,setLineWidth:Kt,setPolygonOffset:Ut,setScissorTest:se,activeTexture:oe,bindTexture:pe,unbindTexture:L,compressedTexImage2D:We,compressedTexImage3D:ne,texImage2D:x,texImage3D:k,pixelStorei:Q,getParameter:it,updateUBOMapping:Z,uniformBlockBinding:$,texStorage2D:Zt,texStorage3D:T,texSubImage2D:Me,texSubImage3D:mt,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ht,scissor:lt,viewport:gt,reset:dt}}function Zb(e,t,n,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,S=new FinalizationRegistry(T=>m.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,x){return g?new OffscreenCanvas(T,x):Ca("canvas")}function M(T,x,k){let it=1,Q=Zt(T);if((Q.width>k||Q.height>k)&&(it=k/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let lt=Math.floor(it*Q.width),gt=Math.floor(it*Q.height);u===void 0&&(u=p(lt,gt));let Z=x?p(lt,gt):u;return Z.width=lt,Z.height=gt,Z.getContext("2d").drawImage(T,0,0,lt,gt),Xt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+lt+"x"+gt+")."),Z}else return"data"in T&&Xt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function w(T){return T.generateMipmaps}function y(T){e.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?e.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(T,x,k,it,Q,lt=!1){if(T!==null){if(e[T]!==void 0)return e[T];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let gt;it&&(gt=t.get("EXT_texture_norm16"),gt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=x;if(x===e.RED&&(k===e.FLOAT&&(Z=e.R32F),k===e.HALF_FLOAT&&(Z=e.R16F),k===e.UNSIGNED_BYTE&&(Z=e.R8),k===e.UNSIGNED_SHORT&&gt&&(Z=gt.R16_EXT),k===e.SHORT&&gt&&(Z=gt.R16_SNORM_EXT)),x===e.RED_INTEGER&&(k===e.UNSIGNED_BYTE&&(Z=e.R8UI),k===e.UNSIGNED_SHORT&&(Z=e.R16UI),k===e.UNSIGNED_INT&&(Z=e.R32UI),k===e.BYTE&&(Z=e.R8I),k===e.SHORT&&(Z=e.R16I),k===e.INT&&(Z=e.R32I)),x===e.RG&&(k===e.FLOAT&&(Z=e.RG32F),k===e.HALF_FLOAT&&(Z=e.RG16F),k===e.UNSIGNED_BYTE&&(Z=e.RG8),k===e.UNSIGNED_SHORT&&gt&&(Z=gt.RG16_EXT),k===e.SHORT&&gt&&(Z=gt.RG16_SNORM_EXT)),x===e.RG_INTEGER&&(k===e.UNSIGNED_BYTE&&(Z=e.RG8UI),k===e.UNSIGNED_SHORT&&(Z=e.RG16UI),k===e.UNSIGNED_INT&&(Z=e.RG32UI),k===e.BYTE&&(Z=e.RG8I),k===e.SHORT&&(Z=e.RG16I),k===e.INT&&(Z=e.RG32I)),x===e.RGB_INTEGER&&(k===e.UNSIGNED_BYTE&&(Z=e.RGB8UI),k===e.UNSIGNED_SHORT&&(Z=e.RGB16UI),k===e.UNSIGNED_INT&&(Z=e.RGB32UI),k===e.BYTE&&(Z=e.RGB8I),k===e.SHORT&&(Z=e.RGB16I),k===e.INT&&(Z=e.RGB32I)),x===e.RGBA_INTEGER&&(k===e.UNSIGNED_BYTE&&(Z=e.RGBA8UI),k===e.UNSIGNED_SHORT&&(Z=e.RGBA16UI),k===e.UNSIGNED_INT&&(Z=e.RGBA32UI),k===e.BYTE&&(Z=e.RGBA8I),k===e.SHORT&&(Z=e.RGBA16I),k===e.INT&&(Z=e.RGBA32I)),x===e.RGB&&(k===e.UNSIGNED_SHORT&&gt&&(Z=gt.RGB16_EXT),k===e.SHORT&&gt&&(Z=gt.RGB16_SNORM_EXT),k===e.UNSIGNED_INT_5_9_9_9_REV&&(Z=e.RGB9_E5),k===e.UNSIGNED_INT_10F_11F_11F_REV&&(Z=e.R11F_G11F_B10F)),x===e.RGBA){let $=lt?Ra:le.getTransfer(Q);k===e.FLOAT&&(Z=e.RGBA32F),k===e.HALF_FLOAT&&(Z=e.RGBA16F),k===e.UNSIGNED_BYTE&&(Z=$===ve?e.SRGB8_ALPHA8:e.RGBA8),k===e.UNSIGNED_SHORT&&gt&&(Z=gt.RGBA16_EXT),k===e.SHORT&&gt&&(Z=gt.RGBA16_SNORM_EXT),k===e.UNSIGNED_SHORT_4_4_4_4&&(Z=e.RGBA4),k===e.UNSIGNED_SHORT_5_5_5_1&&(Z=e.RGB5_A1)}return(Z===e.R16F||Z===e.R32F||Z===e.RG16F||Z===e.RG32F||Z===e.RGBA16F||Z===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(T,x){let k;return T?x===null||x===yi||x===Mr?k=e.DEPTH24_STENCIL8:x===Si?k=e.DEPTH32F_STENCIL8:x===Co&&(k=e.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===yi||x===Mr?k=e.DEPTH_COMPONENT24:x===Si?k=e.DEPTH_COMPONENT32F:x===Co&&(k=e.DEPTH_COMPONENT16),k}function b(T,x){return w(T)===!0||T.isFramebufferTexture&&T.minFilter!==ln&&T.minFilter!==Cn?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function U(T){let x=new WeakRef(T);i.get(T).__ref=x,m.add(x),S.register(T,x,x)}function I(T){let x=i.get(T).__ref;x!==void 0&&(m.delete(x),S.unregister(x))}function N(T){H(T.target)}function z(T){C(T.target)}function H(T){T.removeEventListener("dispose",N),I(T),V(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function C(T){T.removeEventListener("dispose",z),I(T),et(T)}function B(){for(let T of m){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?C(x):H(x))}m.clear(),d.clear()}function V(T){let x=i.get(T);if(x.__webglInit===void 0)return;let k=T.source,it=f.get(k);if(it){let Q=it[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&F(T),Object.keys(it).length===0&&f.delete(k)}i.remove(T)}function F(T){let x=i.get(T);e.deleteTexture(x.__webglTexture);let k=T.source,it=f.get(k);delete it[x.__cacheKey],o.memory.textures--}function et(T){let x=i.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let k=T.depthTexture;if(k&&k.renderTarget===T&&H(k),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let lt=0;lt<x.__webglFramebuffer[Q].length;lt++)e.deleteFramebuffer(x.__webglFramebuffer[Q][lt]);else e.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)e.deleteFramebuffer(x.__webglFramebuffer[Q]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&e.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&e.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let it=T.textures;for(let Q=0,lt=it.length;Q<lt;Q++){let gt=i.get(it[Q]);gt.__webglTexture&&(e.deleteTexture(gt.__webglTexture),o.memory.textures--),i.remove(it[Q])}i.remove(T)}let X=0;function J(){X=0}function tt(){return X}function Mt(T){X=T}function Ct(){let T=X;return T>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,T}function q(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function at(T,x){let k=i.get(T);if(T.isVideoTexture&&ke(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){let it=T.image;if(it===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(k,T,x);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+x)}function bt(T,x){let k=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){nt(k,T,x);return}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+x)}function Lt(T,x){let k=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){nt(k,T,x);return}n.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+x)}function ct(T,x){let k=i.get(T);if(T.version>0&&k.__version!==T.version){wt(k,T,x);return}n.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+x)}let Nt={[Hl]:e.REPEAT,[Fi]:e.CLAMP_TO_EDGE,[Wl]:e.MIRRORED_REPEAT},he={[ln]:e.NEAREST,[K0]:e.NEAREST_MIPMAP_NEAREST,[uc]:e.NEAREST_MIPMAP_LINEAR,[Cn]:e.LINEAR,[Mh]:e.LINEAR_MIPMAP_NEAREST,[fs]:e.LINEAR_MIPMAP_LINEAR},Tt={[eg]:e.NEVER,[Rf]:e.ALWAYS,[ng]:e.LESS,[Ef]:e.LEQUAL,[ig]:e.EQUAL,[Af]:e.GEQUAL,[sg]:e.GREATER,[rg]:e.NOTEQUAL};function Et(T,x){if(x.type===Si&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Cn||x.magFilter===Mh||x.magFilter===uc||x.magFilter===fs||x.minFilter===Cn||x.minFilter===Mh||x.minFilter===uc||x.minFilter===fs)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(T,e.TEXTURE_WRAP_S,Nt[x.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,Nt[x.wrapT]),(T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)&&e.texParameteri(T,e.TEXTURE_WRAP_R,Nt[x.wrapR]),e.texParameteri(T,e.TEXTURE_MAG_FILTER,he[x.magFilter]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,he[x.minFilter]),x.compareFunction&&(e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,Tt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ln||x.minFilter!==uc&&x.minFilter!==fs||x.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Yt(T,x){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",N),U(x));let it=x.source,Q=f.get(it);Q===void 0&&(Q={},f.set(it,Q));let lt=q(x);if(lt!==T.__cacheKey){Q[lt]===void 0&&(Q[lt]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Q[lt].usedTimes++;let gt=Q[T.__cacheKey];gt!==void 0&&(Q[T.__cacheKey].usedTimes--,gt.usedTimes===0&&F(x)),T.__cacheKey=lt,T.__webglTexture=Q[lt].texture}return k}function j(T,x,k){return Math.floor(Math.floor(T/k)/x)}function rt(T,x,k,it){let lt=T.updateRanges;if(lt.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,k,it,x.data);else{lt.sort((R,K)=>R.start-K.start);let gt=0;for(let R=1;R<lt.length;R++){let K=lt[gt],Y=lt[R],ft=K.start+K.count,ot=j(Y.start,x.width,4),ht=j(K.start,x.width,4);Y.start<=ft+1&&ot===ht&&j(Y.start+Y.count-1,x.width,4)===ot?K.count=Math.max(K.count,Y.start+Y.count-K.start):(++gt,lt[gt]=Y)}lt.length=gt+1;let Z=n.getParameter(e.UNPACK_ROW_LENGTH),$=n.getParameter(e.UNPACK_SKIP_PIXELS),dt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let R=0,K=lt.length;R<K;R++){let Y=lt[R],ft=Math.floor(Y.start/4),ot=Math.ceil(Y.count/4),ht=ft%x.width,Bt=Math.floor(ft/x.width),Qt=ot,st=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ht),n.pixelStorei(e.UNPACK_SKIP_ROWS,Bt),n.texSubImage2D(e.TEXTURE_2D,0,ht,Bt,Qt,st,k,it,x.data)}T.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Z),n.pixelStorei(e.UNPACK_SKIP_PIXELS,$),n.pixelStorei(e.UNPACK_SKIP_ROWS,dt)}}function nt(T,x,k){let it=e.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(it=e.TEXTURE_2D_ARRAY),x.isData3DTexture&&(it=e.TEXTURE_3D);let Q=Yt(T,x),lt=x.source;n.bindTexture(it,T.__webglTexture,e.TEXTURE0+k);let gt=i.get(lt);if(lt.version!==gt.__version||Q===!0){if(n.activeTexture(e.TEXTURE0+k),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let st=le.getPrimaries(le.workingColorSpace),Vt=x.colorSpace===ms?null:le.getPrimaries(x.colorSpace),jt=x.colorSpace===ms||st===Vt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}n.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment);let $=M(x.image,!1,s.maxTextureSize);$=Ht(x,$);let dt=r.convert(x.format,x.colorSpace),R=r.convert(x.type),K=E(x.internalFormat,dt,R,x.normalized,x.colorSpace,x.isVideoTexture);Et(it,x);let Y,ft=x.mipmaps,ot=x.isVideoTexture!==!0,ht=gt.__version===void 0||Q===!0,Bt=lt.dataReady,Qt=b(x,$);if(x.isDepthTexture)K=_(x.format===ps,x.type),ht&&(ot?n.texStorage2D(e.TEXTURE_2D,1,K,$.width,$.height):n.texImage2D(e.TEXTURE_2D,0,K,$.width,$.height,0,dt,R,null));else if(x.isDataTexture)if(ft.length>0){ot&&ht&&n.texStorage2D(e.TEXTURE_2D,Qt,K,ft[0].width,ft[0].height);for(let st=0,Vt=ft.length;st<Vt;st++)Y=ft[st],ot?Bt&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,Y.width,Y.height,dt,R,Y.data):n.texImage2D(e.TEXTURE_2D,st,K,Y.width,Y.height,0,dt,R,Y.data);x.generateMipmaps=!1}else ot?(ht&&n.texStorage2D(e.TEXTURE_2D,Qt,K,$.width,$.height),Bt&&rt(x,$,dt,R)):n.texImage2D(e.TEXTURE_2D,0,K,$.width,$.height,0,dt,R,$.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ot&&ht&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Qt,K,ft[0].width,ft[0].height,$.depth);for(let st=0,Vt=ft.length;st<Vt;st++)if(Y=ft[st],x.format!==bi)if(dt!==null)if(ot){if(Bt)if(x.layerUpdates.size>0){let jt=Uf(Y.width,Y.height,x.format,x.type);for(let vt of x.layerUpdates){let ye=Y.data.subarray(vt*jt/Y.data.BYTES_PER_ELEMENT,(vt+1)*jt/Y.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,vt,Y.width,Y.height,1,dt,ye)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,$.depth,dt,Y.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,st,K,Y.width,Y.height,$.depth,0,Y.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Bt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,$.depth,dt,R,Y.data):n.texImage3D(e.TEXTURE_2D_ARRAY,st,K,Y.width,Y.height,$.depth,0,dt,R,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ot&&ht&&n.texStorage2D(e.TEXTURE_2D,Qt,K,ft[0].width,ft[0].height);for(let st=0,Vt=ft.length;st<Vt;st++)Y=ft[st],x.format!==bi?dt!==null?ot?Bt&&n.compressedTexSubImage2D(e.TEXTURE_2D,st,0,0,Y.width,Y.height,dt,Y.data):n.compressedTexImage2D(e.TEXTURE_2D,st,K,Y.width,Y.height,0,Y.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Bt&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,Y.width,Y.height,dt,R,Y.data):n.texImage2D(e.TEXTURE_2D,st,K,Y.width,Y.height,0,dt,R,Y.data)}else if(x.isDataArrayTexture)if(ot){if(ht&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Qt,K,$.width,$.height,$.depth),Bt)if(x.layerUpdates.size>0){let st=Uf($.width,$.height,x.format,x.type);for(let Vt of x.layerUpdates){let jt=$.data.subarray(Vt*st/$.data.BYTES_PER_ELEMENT,(Vt+1)*st/$.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Vt,$.width,$.height,1,dt,R,jt)}x.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,dt,R,$.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,K,$.width,$.height,$.depth,0,dt,R,$.data);else if(x.isData3DTexture)ot?(ht&&n.texStorage3D(e.TEXTURE_3D,Qt,K,$.width,$.height,$.depth),Bt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,dt,R,$.data)):n.texImage3D(e.TEXTURE_3D,0,K,$.width,$.height,$.depth,0,dt,R,$.data);else if(x.isFramebufferTexture){if(ht)if(ot)n.texStorage2D(e.TEXTURE_2D,Qt,K,$.width,$.height);else{let st=$.width,Vt=$.height;for(let jt=0;jt<Qt;jt++)n.texImage2D(e.TEXTURE_2D,jt,K,st,Vt,0,dt,R,null),st>>=1,Vt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in e){let st=e.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),$.parentNode!==st){st.appendChild($),d.add(x),st.onpaint=Vt=>{let jt=Vt.changedElements;for(let vt of d)jt.includes(vt.image)&&(vt.needsUpdate=!0)},st.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,$);else{let jt=e.RGBA,vt=e.RGBA,ye=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,jt,vt,ye,$)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ft.length>0){if(ot&&ht){let st=Zt(ft[0]);n.texStorage2D(e.TEXTURE_2D,Qt,K,st.width,st.height)}for(let st=0,Vt=ft.length;st<Vt;st++)Y=ft[st],ot?Bt&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,dt,R,Y):n.texImage2D(e.TEXTURE_2D,st,K,dt,R,Y);x.generateMipmaps=!1}else if(ot){if(ht){let st=Zt($);n.texStorage2D(e.TEXTURE_2D,Qt,K,st.width,st.height)}Bt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,dt,R,$)}else n.texImage2D(e.TEXTURE_2D,0,K,dt,R,$);w(x)&&x.mipmapsAutoUpdate===!0&&y(it),gt.__version=lt.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function wt(T,x,k){if(x.image.length!==6)return;let it=Yt(T,x),Q=x.source;n.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+k);let lt=i.get(Q);if(Q.version!==lt.__version||it===!0){n.activeTexture(e.TEXTURE0+k);let gt=le.getPrimaries(le.workingColorSpace),Z=x.colorSpace===ms?null:le.getPrimaries(x.colorSpace),$=x.colorSpace===ms||gt===Z?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let dt=x.isCompressedTexture||x.image[0].isCompressedTexture,R=x.image[0]&&x.image[0].isDataTexture,K=[];for(let vt=0;vt<6;vt++)!dt&&!R?K[vt]=M(x.image[vt],!0,s.maxCubemapSize):K[vt]=R?x.image[vt].image:x.image[vt],K[vt]=Ht(x,K[vt]);let Y=K[0],ft=r.convert(x.format,x.colorSpace),ot=r.convert(x.type),ht=E(x.internalFormat,ft,ot,x.normalized,x.colorSpace),Bt=x.isVideoTexture!==!0,Qt=lt.__version===void 0||it===!0,st=Q.dataReady,Vt=b(x,Y);Et(e.TEXTURE_CUBE_MAP,x);let jt;if(x.isDepthTexture){if(ht=_(x.format===ps,x.type),Qt)if(Bt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ht,Y.width,Y.height);else for(let vt=0;vt<6;vt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ht,Y.width,Y.height,0,ft,ot,null)}else if(dt){Bt&&Qt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Vt,ht,Y.width,Y.height);for(let vt=0;vt<6;vt++){jt=K[vt].mipmaps;for(let ye=0;ye<jt.length;ye++){let on=jt[ye];x.format!==bi?ft!==null?Bt?st&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ye,0,0,on.width,on.height,ft,on.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ye,ht,on.width,on.height,0,on.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?st&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ye,0,0,on.width,on.height,ft,ot,on.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ye,ht,on.width,on.height,0,ft,ot,on.data)}}}else{if(jt=x.mipmaps,Bt&&Qt){jt.length>0&&Vt++;let vt=Zt(K[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Vt,ht,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(R){Bt?st&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,K[vt].width,K[vt].height,ft,ot,K[vt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ht,K[vt].width,K[vt].height,0,ft,ot,K[vt].data);for(let ye=0;ye<jt.length;ye++){let Cs=jt[ye].image[vt].image;Bt?st&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ye+1,0,0,Cs.width,Cs.height,ft,ot,Cs.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ye+1,ht,Cs.width,Cs.height,0,ft,ot,Cs.data)}}else{Bt?st&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ft,ot,K[vt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ht,ft,ot,K[vt]);for(let ye=0;ye<jt.length;ye++){let on=jt[ye];Bt?st&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ye+1,0,0,ft,ot,on.image[vt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ye+1,ht,ft,ot,on.image[vt])}}}w(x)&&x.mipmapsAutoUpdate===!0&&y(e.TEXTURE_CUBE_MAP),lt.__version=Q.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function xt(T,x,k,it,Q,lt){let gt=r.convert(k.format,k.colorSpace),Z=r.convert(k.type),$=E(k.internalFormat,gt,Z,k.normalized,k.colorSpace),dt=i.get(x),R=i.get(k);if(R.__renderTarget=x,!dt.__hasExternalTextures){let K=Math.max(1,x.width>>lt),Y=Math.max(1,x.height>>lt);Q===e.TEXTURE_3D||Q===e.TEXTURE_2D_ARRAY?n.texImage3D(Q,lt,$,K,Y,x.depth,0,gt,Z,null):n.texImage2D(Q,lt,$,K,Y,0,gt,Z,null)}n.bindFramebuffer(e.FRAMEBUFFER,T),mt(x)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,it,Q,R.__webglTexture,0,Me(x)):(Q===e.TEXTURE_2D||Q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,it,Q,R.__webglTexture,lt),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Kt(T,x,k){if(e.bindRenderbuffer(e.RENDERBUFFER,T),x.depthBuffer){let it=x.depthTexture,Q=it&&it.isDepthTexture?it.type:null,lt=_(x.stencilBuffer,Q),gt=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;mt(x)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me(x),lt,x.width,x.height):k?e.renderbufferStorageMultisample(e.RENDERBUFFER,Me(x),lt,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,lt,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,gt,e.RENDERBUFFER,T)}else{let it=x.textures;for(let Q=0;Q<it.length;Q++){let lt=it[Q],gt=r.convert(lt.format,lt.colorSpace),Z=r.convert(lt.type),$=E(lt.internalFormat,gt,Z,lt.normalized,lt.colorSpace);mt(x)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me(x),$,x.width,x.height):k?e.renderbufferStorageMultisample(e.RENDERBUFFER,Me(x),$,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,$,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ut(T,x,k){let it=x.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(x.depthTexture);Q.__renderTarget=x;let lt=it?x.depthTexture.image[0]:x.depthTexture.image;(!Q.__webglTexture||lt.width!==x.width||lt.height!==x.height)&&(lt.width=x.width,lt.height=x.height,x.depthTexture.needsUpdate=!0),it?ct(x.depthTexture,0):at(x.depthTexture,0);let gt=Q.__webglTexture,Z=Me(x),$=it?e.TEXTURE_CUBE_MAP_POSITIVE_X+k:e.TEXTURE_2D,dt=x.depthTexture.format===ps?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(x.depthTexture.format===hs)mt(x)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,dt,$,gt,0,Z):e.framebufferTexture2D(e.FRAMEBUFFER,dt,$,gt,0);else if(x.depthTexture.format===ps)mt(x)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,dt,$,gt,0,Z):e.framebufferTexture2D(e.FRAMEBUFFER,dt,$,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(T){let x=i.get(T),k=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let it=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),it){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=it}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(k)for(let it=0;it<6;it++)Ut(x.__webglFramebuffer[it],T,it);else T.texture.mipmaps.length>0?Ut(x.__webglFramebuffer[0],T,0):Ut(x.__webglFramebuffer,T,0);else if(k){x.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[it]),x.__webglDepthbuffer[it]===void 0)x.__webglDepthbuffer[it]=e.createRenderbuffer(),Kt(x.__webglDepthbuffer[it],T,!1);else{let Q=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,lt=x.__webglDepthbuffer[it];e.bindRenderbuffer(e.RENDERBUFFER,lt),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,lt)}}else if(T.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),Kt(x.__webglDepthbuffer,T,!1);else{let Q=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,lt=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,lt),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,lt)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function oe(T,x,k){let it=i.get(T);x!==void 0&&xt(it.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),k!==void 0&&se(T)}function pe(T){let x=T.texture,k=i.get(T),it=i.get(x);T.addEventListener("dispose",z),U(T);let Q=T.textures,lt=T.isWebGLCubeRenderTarget===!0,gt=Q.length>1;if(gt||(it.__webglTexture===void 0&&(it.__webglTexture=e.createTexture()),it.__version=x.version,o.memory.textures++),lt){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let $=0;$<x.mipmaps.length;$++)k.__webglFramebuffer[Z][$]=e.createFramebuffer()}else k.__webglFramebuffer[Z]=e.createFramebuffer()}else{if(x.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)k.__webglFramebuffer[Z]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(gt)for(let Z=0,$=Q.length;Z<$;Z++){let dt=i.get(Q[Z]);dt.__webglTexture===void 0&&(dt.__webglTexture=e.createTexture(),o.memory.textures++)}if(T.samples>0&&mt(T)===!1){k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let $=Q[Z];k.__webglColorRenderbuffer[Z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);let dt=r.convert($.format,$.colorSpace),R=r.convert($.type),K=E($.internalFormat,dt,R,$.normalized,$.colorSpace,T.isXRRenderTarget===!0),Y=Me(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,Y,K,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Z,e.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=e.createRenderbuffer(),Kt(k.__webglDepthRenderbuffer,T,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(lt){n.bindTexture(e.TEXTURE_CUBE_MAP,it.__webglTexture),Et(e.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)xt(k.__webglFramebuffer[Z][$],T,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else xt(k.__webglFramebuffer[Z],T,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(x)?y(e.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),n.unbindTexture()}else if(gt){for(let Z=0,$=Q.length;Z<$;Z++){let dt=Q[Z],R=i.get(dt),K=e.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(K=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(K,R.__webglTexture),Et(K,dt),xt(k.__webglFramebuffer,T,dt,e.COLOR_ATTACHMENT0+Z,K,0),w(dt)&&y(K)}n.unbindTexture()}else{let Z=e.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Z=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Z,it.__webglTexture),Et(Z,x),x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)xt(k.__webglFramebuffer[$],T,x,e.COLOR_ATTACHMENT0,Z,$);else xt(k.__webglFramebuffer,T,x,e.COLOR_ATTACHMENT0,Z,0);w(x)?y(Z):x.mipmaps.length>0&&e.texParameteri(Z,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),n.unbindTexture()}T.depthBuffer&&se(T)}function L(T){let x=T.textures;for(let k=0,it=x.length;k<it;k++){let Q=x[k];if(w(Q)&&Q.mipmapsAutoUpdate===!0){let lt=A(T),gt=i.get(Q).__webglTexture;n.bindTexture(lt,gt),y(lt),n.unbindTexture()}}}let We=[];function ne(T){if(T.samples>0){if(mt(T)===!1){let x=T.textures,k=T.width,it=T.height,Q=e.COLOR_BUFFER_BIT,lt=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,gt=i.get(T),Z=x.length>1;if(Z)for(let dt=0;dt<x.length;dt++)n.bindFramebuffer(e.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+dt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,gt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+dt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let dt=0;dt<x.length;dt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=e.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=e.STENCIL_BUFFER_BIT)),Z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let R=i.get(x[dt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,R,0)}e.blitFramebuffer(0,0,k,it,0,0,k,it,Q,e.NEAREST),c===!0&&(We.length=0,We.push(e.COLOR_ATTACHMENT0+dt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&We.push(lt),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,We))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Z)for(let dt=0;dt<x.length;dt++){n.bindFramebuffer(e.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+dt,e.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let R=i.get(x[dt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,gt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+dt,e.TEXTURE_2D,R,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let x=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function Me(T){return Math.min(s.maxSamples,T.samples)}function mt(T){let x=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ke(T){let x=o.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Ht(T,x){let k=T.colorSpace,it=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==Aa&&k!==ms&&(le.getTransfer(k)===ve?(it!==bi||Q!==Un)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",k)),x}function Zt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=Ct,this.resetTextureUnits=J,this.getTextureUnits=tt,this.setTextureUnits=Mt,this.setTexture2D=at,this.setTexture2DArray=bt,this.setTexture3D=Lt,this.setTextureCube=ct,this.rebindTextures=oe,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=mt,this.dispose=B}function Jb(e,t){function n(i,s=ms){let r,o=le.getTransfer(s);if(i===Un)return e.UNSIGNED_BYTE;if(i===wh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Th)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Sf)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Mf)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===vf)return e.BYTE;if(i===yf)return e.SHORT;if(i===Co)return e.UNSIGNED_SHORT;if(i===bh)return e.INT;if(i===yi)return e.UNSIGNED_INT;if(i===Si)return e.FLOAT;if(i===Mi)return e.HALF_FLOAT;if(i===bf)return e.ALPHA;if(i===wf)return e.RGB;if(i===bi)return e.RGBA;if(i===hs)return e.DEPTH_COMPONENT;if(i===ps)return e.DEPTH_STENCIL;if(i===Tf)return e.RED;if(i===Eh)return e.RED_INTEGER;if(i===Hs)return e.RG;if(i===Ah)return e.RG_INTEGER;if(i===Rh)return e.RGBA_INTEGER;if(i===dc||i===fc||i===pc||i===mc)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===dc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===dc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ch||i===Ih||i===Ph||i===Lh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ch)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ih)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ph)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dh||i===Nh||i===Uh||i===Fh||i===Oh||i===gc||i===Bh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Dh||i===Nh)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Uh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fh)return r.COMPRESSED_R11_EAC;if(i===Oh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===gc)return r.COMPRESSED_RG11_EAC;if(i===Bh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===kh||i===zh||i===Gh||i===Vh||i===Hh||i===Wh||i===Xh||i===qh||i===Yh||i===Zh||i===Jh||i===$h||i===Kh||i===jh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===kh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$h)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qh||i===tu||i===eu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Qh)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===eu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nu||i===iu||i===_c||i===su)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===nu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===iu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_c)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===su)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Mr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var $b=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Jf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Ha(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new oi({vertexShader:$b,fragmentShader:Kb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ri(new Qa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$f=class extends Oi{constructor(t,n){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null,S=typeof XRWebGLBinding<"u",g=new Jf,p={},M=n.getContextAttributes(),w=null,y=null,A=[],E=[],_=new ut,b=null,U=null,I=new yn;I.viewport=new Ce;let N=new yn;N.viewport=new Ce;let z=[I,N],H=new xh,C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let at=A[q];return at===void 0&&(at=new go,A[q]=at),at.getTargetRaySpace()},this.getControllerGrip=function(q){let at=A[q];return at===void 0&&(at=new go,A[q]=at),at.getGripSpace()},this.getHand=function(q){let at=A[q];return at===void 0&&(at=new go,A[q]=at),at.getHandSpace()};function V(q){let at=E.indexOf(q.inputSource);if(at===-1)return;let bt=A[at];bt!==void 0&&(bt.update(q.inputSource,q.frame,l||o),bt.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",et);for(let q=0;q<A.length;q++){let at=E[q];at!==null&&(E[q]=null,A[q].disconnect(at))}C=null,B=null,g.reset();for(let q in p)delete p[q];if(t.setRenderTarget(w),f=null,u=null,d=null,s=null,y=null,Ct.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),U!==null){let q=U.camera;q.fov=U.fov,q.zoom=U.zoom,q.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,n)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",F),s.addEventListener("inputsourceschange",et),M.xrCompatible!==!0&&await n.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Lt=null,ct=null;M.depth&&(ct=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,bt=M.stencil?ps:hs,Lt=M.stencil?Mr:yi);let Nt={colorFormat:n.RGBA8,depthFormat:ct,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Vn(u.textureWidth,u.textureHeight,{format:bi,type:Un,depthTexture:new ds(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let bt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,n,bt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Vn(f.framebufferWidth,f.framebufferHeight,{format:bi,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ct.setContext(s),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function et(q){for(let at=0;at<q.removed.length;at++){let bt=q.removed[at],Lt=E.indexOf(bt);Lt>=0&&(E[Lt]=null,A[Lt].disconnect(bt))}for(let at=0;at<q.added.length;at++){let bt=q.added[at],Lt=E.indexOf(bt);if(Lt===-1){for(let Nt=0;Nt<A.length;Nt++)if(Nt>=E.length){E.push(bt),Lt=Nt;break}else if(E[Nt]===null){E[Nt]=bt,Lt=Nt;break}if(Lt===-1)break}let ct=A[Lt];ct&&ct.connect(bt)}}function X(q,at){at===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(at.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let at=q.near,bt=q.far;g.texture!==null&&(g.depthNear>0&&(at=g.depthNear),g.depthFar>0&&(bt=g.depthFar)),H.near=N.near=I.near=at,H.far=N.far=I.far=bt,(C!==H.near||B!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),C=H.near,B=H.far),H.layers.mask=q.layers.mask|6,I.layers.mask=H.layers.mask&-5,N.layers.mask=H.layers.mask&-3;let Lt=q.parent,ct=H.cameras;X(H,Lt);for(let Nt=0;Nt<ct.length;Nt++)X(ct[Nt],Lt);H.projectionMatrix.copy(I.projectionMatrix),H.projectionMatrixInverse.copy(I.projectionMatrixInverse),U===null&&q.isPerspectiveCamera&&(U={camera:q,fov:q.fov,zoom:q.zoom}),J(q,H,Lt)};function J(q,at,bt){bt===null?q.matrix.copy(at.matrixWorld):(q.matrix.copy(bt.matrixWorld),q.matrix.invert(),q.matrix.multiply(at.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(at.projectionMatrix),q.projectionMatrixInverse.copy(at.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ql*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(q){return p[q]};let tt=null;function Mt(q,at){if(h=at.getViewerPose(l||o),m=at,h!==null){let bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Lt=!1;bt.length!==H.cameras.length&&(H.cameras.length=0,Lt=!0);for(let Tt=0;Tt<bt.length;Tt++){let Et=bt[Tt],Yt=null;if(f!==null)Yt=f.getViewport(Et);else{let rt=d.getViewSubImage(u,Et);Yt=rt.viewport,Tt===0&&(t.setRenderTargetTextures(y,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(y))}let j=z[Tt];j===void 0&&(j=new yn,j.layers.enable(Tt),j.viewport=new Ce,z[Tt]=j),j.matrix.fromArray(Et.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Et.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Tt===0&&(H.matrix.copy(j.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Lt===!0&&H.cameras.push(j)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=i.getBinding();let Tt=d.getDepthInformation(bt[0]);Tt&&Tt.isValid&&Tt.texture&&g.init(Tt,s.renderState)}if(ct&&ct.includes("camera-access")&&S){t.state.unbindTexture(),d=i.getBinding();for(let Tt=0;Tt<bt.length;Tt++){let Et=bt[Tt].camera;if(Et){let Yt=p[Et];Yt||(Yt=new Ha,p[Et]=Yt);let j=d.getCameraImage(Et);Yt.sourceTexture=j}}}}for(let bt=0;bt<A.length;bt++){let Lt=E[bt],ct=A[bt];Lt!==null&&ct!==void 0&&ct.update(Lt,at,l||o)}tt&&tt(q,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),m=null}let Ct=new Hg;Ct.setAnimationLoop(Mt),this.setAnimationLoop=function(q){tt=q},this.dispose=function(){}}},jb=new we,Qg=new Jt;Qg.set(-1,0,0,0,1,0,0,0,1);function Qb(e,t){function n(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Lf(e)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,w,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),S(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,w):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,n(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,n(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,n(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,n(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=t.get(p),w=M.envMap,y=M.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(jb.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Qg),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=w*.5,p.map&&(g.map.value=p.map,n(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function S(g,p){let M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function tw(e,t,n,i){let s={},r={};function o(M,w){let y=w.program;i.uniformBlockBinding(M,y,s[M.id])}function a(M,w){let y=s[M.id];y===void 0&&(m(M),y=c(M),s[M.id]=y,M.addEventListener("dispose",g));let A=w.program;i.updateUBOMapping(M,A);let E=t.render.frame;r[M.id]!==E&&(l(M),r[M.id]=E)}function c(M){let w=e.createBuffer(),y=M.__size,A=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,y,A),e.bindBuffer(e.UNIFORM_BUFFER,null),w}function l(M){let w=s[M.id],y=M.uniforms,A=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let E=0,_=y.length;E<_;E++){let b=y[E];if(Array.isArray(b))for(let U=0,I=b.length;U<I;U++)h(b[U],E,U,A);else h(b,E,0,A)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(M,w,y,A){if(u(M,w,y,A)===!0){let E=M.__offset,_=M.value;if(Array.isArray(_)){let b=0;for(let U=0;U<_.length;U++){let I=_[U],N=S(I,!0);d(I,M.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,M.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,M.__data)}}function d(M,w,y){typeof M=="number"||typeof M=="boolean"?w[y]=M:M.isMatrix3?(w[y]=M.elements[0],w[y+1]=M.elements[1],w[y+2]=M.elements[2],w[y+3]=0,w[y+4]=M.elements[3],w[y+5]=M.elements[4],w[y+6]=M.elements[5],w[y+7]=0,w[y+8]=M.elements[6],w[y+9]=M.elements[7],w[y+10]=M.elements[8],w[y+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-y),y):M.toArray(w,y)}function u(M,w,y,A){let E=M.value,_=w+"_"+y;if(Array.isArray(E)){A[_]===void 0&&(A[_]=[]);let b=A[_],U=!1;for(let I=0;I<E.length;I++)f(E[I],b,I)===!0&&(U=!0);return U}return f(E,A,_)}function f(M,w,y){if(w[y]===void 0)return typeof M=="number"||typeof M=="boolean"?w[y]=M:ArrayBuffer.isView(M)?w[y]=M.slice():w[y]=M.clone(),!0;{let A=w[y];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return w[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function m(M){let w=M.uniforms,y=0,A=16;for(let _=0,b=w.length;_<b;_++){let U=Array.isArray(w[_])?w[_]:[w[_]];for(let I=0,N=U.length;I<N;I++){let z=U[I],H=Array.isArray(z.value)?z.value:[z.value],C=Array.isArray(w[_])||Array.isArray(z.value),B=y;for(let F=0,et=H.length;F<et;F++){let X=H[F],J=S(X,C),tt=y%A,Mt=tt%J.boundary,Ct=tt+Mt;y+=Mt,Ct!==0&&A-Ct<J.storage&&(y+=A-Ct),F===0&&(B=y),y+=J.storage}let V=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new V((y-B)/Float32Array.BYTES_PER_ELEMENT),z.__offset=B}}let E=y%A;return E>0&&(y+=A-E),M.__size=y,M.__cache={},this}function S(M,w){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(M){let w=M.target;w.removeEventListener("dispose",g),e.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let M in s)e.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:p}}var ew=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function nw(){return Gi===null&&(Gi=new Kl(ew,16,16,Hs,Mi),Gi.name="DFG_LUT",Gi.minFilter=Cn,Gi.magFilter=Cn,Gi.wrapS=Fi,Gi.wrapT=Fi,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var hu=class{constructor(t={}){let{canvas:n=og(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Un}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let S=f,g=new Set([Rh,Ah,Eh]),p=new Set([Un,yi,Co,Mr,wh,Th]),M=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},A=null,E=null,_=[],b=[],U=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,N=!1,z=null,H=null,C=null,B=null;this._outputColorSpace=Gn;let V=0,F=0,et=null,X=-1,J=null,tt=new Ce,Mt=new Ce,Ct=null,q=new ee(0),at=0,bt=n.width,Lt=n.height,ct=1,Nt=null,he=null,Tt=new Ce(0,0,bt,Lt),Et=new Ce(0,0,bt,Lt),Yt=!1,j=new Os,rt=new jl,nt=!1,wt=!1,xt=new we,Kt=new D,Ut=new Ce,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function pe(){return et===null?ct:1}let L=i;function We(v,P){return n.getContext(v,P)}let ne,Me,mt,ke,Ht,Zt,T,x,k,it,Q,lt,gt,Z,$,dt,R,K,Y,ft,ot,ht,Bt;try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",Vt,!1),n.addEventListener("webglcontextrestored",jt,!1),n.addEventListener("webglcontextcreationerror",vt,!1),L===null){let P="webgl2";if(L=We(P,v),L===null)throw We(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(v){throw n.removeEventListener("webglcontextlost",Vt,!1),n.removeEventListener("webglcontextrestored",jt,!1),n.removeEventListener("webglcontextcreationerror",vt,!1),qt("WebGLRenderer: "+v.message),v}function Qt(){ne=new fM(L),ne.init(),ot=new Jb(L,ne),Me=new nM(L,ne,t,ot),mt=new Yb(L,ne),Me.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),H=L.createFramebuffer(),C=L.createFramebuffer(),B=L.createFramebuffer(),ke=new gM(L),Ht=new Db,Zt=new Zb(L,ne,mt,Ht,Me,ot,ke),T=new dM(I),x=new x2(L),ht=new tM(L,x),k=new pM(L,x,ke,ht),it=new xM(L,k,x,ht,ke),K=new _M(L,Me,Zt),$=new iM(Ht),Q=new Lb(I,T,ne,Me,ht,$),lt=new Qb(I,Ht),gt=new Ub,Z=new Gb(ne),R=new QS(I,T,mt,it,m,c),dt=new qb(I,it,Me),Bt=new tw(L,ke,Me,mt),Y=new eM(L,ne,ke),ft=new mM(L,ne,ke),ke.programs=Q.programs,I.capabilities=Me,I.extensions=ne,I.properties=Ht,I.renderLists=gt,I.shadowMap=dt,I.state=mt,I.info=ke}S!==Un&&(U=new yM(S,n.width,n.height,a,s,r));let st=new $f(I,L);this.xr=st,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=ne.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ne.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(v){v!==void 0&&(ct=v,this.setSize(bt,Lt,!1))},this.getSize=function(v){return v.set(bt,Lt)},this.setSize=function(v,P,W=!0){if(st.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=v,Lt=P,n.width=Math.floor(v*ct),n.height=Math.floor(P*ct),W===!0&&(n.style.width=v+"px",n.style.height=P+"px"),U!==null&&U.setSize(n.width,n.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(bt*ct,Lt*ct).floor()},this.setDrawingBufferSize=function(v,P,W){bt=v,Lt=P,ct=W,n.width=Math.floor(v*W),n.height=Math.floor(P*W),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(S===Un){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(tt)},this.getViewport=function(v){return v.copy(Tt)},this.setViewport=function(v,P,W,O){v.isVector4?Tt.set(v.x,v.y,v.z,v.w):Tt.set(v,P,W,O),mt.viewport(tt.copy(Tt).multiplyScalar(pe()).round())},this.getScissor=function(v){return v.copy(Et)},this.setScissor=function(v,P,W,O){v.isVector4?Et.set(v.x,v.y,v.z,v.w):Et.set(v,P,W,O),mt.scissor(Mt.copy(Et).multiplyScalar(pe()).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(v){mt.setScissorTest(Yt=v)},this.setOpaqueSort=function(v){Nt=v},this.setTransparentSort=function(v){he=v},this.getClearColor=function(v){return v.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,W=!0){let O=0;if(v){let G=!1;if(et!==null){let _t=et.texture.format;G=g.has(_t)}if(G){let _t=et.texture.type,At=p.has(_t),pt=R.getClearColor(),St=R.getClearAlpha(),Dt=pt.r,$t=pt.g,ae=pt.b;At?(M[0]=Dt,M[1]=$t,M[2]=ae,M[3]=St,L.clearBufferuiv(L.COLOR,0,M)):(w[0]=Dt,w[1]=$t,w[2]=ae,w[3]=St,L.clearBufferiv(L.COLOR,0,w))}else O|=L.COLOR_BUFFER_BIT}P&&(O|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(O|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&L.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),z=v},this.dispose=function(){n.removeEventListener("webglcontextlost",Vt,!1),n.removeEventListener("webglcontextrestored",jt,!1),n.removeEventListener("webglcontextcreationerror",vt,!1),R.dispose(),gt.dispose(),Z.dispose(),Zt.dispose(),Ht.dispose(),T.dispose(),it.dispose(),k.dispose(),ht.dispose(),Bt.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",Bm),st.removeEventListener("sessionend",km),cr.stop()};function Vt(v){v.preventDefault(),Ia("WebGLRenderer: Context Lost."),N=!0}function jt(){Ia("WebGLRenderer: Context Restored."),N=!1;let v=ke.autoReset,P=dt.enabled,W=dt.autoUpdate,O=dt.needsUpdate,G=dt.type;Qt(),ke.autoReset=v,dt.enabled=P,dt.autoUpdate=W,dt.needsUpdate=O,dt.type=G}function vt(v){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ye(v){let P=v.target;P.removeEventListener("dispose",ye),on(P)}function on(v){Cs(v),Ht.remove(v)}function Cs(v){let P=Ht.get(v).programs;P!==void 0&&(P.forEach(function(W){Q.releaseProgram(W)}),v.isShaderMaterial&&Q.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,W,O,G,_t){P===null&&(P=se);let At=G.isMesh&&G.matrixWorld.determinantAffine()<0,pt=ay(v,P,W,O,G);mt.setMaterial(O,At);let St=W.index,Dt=1;if(O.wireframe===!0){if(St=k.getWireframeAttribute(W),St===void 0)return;Dt=2}let $t=W.drawRange,ae=W.attributes.position,It=$t.start*Dt,ce=($t.start+$t.count)*Dt;_t!==null&&(It=Math.max(It,_t.start*Dt),ce=Math.min(ce,(_t.start+_t.count)*Dt)),St!==null?(It=Math.max(It,0),ce=Math.min(ce,St.count)):ae!=null&&(It=Math.max(It,0),ce=Math.min(ce,ae.count));let Xe=ce-It;if(Xe<0||Xe===1/0)return;ht.setup(G,O,pt,W,St);let Ee,be=Y;if(St!==null&&(Ee=x.get(St),be=ft,be.setIndex(Ee)),G.isMesh)O.wireframe===!0?(mt.setLineWidth(O.wireframeLinewidth*pe()),be.setMode(L.LINES)):be.setMode(L.TRIANGLES);else if(G.isLine){let gn=O.linewidth;gn===void 0&&(gn=1),mt.setLineWidth(gn*pe()),G.isLineSegments?be.setMode(L.LINES):G.isLineLoop?be.setMode(L.LINE_LOOP):be.setMode(L.LINE_STRIP)}else G.isPoints?be.setMode(L.POINTS):G.isSprite&&be.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))be.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let gn=G._multiDrawStarts,Pt=G._multiDrawCounts,An=G._multiDrawCount,ge=St?x.get(St).bytesPerElement:1,lr=Ht.get(O).currentProgram.getUniforms();for(let _n=0;_n<An;_n++)lr.setValue(L,"_gl_DrawID",_n),be.render(gn[_n]/ge,Pt[_n])}else if(G.isInstancedMesh)be.renderInstances(It,Xe,G.count);else if(W.isInstancedBufferGeometry){let gn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Pt=Math.min(W.instanceCount,gn);be.renderInstances(It,Xe,Pt)}else be.render(It,Xe)};function Om(v,P,W,O){z!==null&&v.isNodeMaterial&&z.setObject(O,v),nt===!0&&$.setState(v,W,!1),v.transparent===!0&&v.side===ai&&v.forceSinglePass===!1?(v.side=Pn,v.needsUpdate=!0,pa(v,P,O),v.side=Vs,v.needsUpdate=!0,pa(v,P,O),v.side=ai):pa(v,P,O)}this.compile=function(v,P,W=null){W===null&&(W=v),z!==null&&z.renderStart(v,P,W),E=Z.get(W),E.init(P),b.push(E),W.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),v!==W&&v.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),z!==null&&z.updateLights(E.state.lightsArray),wt=this.localClippingEnabled,nt=$.init(this.clippingPlanes,wt),nt===!0&&$.setGlobalState(this.clippingPlanes,P),z!==null&&dt.render(E.state.shadowsArray,W,P);let O=new Set;return v.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let _t=G.material;if(_t)if(Array.isArray(_t))for(let At=0;At<_t.length;At++){let pt=_t[At];Om(pt,W,P,G),O.add(pt)}else Om(_t,W,P,G),O.add(_t)}),E=b.pop(),z!==null&&z.renderEnd(),O},this.compileAsync=function(v,P,W=null){let O=this.compile(v,P,W);return new Promise(G=>{function _t(){if(O.forEach(function(At){let St=Ht.get(At).currentProgram;(St===void 0||St.isReady())&&O.delete(At)}),O.size===0){G(v);return}setTimeout(_t,10)}ne.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let xd=null;function ry(v){xd&&xd(v)}function Bm(){cr.stop()}function km(){cr.start()}let cr=new Hg;cr.setAnimationLoop(ry),typeof self<"u"&&cr.setContext(self),this.setAnimationLoop=function(v){xd=v,st.setAnimationLoop(v),v===null?cr.stop():cr.start()},st.addEventListener("sessionstart",Bm),st.addEventListener("sessionend",km),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(v,P);let W=st.enabled===!0&&st.isPresenting===!0,O=U!==null&&(et===null||W)&&U.begin(I,et);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(P),P=st.getCamera()),v.isScene===!0&&v.onBeforeRender(I,v,P,et),E=Z.get(v,b.length),E.init(P),E.state.textureUnits=Zt.getTextureUnits(),b.push(E),xt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?rt.setFromArrayCamera(P):j.setFromProjectionMatrix(xt,ii,P.reversedDepth),wt=this.localClippingEnabled,nt=$.init(this.clippingPlanes,wt),A=gt.get(v,_.length),A.init(),_.push(A),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let At=I.xr.getDepthSensingMesh();At!==null&&vd(At,P,-1/0,I.sortObjects)}vd(v,P,0,I.sortObjects),A.finish(),z!==null&&z.updateLights(E.state.lightsArray),I.sortObjects===!0&&A.sort(Nt,he),oe=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,oe&&R.addToRenderList(A,v),this.info.autoReset===!0&&this.info.reset(),nt===!0&&$.beginShadows();let G=E.state.shadowsArray;if(dt.render(G,v,P),nt===!0&&$.endShadows(),(O&&U.hasRenderPass())===!1){let At=A.opaque,pt=A.transmissive;if(E.setupLights(),P.isArrayCamera){let St=P.cameras;if(pt.length>0)for(let Dt=0,$t=St.length;Dt<$t;Dt++){let ae=St[Dt];Gm(At,pt,v,ae)}oe&&R.render(v);for(let Dt=0,$t=St.length;Dt<$t;Dt++){let ae=St[Dt];zm(A,v,ae,ae.viewport)}}else pt.length>0&&Gm(At,pt,v,P),oe&&R.render(v),zm(A,v,P)}et!==null&&F===0&&(Zt.updateMultisampleRenderTarget(et),Zt.updateRenderTargetMipmap(et)),O&&U.end(I),v.isScene===!0&&v.onAfterRender(I,v,P),ht.resetDefaultState(),X=-1,J=null,b.pop(),b.length>0?(E=b[b.length-1],Zt.setTextureUnits(E.state.textureUnits),nt===!0&&$.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,z!==null&&z.renderEnd()};function vd(v,P,W,O){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)W=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){let At=P.isArrayCamera?rt:j;if(!v.frustumCulled||v.intersectsFrustum(At)){O&&Ut.setFromMatrixPosition(v.matrixWorld).applyMatrix4(xt);let pt=it.update(v),St=v.material;St.visible&&A.push(v,pt,St,W,Ut.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let At=P.isArrayCamera?rt:j;if(!v.frustumCulled||v.intersectsFrustum(At)){let pt=it.update(v),St=v.material;if(O&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ut.copy(v.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ut.copy(pt.boundingSphere.center)),Ut.applyMatrix4(v.matrixWorld).applyMatrix4(xt)),Array.isArray(St)){let Dt=pt.groups;for(let $t=0,ae=Dt.length;$t<ae;$t++){let It=Dt[$t],ce=St[It.materialIndex];ce&&ce.visible&&A.push(v,pt,ce,W,Ut.z,It,P)}}else St.visible&&A.push(v,pt,St,W,Ut.z,null,P)}}}let _t=v.children;for(let At=0,pt=_t.length;At<pt;At++)vd(_t[At],P,W,O)}function zm(v,P,W,O){let{opaque:G,transmissive:_t,transparent:At}=v;E.setupLightsView(W),nt===!0&&$.setGlobalState(I.clippingPlanes,W),O&&mt.viewport(tt.copy(O)),G.length>0&&rl(G,P,W),_t.length>0&&rl(_t,P,W),At.length>0&&rl(At,P,W),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Gm(v,P,W,O){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[O.id]===void 0){let It=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[O.id]=new Vn(1,1,{generateMipmaps:!0,type:It?Mi:Un,minFilter:fs,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let _t=E.state.transmissionRenderTarget[O.id],At=O.viewport||tt;_t.setSize(At.z*I.transmissionResolutionScale,At.w*I.transmissionResolutionScale);let pt=I.getRenderTarget(),St=I.getActiveCubeFace(),Dt=I.getActiveMipmapLevel();I.setRenderTarget(_t),I.getClearColor(q),at=I.getClearAlpha(),at<1&&I.setClearColor(16777215,.5),I.clear(),oe&&R.render(W);let $t=I.toneMapping;I.toneMapping=zi;let ae=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),E.setupLightsView(O),nt===!0&&$.setGlobalState(I.clippingPlanes,O),rl(v,W,O),Zt.updateMultisampleRenderTarget(_t),Zt.updateRenderTargetMipmap(_t),ne.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ce=0,Xe=P.length;ce<Xe;ce++){let Ee=P[ce],{object:be,geometry:gn,material:Pt,group:An}=Ee;if(Pt.side===ai&&be.layers.test(O.layers)){let ge=Pt.side;Pt.side=Pn,Pt.needsUpdate=!0,Vm(be,W,O,gn,Pt,An),Pt.side=ge,Pt.needsUpdate=!0,It=!0}}It===!0&&(Zt.updateMultisampleRenderTarget(_t),Zt.updateRenderTargetMipmap(_t))}I.setRenderTarget(pt,St,Dt),I.setClearColor(q,at),ae!==void 0&&(O.viewport=ae),I.toneMapping=$t}function rl(v,P,W){let O=P.isScene===!0?P.overrideMaterial:null;for(let G=0,_t=v.length;G<_t;G++){let At=v[G],{object:pt,geometry:St,group:Dt}=At,$t=At.material;$t.allowOverride===!0&&O!==null&&($t=O),pt.layers.test(W.layers)&&Vm(pt,P,W,St,$t,Dt)}}function Vm(v,P,W,O,G,_t){z!==null&&G.isNodeMaterial&&z.setObject(v,G),v.onBeforeRender(I,P,W,O,G,_t),v.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),G.onBeforeRender(I,P,W,O,v,_t),G.transparent===!0&&G.side===ai&&G.forceSinglePass===!1?(G.side=Pn,G.needsUpdate=!0,I.renderBufferDirect(W,P,O,G,v,_t),G.side=Vs,G.needsUpdate=!0,I.renderBufferDirect(W,P,O,G,v,_t),G.side=ai):I.renderBufferDirect(W,P,O,G,v,_t),v.onAfterRender(I,P,W,O,G,_t)}function Hm(v){let P=0;for(let W of v)W.texture!==null&&P++;return P}function pa(v,P,W){P.isScene!==!0&&(P=se);let O=Ht.get(v),G=E.state.lights,_t=E.state.shadowsArray,At=G.state.version,pt=Q.getParameters(v,G.state,_t,P,W,E.state.lightProbeGridArray),St=Q.getProgramCacheKey(pt),Dt=O.programs;O.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,O.fog=P.fog;let $t=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;O.envMap=T.get(v.envMap||O.environment,$t),O.envMapRotation=O.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Dt===void 0&&(v.addEventListener("dispose",ye),Dt=new Map,O.programs=Dt,O.programVariants=new Map);let ae=Dt.get(St);if(ae!==void 0){if(O.currentProgram===ae&&O.lightsStateVersion===At)return Xm(v,pt),ae}else pt.uniforms=Q.getUniforms(v),z!==null&&v.isNodeMaterial&&z.build(v,W,pt),v.onBeforeCompile(pt,I),ae=Q.acquireProgram(pt,St),Dt.set(St,ae),O.uniforms=pt.uniforms;let It=O.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(It.clippingPlanes=$.uniform),Xm(v,pt),O.needsLights=ly(v),O.lightsStateVersion=At,O.needsLights&&(It.ambientLightColor.value=G.state.ambient,It.lightProbe.value=G.state.probe,It.sunLights.value=G.state.sun,It.sunLightShadows.value=G.state.sunShadow,It.directionalLights.value=G.state.directional,It.directionalLightShadows.value=G.state.directionalShadow,It.spotLights.value=G.state.spot,It.spotLightShadows.value=G.state.spotShadow,It.rectAreaLights.value=G.state.rectArea,It.ltc_1.value=G.state.rectAreaLTC1,It.ltc_2.value=G.state.rectAreaLTC2,It.pointLights.value=G.state.point,It.pointLightShadows.value=G.state.pointShadow,It.hemisphereLights.value=G.state.hemi,It.sunShadowMatrix.value=G.state.sunShadowMatrix,It.sunShadowCascade.value=G.state.sunShadowCascade,It.directionalShadowMatrix.value=G.state.directionalShadowMatrix,It.spotLightMatrix.value=G.state.spotLightMatrix,It.spotLightMap.value=G.state.spotLightMap,It.pointShadowMatrix.value=G.state.pointShadowMatrix),O.numLightProbeGrids=Hm(E.state.lightProbeGridArray),O.currentProgram=ae,O.uniformsList=null,ae}function oy(v,P,W,O,G){let _t=Ht.get(v),At=_t.currentProgram.id+","+O+","+G,pt=_t.programVariants.get(At);return pt===void 0?(pt=pa(v,P,W),_t.programVariants.set(At,pt)):(_t.currentProgram=pt,_t.uniformsList=null,_t.outputColorSpace=O,_t.toneMapping=G),pt}function Wm(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=Io.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function Xm(v,P){let W=Ht.get(v);W.outputColorSpace=P.outputColorSpace,W.batching=P.batching,W.batchingColor=P.batchingColor,W.instancing=P.instancing,W.instancingColor=P.instancingColor,W.instancingMorph=P.instancingMorph,W.skinning=P.skinning,W.morphTargets=P.morphTargets,W.morphNormals=P.morphNormals,W.morphColors=P.morphColors,W.morphTargetsCount=P.morphTargetsCount,W.numClippingPlanes=P.numClippingPlanes,W.numIntersection=P.numClipIntersection,W.vertexAlphas=P.vertexAlphas,W.vertexTangents=P.vertexTangents,W.toneMapping=P.toneMapping}function ay(v,P,W,O,G){P.isScene!==!0&&(P=se),Zt.resetTextureUnits();let _t=P.fog,At=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?P.environment:null,pt=et===null?I.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:le.workingColorSpace,St=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Dt=T.get(O.envMap||At,St),$t=O.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ae=!!W.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),It=!!W.morphAttributes.position,ce=!!W.morphAttributes.normal,Xe=!!W.morphAttributes.color,Ee=zi;O.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Ee=I.toneMapping);let be=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,gn=be!==void 0?be.length:0,Pt=Ht.get(O),An=E.state.lights;if(nt===!0&&(wt===!0||v!==J)){let De=v===J&&O.id===X;$.setState(O,v,De)}let ge=!1,lr=!1;O.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==An.state.version||G.isBatchedMesh&&Pt.batching===!1||!G.isBatchedMesh&&Pt.batching===!0||G.isBatchedMesh&&Pt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Pt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Pt.instancing===!1||!G.isInstancedMesh&&Pt.instancing===!0||G.isSkinnedMesh&&Pt.skinning===!1||!G.isSkinnedMesh&&Pt.skinning===!0||G.isInstancedMesh&&Pt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Pt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Pt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Pt.instancingMorph===!1&&G.morphTexture!==null||Pt.envMap!==Dt||O.fog===!0&&Pt.fog!==_t||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==$.numPlanes||Pt.numIntersection!==$.numIntersection)||Pt.vertexAlphas!==$t||Pt.vertexTangents!==ae||Pt.morphTargets!==It||Pt.morphNormals!==ce||Pt.morphColors!==Xe||Pt.morphTargetsCount!==gn||Pt.numLightProbeGrids!==Hm(E.state.lightProbeGridArray)?ge=!0:(Pt.outputColorSpace!==pt||Pt.toneMapping!==Ee)&&(lr=!0):(ge=!0,Pt.__version=O.version);let _n=Pt.currentProgram;(ge===!0||lr===!0)&&(_n=lr===!0?oy(O,P,G,pt,Ee):pa(O,P,G),z&&O.isNodeMaterial&&z.onUpdateProgram(O,_n,Pt));let ol=!1,Is=!1,hr=!1,de=_n.getUniforms(),dn=Pt.uniforms;if(mt.useProgram(_n.program)&&(ol=!0,Is=!0,hr=!0),O.id!==X&&(X=O.id,Is=!0),ol||J!==v){mt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),de.setValue(L,"projectionMatrix",v.projectionMatrix),de.setValue(L,"viewMatrix",v.matrixWorldInverse);let an=de.map.cameraPosition;an!==void 0&&an.setValue(L,Kt.setFromMatrixPosition(v.matrixWorld)),Me.logarithmicDepthBuffer&&de.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&de.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),J!==v&&(J=v,Is=!0,hr=!0)}if(Pt.needsLights&&(An.state.sunShadowMap.length>0&&de.setValue(L,"sunShadowMap",An.state.sunShadowMap,Zt),An.state.directionalShadowMap.length>0&&de.setValue(L,"directionalShadowMap",An.state.directionalShadowMap,Zt),An.state.spotShadowMap.length>0&&de.setValue(L,"spotShadowMap",An.state.spotShadowMap,Zt),An.state.pointShadowMap.length>0&&de.setValue(L,"pointShadowMap",An.state.pointShadowMap,Zt)),G.isSkinnedMesh){de.setOptional(L,G,"bindMatrix"),de.setOptional(L,G,"bindMatrixInverse");let De=G.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),de.setValue(L,"boneTexture",De.boneTexture,Zt))}G.isBatchedMesh&&(de.setOptional(L,G,"batchingTexture"),de.setValue(L,"batchingTexture",G._matricesTexture,Zt),de.setOptional(L,G,"batchingIdTexture"),de.setValue(L,"batchingIdTexture",G._indirectTexture,Zt),de.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&de.setValue(L,"batchingColorTexture",G._colorsTexture,Zt));let pi=W.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&K.update(G,W,_n),(Is||Pt.receiveShadow!==G.receiveShadow)&&(Pt.receiveShadow=G.receiveShadow,de.setValue(L,"receiveShadow",G.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&P.environment!==null&&(dn.envMapIntensity.value=P.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=nw()),Is){if(de.setValue(L,"toneMappingExposure",I.toneMappingExposure),Pt.needsLights&&cy(dn,hr),_t&&O.fog===!0&&lt.refreshFogUniforms(dn,_t),lt.refreshMaterialUniforms(dn,O,ct,Lt,E.state.transmissionRenderTarget[v.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let De=y,an=0;for(let ns of E.state.lightProbeGridArray)ns.texture!==null&&(De.textures[an]=ns.texture,De.min[an]=ns.boundingBox.min,De.max[an]=ns.boundingBox.max,De.resolution[an]=ns.resolution,an++);for(let ns in De)De[ns].length=an;dn.probesSH.value=De.textures,dn.probesMin.value=De.min,dn.probesMax.value=De.max,dn.probesResolution.value=De.resolution}Io.upload(L,Wm(Pt),dn,Zt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Io.upload(L,Wm(Pt),dn,Zt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&de.setValue(L,"center",G.center),de.setValue(L,"modelViewMatrix",G.modelViewMatrix),de.setValue(L,"normalMatrix",G.normalMatrix),de.setValue(L,"modelMatrix",G.matrixWorld),O.uniformsGroups!==void 0){let De=O.uniformsGroups;for(let an=0,ns=De.length;an<ns;an++){let Ym=De[an];Bt.update(Ym,_n),Bt.bind(Ym,_n)}}return _n}function cy(v,P){v.ambientLightColor.needsUpdate=P,v.lightProbe.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function ly(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(v,P,W){let O=Ht.get(v);O.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Ht.get(v.texture).__webglTexture=P,Ht.get(v.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:W,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let W=Ht.get(v);W.__webglFramebuffer=P,W.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,W=0){et=v,V=P,F=W;let O=null,G=!1,_t=!1;if(v){let pt=Ht.get(v);if(pt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(L.FRAMEBUFFER,pt.__webglFramebuffer),tt.copy(v.viewport),Mt.copy(v.scissor),Ct=v.scissorTest,mt.viewport(tt),mt.scissor(Mt),mt.setScissorTest(Ct),X=-1;return}else if(pt.__webglFramebuffer===void 0)Zt.setupRenderTarget(v);else if(pt.__hasExternalTextures)Zt.rebindTextures(v,Ht.get(v.texture).__webglTexture,Ht.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let $t=v.depthTexture;if(pt.__boundDepthTexture!==$t){if($t!==null&&Ht.has($t)&&(v.width!==$t.image.width||v.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(v)}}let St=v.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(_t=!0);let Dt=Ht.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Dt[P])?O=Dt[P][W]:O=Dt[P],G=!0):v.samples>0&&Zt.useMultisampledRTT(v)===!1?O=Ht.get(v).__webglMultisampledFramebuffer:Array.isArray(Dt)?O=Dt[W]:O=Dt,tt.copy(v.viewport),Mt.copy(v.scissor),Ct=v.scissorTest}else tt.copy(Tt).multiplyScalar(ct).floor(),Mt.copy(Et).multiplyScalar(ct).floor(),Ct=Yt;if(W!==0&&(O=H),mt.bindFramebuffer(L.FRAMEBUFFER,O)&&mt.drawBuffers(v,O),mt.viewport(tt),mt.scissor(Mt),mt.setScissorTest(Ct),G){let pt=Ht.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,pt.__webglTexture,W)}else if(_t){let pt=P;for(let St=0;St<v.textures.length;St++){let Dt=Ht.get(v.textures[St]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+St,Dt.__webglTexture,W,pt)}}else if(v!==null&&W!==0){let pt=Ht.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,pt.__webglTexture,W)}X=-1};function qm(v){let P=Ht.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=Me.textureFormatReadable(v.format),P.__typeReadable=Me.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,W,O,G,_t,At,pt=0){if(!(v&&v.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Ht.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At],Array.isArray(St)&&(St=St[0])),St){mt.bindFramebuffer(L.FRAMEBUFFER,St);try{let Dt=v.textures[pt],$t=Dt.format,ae=Dt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+pt);let It=qm(Dt);if(It.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-O&&W>=0&&W<=v.height-G&&L.readPixels(P,W,O,G,ot.convert($t),ot.convert(ae),_t)}finally{let Dt=et!==null?Ht.get(et).__webglFramebuffer:null;mt.bindFramebuffer(L.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(v,P,W,O,G,_t,At,pt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Ht.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At],Array.isArray(St)&&(St=St[0])),St)if(P>=0&&P<=v.width-O&&W>=0&&W<=v.height-G){mt.bindFramebuffer(L.FRAMEBUFFER,St);let Dt=v.textures[pt],$t=Dt.format,ae=Dt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+pt);let It=qm(Dt);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ce),L.bufferData(L.PIXEL_PACK_BUFFER,_t.byteLength,L.STREAM_READ),L.readPixels(P,W,O,G,ot.convert($t),ot.convert(ae),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let Xe=et!==null?Ht.get(et).__webglFramebuffer:null;mt.bindFramebuffer(L.FRAMEBUFFER,Xe);let Ee=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await cg(L,Ee,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ce),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,_t),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(ce),L.deleteSync(Ee),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,W=0){let O=Math.pow(2,-W),G=Math.floor(v.image.width*O),_t=Math.floor(v.image.height*O),At=P!==null?P.x:0,pt=P!==null?P.y:0;Zt.setTexture2D(v,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,At,pt,G,_t),mt.unbindTexture()},this.copyTextureToTexture=function(v,P,W=null,O=null,G=0,_t=0){let At,pt,St,Dt,$t,ae,It,ce,Xe,Ee=v.isCompressedTexture?v.mipmaps[_t]:v.image;if(W!==null)At=W.max.x-W.min.x,pt=W.max.y-W.min.y,St=W.isBox3?W.max.z-W.min.z:1,Dt=W.min.x,$t=W.min.y,ae=W.isBox3?W.min.z:0;else{let de=Math.pow(2,-G);At=Math.floor(Ee.width*de),pt=Math.floor(Ee.height*de),v.isDataArrayTexture?St=Ee.depth:v.isData3DTexture?St=Math.floor(Ee.depth*de):St=1,Dt=0,$t=0,ae=0}O!==null?(It=O.x,ce=O.y,Xe=O.z):(It=0,ce=0,Xe=0);let be=ot.convert(P.format),gn=ot.convert(P.type),Pt;P.isData3DTexture?(Zt.setTexture3D(P,0),Pt=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Zt.setTexture2DArray(P,0),Pt=L.TEXTURE_2D_ARRAY):(Zt.setTexture2D(P,0),Pt=L.TEXTURE_2D),mt.activeTexture(L.TEXTURE0),mt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),mt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),mt.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);let An=mt.getParameter(L.UNPACK_ROW_LENGTH),ge=mt.getParameter(L.UNPACK_IMAGE_HEIGHT),lr=mt.getParameter(L.UNPACK_SKIP_PIXELS),_n=mt.getParameter(L.UNPACK_SKIP_ROWS),ol=mt.getParameter(L.UNPACK_SKIP_IMAGES);mt.pixelStorei(L.UNPACK_ROW_LENGTH,Ee.width),mt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ee.height),mt.pixelStorei(L.UNPACK_SKIP_PIXELS,Dt),mt.pixelStorei(L.UNPACK_SKIP_ROWS,$t),mt.pixelStorei(L.UNPACK_SKIP_IMAGES,ae);let Is=v.isDataArrayTexture||v.isData3DTexture,hr=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let de=Ht.get(v),dn=Ht.get(P),pi=Ht.get(de.__renderTarget),De=Ht.get(dn.__renderTarget);mt.bindFramebuffer(L.READ_FRAMEBUFFER,pi.__webglFramebuffer),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let an=0;an<St;an++)Is&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ht.get(v).__webglTexture,G,ae+an),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ht.get(P).__webglTexture,_t,Xe+an)),L.blitFramebuffer(Dt,$t,Dt+At,$t+pt,It,ce,It+At,ce+pt,L.DEPTH_BUFFER_BIT,L.NEAREST);mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(G!==0||v.isRenderTargetTexture||Ht.has(v)){let de=Ht.get(v),dn=Ht.get(P);mt.bindFramebuffer(L.READ_FRAMEBUFFER,C),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,B);for(let pi=0;pi<St;pi++)Is?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,de.__webglTexture,G,ae+pi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,de.__webglTexture,G),hr?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,dn.__webglTexture,_t,Xe+pi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,dn.__webglTexture,_t),G!==0?L.blitFramebuffer(Dt,$t,Dt+At,$t+pt,It,ce,It+At,ce+pt,L.COLOR_BUFFER_BIT,L.NEAREST):hr?L.copyTexSubImage3D(Pt,_t,It,ce,Xe+pi,Dt,$t,At,pt):L.copyTexSubImage2D(Pt,_t,It,ce,Dt,$t,At,pt);mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else hr?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(Pt,_t,It,ce,Xe,At,pt,St,be,gn,Ee.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(Pt,_t,It,ce,Xe,At,pt,St,be,Ee.data):L.texSubImage3D(Pt,_t,It,ce,Xe,At,pt,St,be,gn,Ee):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,_t,It,ce,At,pt,be,gn,Ee.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,_t,It,ce,Ee.width,Ee.height,be,Ee.data):L.texSubImage2D(L.TEXTURE_2D,_t,It,ce,At,pt,be,gn,Ee);mt.pixelStorei(L.UNPACK_ROW_LENGTH,An),mt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ge),mt.pixelStorei(L.UNPACK_SKIP_PIXELS,lr),mt.pixelStorei(L.UNPACK_SKIP_ROWS,_n),mt.pixelStorei(L.UNPACK_SKIP_IMAGES,ol),_t===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&L.generateMipmap(Pt),mt.unbindTexture()},this.initRenderTarget=function(v){Ht.get(v).__webglFramebuffer===void 0&&Zt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Zt.setTextureCube(v,0):v.isData3DTexture?Zt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Zt.setTexture2DArray(v,0):Zt.setTexture2D(v,0),mt.unbindTexture()},this.resetState=function(){V=0,F=0,et=null,mt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),n.unpackColorSpace=le._getUnpackColorSpace()}};function e_(e){let t=new si,n=new si;t.add(n),e.add(t);let i=new sc(16775418,8922707,1.96);e.add(i);let s=new wo(16772829,2.38);s.position.set(3,6,5),e.add(s);let r=new wo(16760009,3.1);r.position.set(-3,3,-4),e.add(r);let o=new ac(16765918,0,2.2);t.add(o),o.position.y=.46;let a=(p,M=.14,w=.37)=>new nc({color:p,metalness:M,roughness:w,side:ai}),c=a(14831756),l=a(13118311),h=a(16760268,.35,.24),d=a(16770236,.46,.2),u=a(16742059,.31,.32);function f(p,M,w,y=0,A=0,E=0){let _=new ri(M,w);return p.add(_),_.position.set(y,A,E),_}function m(p,M,w,y,A,E,_,b){return f(p,new Bs(A,E,_),b,M,w,y)}m(t,0,-.314,0,1,.052,1,l),m(t,0,-.257,0,.95,.015,.95,new xo({color:16767694}));for(let p of[-1,1]){m(t,0,0,.479*p,1,.65,.042,c),m(t,.479*p,0,0,.042,.65,.917,c),m(t,0,0,.504*p,.163,.65,.012,h),m(t,.504*p,0,0,.012,.65,.163,h);for(let M of[.326,-.31])m(t,0,M,.485*p,1.02,.018,.052,d),m(t,.485*p,M,0,.052,.018,1.02,d);for(let M of[.071,-.071])m(t,M,0,.512*p,.008,.65,.004,d),m(t,.512*p,0,M,.004,.65,.008,d)}n.position.y=.38,m(n,0,0,0,1.075,.17,1.075,u),m(n,0,-.072,0,1.084,.018,1.084,d),m(n,0,0,0,.175,.188,1.087,h),m(n,0,0,0,1.087,.188,.175,h);function S(p,M,w){let y=new _r(p.map(U=>new D(...U))),A=[],E=[],_=[[],[]];for(let U=0;U<=36;U++){let I=U/36,N=y.getPointAt(I),z=y.getTangentAt(I),H=w?new D(-z.y,z.x,.56-.72*Math.cos(I*6.28)):new D(.94,.09,0);H.addScaledVector(z,-H.dot(z)).normalize();let C=z.clone().cross(H).normalize();for(let B=0;B<=4;B++){let V=(B-2)*.5,F=U*5+B,et=N.clone().addScaledVector(H,V*M*(.7+.3*Math.sin(I*3.14))).addScaledVector(C,.023*(1-V*V));A.push(...et.toArray()),(B===0||B===4)&&_[B/4].push(et),U&&B&&E.push(F-6,F-5,F,F-6,F,F-1)}}let b=new fn;b.setAttribute("position",new Re(A,3)),b.setIndex(E),b.computeVertexNormals(),f(n,b,h);for(let U of _)f(n,new ec(new _r(U),36,.006,4,!1),d)}for(let p of[-1,1])S([[0,.18,0],[p*.19,.375,-.06],[p*.45,.416,-.095],[p*.51,.264,-.02],[p*.34,.16,.096],[p*.16,.176,.073],[0,.19,0]],.121,!0),S([[0,.18,.02],[p*.19,.16,.22],[p*.3,.132,.49],[p*.31,.055,.582],[p*.37,-.147,.595]],.093,!1);f(n,new tc(.123,24,14),u,0,.21,.043).scale.set(1,.83,1.1);let g=new yo;return g.moveTo(0,-.1),g.bezierCurveTo(-.24,.062,-.067,.164,0,.066),g.bezierCurveTo(.067,.164,.24,.062,0,-.1),f(t,new Mo(g,{depth:.012,bevelSize:.012,bevelThickness:.012,bevelSegments:3}),d,0,.022,.531),f(t,new Mo(g,{depth:.012,bevelEnabled:!1}),u,0,.022,.561).scale.setScalar(.8),{gift:t,lid:n,light:o}}var wc=e=>document.getElementById(e),{sin:Ve,cos:_s,PI:Ar,random:ie}=Math,Mu=2*Ar,Rr=()=>ie()-.5,wi=(e,t,n)=>{let i=Math.min(1,Math.max(0,(n-e)/(t-e)));return i*i*(3-2*i)},Tr=matchMedia("(prefers-reduced-motion:reduce)").matches,Tc=matchMedia("(pointer:coarse)").matches,Mn=document.body.dataset.sky==="comet",Hi=new Da,Er=new yn(34,1,.1,90);Er.position.z=14;var Mc=new hu({antialias:!0,alpha:!0,powerPreference:"high-performance"});wc("world").append(Mc.domElement);var{gift:wr,lid:n_,light:iw}=e_(Hi);if(Mn){let e=new Map([[14831756,6906073],[13118311,3747963],[16760268,11857151],[16742059,9995007],[16770236,14933247],[16767694,10668543],[16765918,9690367]]);Hi.traverse(t=>{let n=t.material?.color||t.color,i=n&&e.get(n.getHex());i&&n.setHex(i)})}var Zs={value:0},Ln={value:0},vs={value:1},xs={value:1},ep={value:0},vu={value:0},qs={value:0},Lo={value:0},Qf={value:0},Ec={value:0},gu={value:new D},fu={value:new D},a_={transparent:!0,depthWrite:!1,depthTest:!1,blending:hc};function Js(e,t,n,i,s=0){let r=new fn;for(let[a,[c,l]]of Object.entries(e))r.setAttribute(a,new Re(c,l));let o=new ka(r,new oi({...a_,premultipliedAlpha:!0,depthTest:s!==-3,uniforms:t,vertexShader:n,fragmentShader:i}));return o.frustumCulled=!1,o.renderOrder=s,Hi.add(o),o}var Cr=`
  const float PI=3.14159265,TAU=6.2831853;
  mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  vec2 heart(float a){
    float s=sin(a);
    return vec2(s*s*s,(13.*cos(a)-5.*cos(2.*a)-2.*cos(3.*a)-cos(4.*a))/16.+.13);
  }
`,$s=`
  const bool winter=${Mn?"true":"false"};
  varying vec3 tint;varying float kind,angle;
  void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float r=length(p);
    if(r>1.)discard;
    vec3 c=tint*(.65*pow(1.-r,3.)+1.1*exp(-18.*r*r));
    if(kind>6.5){
      // Fold the fragment into a single petal or a branched crystal arm.
      float n=winter?6.:5.;
      float sector=6.2831853/n;
      float a=abs(mod(atan(p.y,p.x)+angle+.5*sector,sector)-.5*sector);
      vec2 v=r*vec2(cos(a),sin(a));
      if(winter){
        float arm=min(v.y,abs(v.x-.32-v.y)*.72+.9*max(0.,v.y-.20));
        arm=min(arm,abs(v.x-.58-v.y)*.72+max(0.,v.y-.13));
        c=tint*(1.-smoothstep(.022,.079,arm))*(1.-smoothstep(.74,.86,r));
      }else{
        float edge=length((v-vec2(.435,0.))*vec2(2.53,4.05))+.23*exp(-v.y*36.);
        c=tint*(1.-smoothstep(.88,1.05,edge))*(.75+.42*v.x);
        c+=tint*.38*exp(-abs(edge-.89)*10.);
      }
      c+=vec3(1.,.86,.57)*length(tint)*1.7*exp(-57.*r*r)+tint*.26*exp(-3.*r*r);
    }else if(kind>5.5){c=tint*pow(1.-r,3.6);}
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
        vec2 h=p*1.86;h.y+=.42*sqrt(abs(h.x))-.07;
        float d=length(h);
        float inside=1.-smoothstep(.955,1.04,d);
        float rim=exp(-abs(d-.92)*11.);
        float glint=exp(-320.*dot(p+vec2(.22,.26),p+vec2(.22,.26)));
        c=tint*((.95-.54*p.y-.54*p.x)*inside+.72*rim+.26*exp(-r*r*2.));
        c+=vec3(1.,.74,.79)*glint*min(1.,tint.r*1.8);
      }else{
        float d=length(p*vec2(1.4,4.7));
        c=tint*((1.-smoothstep(.27,1.,d))+.18*exp(-r*r*4.));
      }
    }
    if(winter){
      // Cyan frost on pale branches, violet on rose gems.
      c=vec3(.46*c.r+.38*c.g,.09*c.r+.76*c.g+.21*c.b,.97*c.r+.32*c.b);
    }
    gl_FragColor=vec4(c,0.);
  }`;function c_(e){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d");return n.translate(128,128),e(n),new Ga(t)}var sw=c_(e=>{let t=e.createRadialGradient(0,0,0,0,0,128);for(let[n,i]of[[0,1],[.06,.84],[.18,.42],[.39,.16],[.68,.04],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+i+")");e.fillStyle=t,e.fillRect(-128,-128,256,256)});function ys(e,t,n,i,s=0,r=sw){let o=new Oa(new _o({...a_,color:t,map:r,opacity:s}));return o.scale.set(n,i,1),e.add(o),o}var rw=ys(Hi,Mn?7362303:16734381,5.8,6.1),l_=ys(Hi,Mn?5884671:16747142,6.5,.52);l_.position.y=-2.08;var pu=ys(Hi,Mn?8445951:16755647,2.32,2.32),i_=ys(Hi,Mn?10993407:16762074,3.8,.066),mu=ys(Hi,Mn?11181567:16742572,1.8,1.5),ow=c_(e=>{for(let t=0;t<10;t++){let n=t*Ar/5,i=(t+1)*Ar/5,s=t%2?55:122,r=t%2?122:55;e.beginPath(),e.moveTo(0,0),e.lineTo(s*Ve(n),-s*_s(n)),e.lineTo(r*Ve(i),-r*_s(i)),e.closePath(),e.fillStyle=["#fff6e3","#ffb77f","#fff3d0","#ed996b","#fff7e7","#ffcb9d","#fff4e4","#ffce7d","#fff8e7","#ffb568"][t],e.fill(),e.strokeStyle="#fff2cf",e.lineWidth=2.2,e.stroke()}}),Ys=new si;Hi.add(Ys);Ys.position.set(0,1.994,0);ys(Ys,Mn?9273087:16744522,1.43,1.43,.55);ys(Ys,Mn?12180479:16765848,2.9,.027,.87);ys(Ys,Mn?9427199:16770509,.028,1.51,.67);var aw=ys(Ys,Mn?11660543:16777215,.51,.51,1,ow),h_={value:0},u_=[],d_=[];for(let e=0;e<(Tc?1150:1990);e++)d_.push(ie(),ie(),ie());Js({position:[d_,3]},{clock:Ln,pixel:vs,shine:Lo,portrait:h_},`
  uniform float clock,pixel,shine,portrait;varying vec3 tint;varying float kind,angle;
  void main(){
    float t=position.x,q=position.y,h=position.z;
    bool flake=t<.031,star=t<.097;
    float speed=flake?.051+.09*h:star?.13+.14*h:.015+.06*h;
    float y=1.06-2.12*fract(q+clock*speed*.5);
    float x=fract(t*77.)*2.24-1.12+.058*sin(q*37.+clock*.56)+.085*y;
    float k=.51+.46*sin(t*286.+clock*(1.5+q));
    gl_Position=vec4(x,y,0.,1.);
    float size=flake?14.+17.*h:star?8.+h*h*18.:t>.94?9.+10.*h:1.4+4.*h*h;
    gl_PointSize=max(1.,size*pixel);
    tint=mix(vec3(1.,.42,.69),vec3(1.,.83,.49),fract(q*36.));
    tint*=star?(.21+.65*k)*(.57+.48*shine):t>.94?k*.34:k*.9;
    float quiet=mix(smoothstep(.04,.27,x),1.-smoothstep(-.41,-.26,y),portrait);
    tint*=1.-.94*quiet*shine;
    tint*=1.-.91*smoothstep(.74,.86,y)*smoothstep(.08,.34,abs(x));
    if(flake)tint*=vec3(.96,.78,.94)*.86;
    kind=flake?7.:star?2.:t>.94?1.:0.;
    angle=clock*(1.+q*.62)+h*6.28;
  }`,$s,-3);for(let e=0;e<(Tc?5300:9100);e++)u_.push(ie(),ie(),ie());Js({position:[u_,3]},{time:Zs,clock:Ln,pixel:vs,width:xs,ground:Qf},`
  uniform float time,clock,pixel,width,ground;
  varying vec3 tint;varying float kind,angle;
  ${Cr}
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
    tint=mix(vec3(1.,.22,.57),vec3(1.,.79,.75),s)*gain*(.57+.42*sin(orbit*7.+clock));
    kind=s>.98?1.:0.;angle=orbit;
    if(u>.74&&u<.78){kind=6.;tint*=.19;}
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    gl_PointSize=pixel*(kind>5.?35.:kind>0.?24.:2.+s*4.7);
  }`,$s,-1);var f_=[],p_=[],m_=[],g_=[];function gs(e,t,n,i,s,r,o){f_.push(e,t,n),p_.push(...i),m_.push(s,r,o,ie()*Mu),g_.push(ie(),ie(),ie())}var cw=Mn?[.94,.12,.51]:[.97,.12,.33],s_=[1,.42,.67],Do=Mn?[.91,.56,.97]:[1,.64,.72],bc=Mn?[.66,1.07,1.45]:[1,.82,.48];for(let e=0;e<17;e++){let t=(e+.6)/17,n=12+e;for(let i=0;i<n;i++){let s=i/n*Mu+e*2.4,r=(.081+1.44*t)*(.98+Rr()*.16),o=.13+t*.32+Rr()*.14;for(let h=0;h<(Tc?56:89);h++){let d=.09+.91*ie()**.62,u=Rr(),f=Rr(),m=s+.37*d+.25*u,S=r*d,g=1.85-t*3.39-o*d**1.36+.069*d**6+f*(.135+.13*t),p=f>.24||h%7===0,M=p?ie()<.12?bc:Do:ie()<.67?cw:s_;if(gs(S*_s(m),g,S*Ve(m),M,2+ie()**2*6,0,(p?.86:.52)*(.39+.66*d)),h%7===0){let w=h%2?1:-1;for(let y=0;y<4;y++){let A=S+.086*y*d*.45,E=m+.027*y*w;gs(A*_s(E),g+.015*y,A*Ve(E),M,2.1+ie()*2,0,.43)}}}let a=r*_s(s+.37),c=r*Ve(s+.37),l=1.89-3.39*t-o;gs(a,l,c,s_,42+ie()*32,6,.37),gs(a,l,c,ie()<.52?Do:bc,17+ie()*25,1,1.16),e>1&&(i+e)%8===3?gs(a*1.07,l-.04,c*1.07,ie()<.54?Do:bc,20+ie()*16,7,1.1):e>0&&(i+e)%5===0&&gs(a,l-.06,c,ie()<.67?[1,.12,.36]:[1,.44,.68],21+ie()*15,3,1.16)}}for(let e=0;e<960;e++){let t=Math.sqrt(ie()),n=ie()*Mu,i=t*(.82+ie()*.8);gs(i*_s(n),1.87-t*3.78,i*Ve(n),e%2?Do:bc,e%13===0?19:5+ie()*14,e%13===0?2:4,.45+.58*ie())}for(let e=0;e<6200;e++){let t=e/6200,n=4.12*Mu*t-.86+Rr()*.034,i=.034+1.6*t+.047*Ve(n*1.25)+Rr()*.05,s=1.923-t*3.737+.094*Ve(n+.46)+Rr()*(e%5?.057:.18);gs(i*_s(n),s,i*Ve(n),e%4?bc:Do,e%81?2.9+ie()*4:29,e%81?5:1,.88),e%8===0&&gs(i*_s(n),s,i*Ve(n),Do,32+ie()*25,6,.195)}Js({position:[f_,3],dye:[p_,3],trait:[m_,4],seed:[g_,3]},{time:Zs,clock:Ln,pixel:vs,width:xs,spin:ep,tilt:vu,love:qs,twinkle:Ec},`
 uniform float time,clock,pixel,width,spin,tilt,love,twinkle;
 attribute vec3 dye,seed;attribute vec4 trait;
 varying vec3 tint;varying float kind,angle;
 ${Cr}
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
   float beat=pow(max(0.,cos(clock*3.42)),14.);
   float a=phase+.072*sin(clock+s);
   vec2 rim=heart(a)*min(1.8,1.89*width)*(.32+.68*sqrt(1.-pow(2.*s-1.,2.)));
   vec3 heartPos=vec3(rim,(s-.5)*1.63);
   heartPos.xz=rot(.35*sin(.8*clock)+tilt)*heartPos.xz;
   p=mix(p,heartPos*(1.+.065*beat),love);
   kind=trait.y;
   float wave=.64+.36*sin(phase*16.+clock*(1.35+s*2.4));
   float light=.24+.71*smoothstep(-.48,.59,p.z);
   float size=trait.x;
   angle=phase+clock*.53;
   if(kind==4.){
     angle=atan(p.y*.18,abs(p.x)+.06)*sign(p.x)+phase*.42+.37*sin(clock+phase);
   }
   if(kind==7.)angle=.45*sin(phase+clock*.75)+phase;
   if(kind==3.)angle=.25*sin(clock*1.62+phase);
   if(kind==5.){
     light*=.61+.6*pow(max(0.,cos(h*12.+clock*2.9)),15.);
     light*=.37+.78*smoothstep(-.4,.36,p.z);
     kind=0.;
   }
   if(kind==1.)size*=wave;
   if(kind==6.)light*=smoothstep(.35,.93,birth)*(1.-.65*love);
   if(love>.0)size*=1.-love*.32;
   float reveal=smoothstep(-.74,.02,age);
   tint=mix(dye,vec3(1.,.056,.27)+vec3(.0,.51,.23)*q,love)*light*trait.z*wave;
   tint*=reveal*(1.+fly*.75+twinkle*.5)*(1.-.36*smoothstep(.45,.92,h)*(1.-love));
   vec4 view=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*view;
   gl_PointSize=max(1.,pixel*size*(14./-view.z)*(.47+.53*birth));
 }`,$s);var __=[],r_=Tc?2200:3200;for(let e=0;e<2;e++)for(let t=0;t<r_;t++)__.push(t/r_,e,ie());var lw=Js({position:[__,3]},{time:Zs,clock:Ln,pixel:vs,width:xs,spin:ep,tilt:vu,love:qs,twinkle:Ec},`
 uniform float time,clock,pixel,width,spin,tilt,love,twinkle;
 varying vec3 tint;varying float kind,angle;
 ${Cr}
 const bool planet=${Mn?"true":"false"};
 void main(){
   float t=position.x,j=position.y,q=position.z;
   float u=fract(t+clock*(planet?.125:.069)+j*.5);
   float f=(j-.5)*2.;
   float a=(planet?1.:2.64)*TAU*t+spin*.73;
   float r=planet?1.88+j*.1:.224+1.52*t;
   float y=planet?-.41+j*.28:1.73-3.54*t+.088*sin(a*3.)+.064*f;
   float glitter=pow(q,7.);
   r+=.011*sin(t*142.+clock*2.)+glitter*.048;
   vec3 p=vec3(r*cos(a),y,r*sin(a));
   if(planet){
     p.y+=p.x*(.44-.108*j+.068*sin(clock*.53))+.24*p.z;
     p.xz*=.95;
   }
   p.xz*=width;
   p.yz=rot(.065+tilt*.75)*p.yz;
   p.y+=.016*sin(clock*1.7+a*4.)+glitter*(q-.55)*.12;
   float draw=smoothstep(5.92,8.08,time);
   float reveal=1.-smoothstep(draw-.028,draw+.028,t);
   float d=fract((1.-u)*2.);
   float hot=exp(-14.*d);
   float gleam=pow(.5+.5*cos(t*TAU*38.+clock*1.7+j),80.);
   float k=.55+.45*sin(t*498.+clock*2.);
   vec2 ring=heart(TAU*t)*min(1.87,1.924*width)*(1.05+.055*f);
   vec3 h=vec3(ring,.23*cos(a+clock));
   h.xy=rot(f*.115*sin(clock*1.42))*h.xy;
   p=mix(p,h,love);
   float z=mix(.14+.84*smoothstep(-.25,.65,p.z),.76,love);
   float energy=.19+.41*k+hot*.67;
   kind=0.;float size=3.55;
   if(glitter>.57){size=7.+6.*k;energy*=.53;}
   if(gleam>.82){kind=1.;size=14.+22.*hot+8.*k;energy*=1.29;}
   if(d<.001){kind=planet?2.:7.;size=35.;energy=1.07;}
   angle=clock*.71+f*t*TAU;
   vec3 c=planet?mix(vec3(.74,1.02,1.42),vec3(1.,.24,.77),j):mix(vec3(1.,.83,.36),vec3(1.,.40,.15),j);
   tint=c*(z*energy*reveal*(1.+.6*twinkle)*smoothstep(5.8,6.16,time));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   gl_PointSize=max(1.,pixel*size);
 }`,$s,1),x_=[];for(let e=0;e<7;e++)for(let t=0;t<122;t++)x_.push(t/122,e,ie());var hw=Js({position:[x_,3]},{time:Zs,clock:Ln,pixel:vs,width:xs,love:qs},`
 uniform float time,clock,pixel,width,love;
 varying vec3 tint;varying float kind,angle;
 ${Cr}
 const bool sky=${Mn?"true":"false"};
 void main(){
   float tail=position.x,i=position.y,q=position.z;
   float seed=fract(i*.618);
   float t=fract(clock*(sky?.145+.03*seed:.097)+i*.309);
   float v=t-tail*(sky?.16:.093);
   float fade=smoothstep(.03,.14,v)*(1.-smoothstep(.52,.69,v));
   float side=mod(i,2.)*2.-1.;
   vec3 p;
   if(sky){
     p=vec3(-1.08+4.1*seed-5.8*v,2.87-seed*1.09-3.97*v,-1.86);
   }else{
     float a=v*5.23+seed;
     p=vec3(side*(1.33+.53*sin(a)),2.45-6.76*v+.15*sin(a*3.),.58+.84*cos(a));
   }
   p.x*=width;
   p.xy+=vec2(sin(i*97.+q*26.),cos(q*58.))*tail*.062;
   float glint=1.-smoothstep(.0,.98,tail);
   tint=(sky?vec3(.71,1.,1.43):vec3(1.,.49,.24))*fade*glint*(sky?.19+.54*q:.09+.30*q)*(1.-.7*love);
   kind=tail==0.?(sky?1.:7.):0.;
   if(tail==0.)tint*=4.;
   angle=clock*1.5+i;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   gl_PointSize=max(1.,pixel*(tail==0.?34.:2.5+4.*glint));
 }`,$s,-2);hw.visible=!Tr;var v_=[],np=[];for(let e=0;e<3400;e++)v_.push(ie(),ie(),ie());for(let e=0;e<1550;e++)np.push(ie(),ie(),ie());var uw=`
  vec3 path(float u){
    float sweep=sin(u*PI);
    vec3 v=mix(source,vec3(0.,1.994,0.),u);
    v.x+=width*sweep*(.71+1.43*sin(u*7.87+.64));
    v.z+=sweep*(1.42+.37*sin(u*5.7));
    return v;
  }
`,dw=Js({position:[v_,3]},{clock:Ln,time:Zs,pixel:vs,source:gu,width:xs,shine:Lo},`
 uniform vec3 source;
 uniform float clock,time,pixel,width,shine;
 varying vec3 tint;varying float kind,angle;
 ${Cr}
 ${uw}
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
   tint=mix(vec3(1.,.21,.57),vec3(1.,.89,.49),s)*gain;
   kind=v>.988?1.:0.;angle=a;
   if(v<.09){kind=6.;tint*=.38;}
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   gl_PointSize=pixel*(kind>5.?38.:kind>0.?32.:3.+s*4.6);
 }`,$s,2),fw=Js({position:[np,3]},{clock:Ln,time:Zs,pixel:vs,shine:Lo,love:qs,twinkle:Ec},`
 uniform float clock,time,pixel,shine,love,twinkle;
 varying vec3 tint;varying float kind,angle;
 ${Cr}
 void main(){
   float t=position.x,s=position.y,q=position.z;
   float side=step(.5,q)*2.-1.;
   float a=(1.-t)*PI*side;
   vec2 h=heart(a)*vec2(.46,.424);
   h*=1.+.043*sin(clock*2.65);
   h+=vec2(s-.5,q-.5)*(.043+.11*pow(s,14.));
   h.y+=2.071;
   vec3 p=vec3(h,s*.1);
   float glow=smoothstep(7.08,8.38,time);
   float head=exp(-abs(t-glow)*27.);
   tint=mix(vec3(1.,.15,.45),vec3(1.,.8,.8),s)*(.35+.29*head);
   tint*=smoothstep(t-.025,t+.035,glow)*shine*(1.-love);
   kind=s>.976?1.:0.;angle=a+clock*.46;
   if(s<.16){kind=6.;tint*=.36;}
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   gl_PointSize=pixel*(kind>5.?27.:kind>0.?16.:4.+2.*s);
 }`,$s,1),pw=Js({position:[np,3]},{time:Zs,clock:Ln,pixel:vs,twinkle:Ec,width:xs},`
 uniform float time,clock,pixel,twinkle,width;
 varying vec3 tint;varying float kind,angle;
 ${Cr}
 void main(){
   float t=position.x,s=position.y,q=position.z;
   float u=clamp((time-7.14-.38*s)/2.21,0.,1.);
   float a=t*TAU;
   float r=(1.-pow(1.-u,3.))*(.56+2.6*q);
   vec3 p=vec3(cos(a)*r*width,1.99+sin(a)*r*.75-1.48*u*u,(s-.5)*r);
   kind=s>.986?3.:s>.926?2.:0.;angle=.48*sin(a+clock*2.);
   tint=mix(vec3(1.,.13,.42),vec3(1.,.76,.61),q)*smoothstep(.0,.1,u)*(1.-smoothstep(.28,1.,u));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   gl_PointSize=pixel*(kind>2.5?26.:kind>1.5?15.:4.);
 }`,$s,2),Kf=new D,tp=!1,o_=!1,_u=0,No=0,jf=0,yu=0,xu=0,Su=0,ip=0,bu=0,sp=-30,Ti,Ei,Xs,y_;function wu(){Ti=innerWidth,Ei=innerHeight,Mc.setPixelRatio(Math.min(devicePixelRatio,Tc?1.65:1.85)),Mc.setSize(Ti,Ei),Xs=wc("frame").getBoundingClientRect(),y_=Mc.getPixelRatio(),h_.value=Ei>=Ti?1:0}wu();window.addEventListener("resize",wu);window.ResizeObserver&&new ResizeObserver(wu).observe(wc("frame"));function S_(){No=0,tp=!1,sp=-30,yu=xu=Su=ip=0,bu=qs.value=0,document.body.classList.add("opening"),document.body.classList.remove("focus"),wu()}function Tu(){No<11&&(No=11)}function M_(e,t){yu+=e*.012,Su=Math.max(-.28,Math.min(.26,Su+t*.003))}function b_(e){ip=e*2.2}function Eu(e){Tu(),bu=+e,sp=_u}function w_(){Eu(!bu)}function T_(e){requestAnimationFrame(T_);let t=jf?Math.min(.09,(e-jf)/1e3):0;if(jf=e,document.hidden)return;_u+=t,No=Tr?12:No+t;let n=Zs.value=No,i=wi(1.13,4.92,n),s=wi(5.52,8.5,n);Ln.value=Tr?0:_u,Tr||(yu+=t*.168),xu+=(yu+ip-xu)*Math.min(1,t*8),ep.value=xu,vu.value+=(Su-vu.value)*Math.min(1,t*7),qs.value+=(bu-qs.value)*(Tr?1:Math.min(1,t*3.4)),Ec.value=Tr?0:Math.max(0,1-(_u-sp)*1.47),Qf.value=wi(3.5,6.4,n),Lo.value=wi(6.9,7.34,n);let r=Math.min(Ei/5.26,Ti/4.38),o=Math.min(Xs.height/5.06,Xs.width/3.17),a=r+(o-r)*s,c=Ti*.5+(Xs.x+Xs.width*.5-Ti*.5)*s,l=Ei*.5+(Xs.y+Xs.height*.5-Ei*.5)*s;xs.value=Math.min(1.18,(Ti*(1-s)+s*Xs.width)/a/4.52),vs.value=Math.max(.54,Math.min(1.65,a/134))*y_,Er.fov=2*Math.atan(Ei/(28*a))*180/Ar,Er.setViewOffset(Ti,Ei,Ti*.5-c,Ei*.5-l,Ti,Ei),Er.updateProjectionMatrix();let h=wi(1.39,2.22,n),d=wi(7.1,8.55,n),u=h-d,f=Ve(Ar*wi(1.12,1.99,n));wr.scale.setScalar((1.39-.64*i)*(.8+.2*wi(-.3,.82,n))*(1+.037*f)),wr.position.set(-1.31*xs.value*i,-.36-1.475*i+.15*f+.036*Ve(Ln.value*2.1),.87),wr.rotation.set(.24-.074*i,-.42+.17*_s(Ln.value*1.6)-.24*i,-.042*f),n_.position.set(-.41*u,.38+u*(.67+.061*Ve(Ln.value*3.5)),-.53*u),n_.rotation.set(-.66*u,.11*u,.59*u+.036*f*Ve(n*23)),iw.intensity=u*2.4,mu.position.copy(wr.position),mu.position.y+=.36*wr.scale.x,mu.material.opacity=.93*u,gu.value.copy(mu.position),gu.value.z+=.29,Er.updateMatrixWorld(),Kf.copy(wr.position).project(Er);let m=wc("gift"),S=a*wr.scale.x*1.38;m.style.cssText="left:"+(Kf.x+1)*Ti*.5+"px;top:"+(1-Kf.y)*Ei*.5+"px;width:"+S+"px;height:"+S+"px";let g=wi(2.02,7.27,n),p=Ve(g*Ar);fu.value.lerpVectors(gu.value,Ys.position,g),fu.value.x+=xs.value*p*(.71+1.43*Ve(g*7.87+.64)),fu.value.z+=p*(1.42+.37*Ve(g*5.7)),pu.position.copy(fu.value),i_.position.copy(pu.position);let M=Ve(Ar*wi(6.94,7.96,n));pu.material.opacity=u*(.82+.17*Ve(Ln.value*7.2))+M*1.55,i_.material.opacity=u*.56+M,pu.scale.setScalar(1.72+2.62*M),lw.visible=n>5.8,dw.visible=n>1.72&&n<7.9,fw.visible=n>7.05,pw.visible=n>7.13&&n<9.8&&!Tr,Ys.scale.setScalar(Lo.value*(1+.46*M+.04*Ve(Ln.value*2.95))*(1-qs.value)),aw.material.rotation=-1.14*(1-Lo.value)+.045*Ve(Ln.value*2),rw.material.opacity=.54*Qf.value,l_.material.opacity=.75*wi(2.7,4.4,n),!tp&&n>=8.12&&(tp=!0,document.body.classList.remove("opening")),Mc.render(Hi,Er),o_||(wc("loading").hidden=!0,o_=!0)}requestAnimationFrame(T_);var zo=typeof self<"u"?self:{};function H1(e,t){t:{for(var n=["CLOSURE_FLAGS"],i=zo,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break t}n=i}return(e=n&&n[e])!=null?e:t}function Ir(){throw Error("Invalid UTF8")}function E_(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}var Au,rp,mw=typeof TextDecoder<"u",A_,gw=typeof TextEncoder<"u";function W1(e){if(gw)e=(A_||(A_=new TextEncoder)).encode(e);else{let n=0,i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(t<128)i[n++]=t;else{if(t<2048)i[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<e.length){let r=e.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}function X1(e){zo.setTimeout((()=>{throw e}),0)}var pp,_w=H1(610401301,!1),R_=H1(748402147,!0);function C_(){var e=zo.navigator;return e&&(e=e.userAgent)?e:""}var I_=zo.navigator;function Xu(e){return Xu[" "](e),e}pp=I_&&I_.userAgentData||null,Xu[" "]=function(){};var q1={},Cc=null;function xw(e){let t=e.length,n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);let i=new Uint8Array(n),s=0;return(function(r,o){function a(l){for(;c<r.length;){let h=r.charAt(c++),d=Cc[h];if(d!=null)return d;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return l}Y1();let c=0;for(;;){let l=a(-1),h=a(0),d=a(64),u=a(64);if(u===64&&l===-1)break;o(l<<2|h>>4),d!=64&&(o(h<<4&240|d>>2),u!=64&&o(d<<6&192|u))}})(e,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function Y1(){if(!Cc){Cc={};var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=e.concat(t[n].split(""));q1[n]=i;for(let s=0;s<i.length;s++){let r=i[s];Cc[r]===void 0&&(Cc[r]=s)}}}}var vw=typeof Uint8Array<"u",Z1=!(!(_w&&pp&&pp.brands.length>0)&&(C_().indexOf("Trident")!=-1||C_().indexOf("MSIE")!=-1))&&typeof btoa=="function",P_=/[-_.]/g,yw={"-":"+",_:"/",".":"="};function Sw(e){return yw[e]||""}function J1(e){if(!Z1)return xw(e);e=P_.test(e)?e.replace(P_,Sw):e,e=atob(e);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Fp(e){return vw&&e!=null&&e instanceof Uint8Array}var Go={};function kr(){return L_||(L_=new Zi(null,Go))}function Op(e){$1(Go);var t=e.g;return(t=t==null||Fp(t)?t:typeof t=="string"?J1(t):null)==null?t:e.g=t}var Zi=class{h(){return new Uint8Array(Op(this)||0)}constructor(e,t){if($1(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}},L_,D_;function $1(e){if(e!==Go)throw Error("illegal external caller")}function K1(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function mp(e){return K1(e=Error(e),"warning"),e}function Vo(e,t){if(e!=null){var n=D_??(D_={}),i=n[e]||0;i>=t||(n[e]=i+1,K1(e=Error(),"incident"),X1(e))}}function jo(){return typeof BigInt=="function"}var Qo=typeof Symbol=="function"&&typeof Symbol()=="symbol";function $i(e,t,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&e?Symbol.for(e):e!=null?Symbol(e):Symbol():t}var Mw=$i("jas",void 0,!0),N_=$i(void 0,"0di"),Ac=$i(void 0,"1oa"),Zn=$i(void 0,Symbol()),bw=$i(void 0,"0ub"),ww=$i(void 0,"0ubs"),gp=$i(void 0,"0ubsb"),Tw=$i(void 0,"0actk"),Ho=$i("m_m","Pa",!0),U_=$i(),j1={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},Q1=Object.defineProperties,Ft=Qo?Mw:"Ga",Vr,F_=[];function Gc(e,t){Qo||Ft in e||Q1(e,j1),e[Ft]|=t}function rn(e,t){Qo||Ft in e||Q1(e,j1),e[Ft]=t}function Vc(e){return Gc(e,34),e}function Fc(e){return Gc(e,8192),e}rn(F_,7),Vr=Object.freeze(F_);var Wo={};function $n(e,t){return t===void 0?e.h!==zr&&!!(2&(0|e.v[Ft])):!!(2&t)&&e.h!==zr}var zr={};function Bp(e,t){if(e!=null){if(typeof e=="string")e=e?new Zi(e,Go):kr();else if(e.constructor!==Zi)if(Fp(e))e=e.length?new Zi(new Uint8Array(e),Go):kr();else{if(!t)throw Error();e=void 0}}return e}var Ou=class{constructor(t,n,i){this.g=t,this.h=n,this.l=i}next(){let t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}},Ew=Object.freeze({});function tx(e,t,n){let i=128&t?0:-1,s=e.length;var r;(r=!!s)&&(r=(r=e[s-1])!=null&&typeof r=="object"&&r.constructor===Object);let o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)n(t-i,e[t]);if(r){e=e[s-1];for(let a in e)!isNaN(a)&&n(+a,e[a])}}var ex={};function ta(e){return 128&e?ex:void 0}function qu(e){return e.Na=!0,e}var Aw=qu((e=>typeof e=="number")),O_=qu((e=>typeof e=="string")),Rw=qu((e=>typeof e=="boolean")),Yu=typeof zo.BigInt=="function"&&typeof zo.BigInt(0)=="bigint";function Jn(e){var t=e;if(O_(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(Aw(t)&&!Number.isSafeInteger(t))throw Error(String(t));return Yu?BigInt(e):e=Rw(e)?e?"1":"0":O_(e)?e.trim()||"0":String(e)}var _p=qu((e=>Yu?e>=Iw&&e<=Lw:e[0]==="-"?B_(e,Cw):B_(e,Pw))),Cw=Number.MIN_SAFE_INTEGER.toString(),Iw=Yu?BigInt(Number.MIN_SAFE_INTEGER):void 0,Pw=Number.MAX_SAFE_INTEGER.toString(),Lw=Yu?BigInt(Number.MAX_SAFE_INTEGER):void 0;function B_(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){let i=e[n],s=t[n];if(i>s)return!1;if(i<s)return!0}}var Dw=typeof Uint8Array.prototype.slice=="function",k_,Ue=0,Ye=0;function z_(e){let t=e>>>0;Ue=t,Ye=(e-t)/4294967296>>>0}function Xo(e){if(e<0){z_(-e);let[t,n]=Gp(Ue,Ye);Ue=t>>>0,Ye=n>>>0}else z_(e)}function kp(e){let t=k_||(k_=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+e,!0),Ye=0,Ue=t.getUint32(0,!0)}function nx(e,t){let n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:Oc(e,t)}function Nw(e,t){return Jn(jo()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(e>>>0)):Oc(e,t))}function ix(e,t){return jo()?Jn(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(e)))):Jn(zp(e,t))}function Oc(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=""+(4294967296*t+e);else jo()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+G_(n)+G_(e));return n}function G_(e){return e=String(e),"0000000".slice(e.length)+e}function zp(e,t){if(2147483648&t)if(jo())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{let[n,i]=Gp(e,t);e="-"+Oc(n,i)}else e=Oc(e,t);return e}function Zu(e){if(e.length<16)Xo(Number(e));else if(jo())e=BigInt(e),Ue=Number(e&BigInt(4294967295))>>>0,Ye=Number(e>>BigInt(32)&BigInt(4294967295));else{let t=+(e[0]==="-");Ye=Ue=0;let n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){let r=Number(e.slice(i,s));Ye*=1e6,Ue=1e6*Ue+r,Ue>=4294967296&&(Ye+=Math.trunc(Ue/4294967296),Ye>>>=0,Ue>>>=0)}if(t){let[i,s]=Gp(Ue,Ye);Ue=i,Ye=s}}}function Gp(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function Ai(e){return Array.prototype.slice.call(e)}var Hc=typeof BigInt=="function"?BigInt.asIntN:void 0,Uw=typeof BigInt=="function"?BigInt.asUintN:void 0,Gr=Number.isSafeInteger,Ju=Number.isFinite,qo=Math.trunc,Fw=Jn(0);function Ic(e){if(e!=null&&typeof e!="number")throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);return e}function Yi(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function Bc(e){if(e!=null&&typeof e!="boolean"){var t=typeof e;throw Error(`Expected boolean but got ${t!="object"?t:e?Array.isArray(e)?"array":t:"null"}: ${e}`)}return e}function sx(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}var Ow=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Wc(e){switch(typeof e){case"bigint":return!0;case"number":return Ju(e);case"string":return Ow.test(e);default:return!1}}function ea(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return Ju(e)?0|e:void 0}function rx(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return Ju(e)?e>>>0:void 0}function ox(e){let t=e.length;return(e[0]==="-"?t<20||t===20&&e<="-9223372036854775808":t<19||t===19&&e<="9223372036854775807")?e:(Zu(e),zp(Ue,Ye))}function Vp(e){if(e=qo(e),!Gr(e)){Xo(e);var t=Ue,n=Ye;(e=2147483648&n)&&(n=~n>>>0,(t=1+~t>>>0)==0&&(n=n+1>>>0)),e=typeof(t=nx(t,n))=="number"?e?-t:t:e?"-"+t:t}return e}function ax(e){var t=qo(Number(e));return Gr(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),ox(e))}function cx(e){var t=qo(Number(e));return Gr(t)?Jn(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),jo()?Jn(Hc(64,BigInt(e))):Jn(ox(e)))}function lx(e){return Gr(e)?e=Jn(Vp(e)):(e=qo(e),Gr(e)?e=String(e):(Xo(e),e=zp(Ue,Ye)),e=Jn(e)),e}function Bu(e){let t=typeof e;return e==null?e:t==="bigint"?Jn(Hc(64,e)):Wc(e)?t==="string"?cx(e):lx(e):void 0}function hx(e){if(typeof e!="string")throw Error();return e}function Xc(e){if(e!=null&&typeof e!="string")throw Error();return e}function mn(e){return e==null||typeof e=="string"?e:void 0}function Hp(e,t,n,i){return e!=null&&e[Ho]===Wo?e:Array.isArray(e)?((i=(n=0|e[Ft])|32&i|2&i)!==n&&rn(e,i),new t(e)):(n?2&i?((e=t[N_])||(Vc((e=new t).v),e=t[N_]=e),t=e):t=new t:t=void 0,t)}function Bw(e,t,n){if(t)t:{if(!Wc(t=e))throw mp("int64");switch(typeof t){case"string":t=cx(t);break t;case"bigint":t=Jn(Hc(64,t));break t;default:t=lx(t)}}else t=Bu(e);return(e=t)==null?n?Fw:void 0:e}var kw={},zw=(function(){try{return Xu(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),Lc=class{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}},Gw=zw?(Object.setPrototypeOf(Lc.prototype,Map.prototype),Object.defineProperties(Lc.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Lc):class extends Map{constructor(){super()}};function V_(e){return e}function op(e){if(2&e.J)throw Error("Cannot mutate an immutable Map")}var bs=class extends Gw{constructor(e,t,n=V_,i=V_){super(),this.J=0|e[Ft],this.K=t,this.S=n,this.fa=this.K?Vw:i;for(let s=0;s<e.length;s++){let r=e[s],o=n(r[0],!1,!0),a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(e){return Fc(Array.from(super.entries(),e))}clear(){op(this),super.clear()}delete(e){return op(this),super.delete(this.S(e,!0,!1))}entries(){if(this.K){var e=super.keys();e=new Ou(e,Hw,this)}else e=super.entries();return e}values(){if(this.K){var e=super.keys();e=new Ou(e,bs.prototype.get,this)}else e=super.values();return e}forEach(e,t){this.K?super.forEach(((n,i,s)=>{e.call(t,s.get(i),i,s)})):super.forEach(e,t)}set(e,t){return op(this),(e=this.S(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(e){let t=this.S(e[0],!1,!0);e=e[1],e=this.K?e===void 0?null:e:this.fa(e,!1,!0,void 0,!1,this.J),super.set(t,e)}has(e){return super.has(this.S(e,!1,!1))}get(e){e=this.S(e,!1,!1);let t=super.get(e);if(t!==void 0){var n=this.K;return n?((n=this.fa(t,!1,!0,n,this.ra,this.J))!==t&&super.set(e,n),n):t}}[Symbol.iterator](){return this.entries()}};function Vw(e,t,n,i,s,r){return e=Hp(e,i,n,r),s&&(e=Xp(e)),e}function Hw(e){return[e,this.get(e)]}var H_;function W_(){return H_||(H_=new bs(Vc([]),void 0,void 0,void 0,kw))}function $u(e){return Zn?e[Zn]:void 0}function ku(e,t){for(let n in e)!isNaN(n)&&t(e,+n,e[n])}bs.prototype.toJSON=void 0;var xp=class{},Ww={Ka:!0};function Xw(e,t){t<100||Vo(ww,1)}function Ku(e,t,n,i){let s=i!==void 0;i=!!i;var r,o=Zn;!s&&Qo&&o&&(r=e[o])&&ku(r,Xw),o=[];var a=e.length;let c;r=4294967295;let l=!1,h=!!(64&t),d=h?128&t?0:-1:void 0;1&t||(c=a&&e[a-1],c!=null&&typeof c=="object"&&c.constructor===Object?r=--a:c=void 0,!h||128&t||s||(l=!0,r=r-d+d)),t=void 0;for(var u=0;u<a;u++){let f=e[u];if(f!=null&&(f=n(f,i))!=null)if(h&&u>=r){let m=u-d;(t??(t={}))[m]=f}else o[u]=f}if(c)for(let f in c){if((a=c[f])==null||(a=n(a,i))==null)continue;let m;u=+f,h&&!Number.isNaN(u)&&(m=u+d)<r?o[m]=a:(t??(t={}))[f]=a}return t&&(l?o.push(t):o[r]=t),s&&Zn&&(e=$u(e))&&e instanceof xp&&(o[Zn]=(function(f){let m=new xp;return ku(f,((S,g,p)=>{m[g]=Ai(p)})),m.da=f.da,m})(e)),o}function qw(e){return e[0]=kc(e[0]),e[1]=kc(e[1]),e}function kc(e){switch(typeof e){case"number":return Number.isFinite(e)?e:""+e;case"bigint":return _p(e)?Number(e):""+e;case"boolean":return e?1:0;case"object":if(Array.isArray(e)){var t=0|e[Ft];return e.length===0&&1&t?void 0:Ku(e,t,kc)}if(e!=null&&e[Ho]===Wo)return ux(e);if(e instanceof Zi){if((t=e.g)==null)e="";else if(typeof t=="string")e=t;else{if(Z1){for(var n="",i=0,s=t.length-10240;i<s;)n+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(n)}else{n===void 0&&(n=0),Y1(),n=q1[n],i=Array(Math.floor(t.length/3)),s=n[64]||"";let l=0,h=0;for(;l<t.length-2;l+=3){var r=t[l],o=t[l+1],a=t[l+2],c=n[r>>2];r=n[(3&r)<<4|o>>4],o=n[(15&o)<<2|a>>6],a=n[63&a],i[h++]=c+r+o+a}switch(c=0,a=s,t.length-l){case 2:a=n[(15&(c=t[l+1]))<<2]||s;case 1:t=t[l],i[h]=n[t>>2]+n[(3&t)<<4|c>>4]+a+s}t=i.join("")}e=e.g=t}return e}return e instanceof bs?e=e.size!==0?e.V(qw):void 0:void 0}return e}var X_,q_;function ux(e){return Ku(e=e.v,0|e[Ft],kc)}function Nr(e,t){return dx(e,t[0],t[1])}function dx(e,t,n,i=0){if(e==null){var s=32;n?(e=[n],s|=128):e=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(s=0|e[Ft],R_&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(R_)throw Error("carr");Vo(Tw,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&rn(e,s|i),e;if(n&&(s|=128,n!==e[0]))throw Error("mid");t:{s|=64;var r=(n=e).length;if(r){var o=r-1;let c=n[o];if(c!=null&&typeof c=="object"&&c.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in c)(r=+a)<o&&(n[r+t]=c[a],delete c[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return rn(e,64|s|i),e}function Yw(e,t){if(typeof e!="object")return e;if(Array.isArray(e)){var n=0|e[Ft];return e.length===0&&1&n?void 0:Y_(e,n,t)}if(e!=null&&e[Ho]===Wo)return Z_(e);if(e instanceof bs){if(2&(t=e.J))return e;if(!e.size)return;if(n=Vc(e.V()),e.K)for(e=0;e<n.length;e++){let i=n[e],s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[Ho]===Wo?Z_(s):Array.isArray(s)?Y_(s,0|s[Ft],!!(32&t)):void 0,i[1]=s}return n}return e instanceof Zi?e:void 0}function Y_(e,t,n){return 2&t||(!n||4096&t||16&t?e=na(e,t,!1,n&&!(16&t)):(Gc(e,34),4&t&&Object.freeze(e))),e}function Wp(e,t,n){return e=new e.constructor(t),n&&(e.h=zr),e.m=zr,e}function Z_(e){let t=e.v,n=0|t[Ft];return $n(e,n)?e:qp(e,t,n)?Wp(e,t):na(t,n)}function na(e,t,n,i){return i??(i=!!(34&t)),e=Ku(e,t,Yw,i),i=32,n&&(i|=2),rn(e,t=16769217&t|i),e}function Xp(e){let t=e.v,n=0|t[Ft];return $n(e,n)?qp(e,t,n)?Wp(e,t,!0):new e.constructor(na(t,n,!1)):e}function ia(e){if(e.h!==zr)return!1;var t=e.v;return Gc(t=na(t,0|t[Ft]),2048),e.v=t,e.h=void 0,e.m=void 0,!0}function sa(e){if(!ia(e)&&$n(e,0|e.v[Ft]))throw Error()}function Hr(e,t){t===void 0&&(t=0|e[Ft]),32&t&&!(4096&t)&&rn(e,4096|t)}function qp(e,t,n){return!!(2&n)||!(!(32&n)||4096&n)&&(rn(t,2|n),e.h=zr,!0)}var fx=Jn(0),Ks={};function Fe(e,t,n,i,s){if((t=ws(e.v,t,n,s))!==null||i&&e.m!==zr)return t}function ws(e,t,n,i){if(t===-1)return null;let s=t+(n?0:-1),r=e.length-1,o,a;if(!(r<1+(n?0:-1))){if(s>=r)if(o=e[r],o!=null&&typeof o=="object"&&o.constructor===Object)n=o[t],a=!0;else{if(s!==r)return;n=o}else n=e[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return a?o[t]=i:e[s]=i,i}return n}}function Se(e,t,n,i){sa(e),nn(e=e.v,0|e[Ft],t,n,i)}function nn(e,t,n,i,s){let r=n+(s?0:-1);var o=e.length-1;if(o>=1+(s?0:-1)&&r>=o){let a=e[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[n]=i,t}return r<=o?(e[r]=i,t):(i!==void 0&&(n>=(o=(t??(t=0|e[Ft]))>>14&1023||536870912)?i!=null&&(e[o+(s?0:-1)]={[n]:i}):e[r]=i),t)}function Lr(){return Ew===void 0?2:4}function Dr(e,t,n,i,s){let r=e.v,o=0|r[Ft];i=$n(e,o)?1:i,s=!!s||i===3,i===2&&ia(e)&&(r=e.v,o=0|r[Ft]);let a=(e=Yp(r,t))===Vr?7:0|e[Ft],c=Zp(a,o);var l=!(4&c);if(l){4&c&&(e=Ai(e),a=0,c=Fr(c,o),o=nn(r,o,t,e));let h=0,d=0;for(;h<e.length;h++){let u=n(e[h]);u!=null&&(e[d++]=u)}d<h&&(e.length=d),n=-513&(4|c),c=n&=-1025,c&=-4097}return c!==a&&(rn(e,c),2&c&&Object.freeze(e)),px(e,c,r,o,t,i,l,s)}function px(e,t,n,i,s,r,o,a){let c=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?Ur(t)||((t|=!e.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==c&&rn(e,t),Object.freeze(e)):(r===2&&Ur(t)&&(e=Ai(e),c=0,t=Fr(t,i),i=nn(n,i,s,e)),Ur(t)||(a||(t|=16),t!==c&&rn(e,t))),2&t||!(4096&t||16&t)||Hr(n,i),e}function Yp(e,t,n){return e=ws(e,t,n),Array.isArray(e)?e:Vr}function Zp(e,t){return 2&t&&(e|=2),1|e}function Ur(e){return!!(2&e)&&!!(4&e)||!!(256&e)}function mx(e){return Bp(e,!0)}function gx(e){e=Ai(e);for(let t=0;t<e.length;t++){let n=e[t]=Ai(e[t]);Array.isArray(n[1])&&(n[1]=Vc(n[1]))}return Fc(e)}function Qs(e,t,n,i){sa(e),nn(e=e.v,0|e[Ft],t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function ra(e,t,n){if(2&t)throw Error();let i=ta(t),s=Yp(e,n,i),r=s===Vr?7:0|s[Ft],o=Zp(r,t);return(2&o||Ur(o)||16&o)&&(o===r||Ur(o)||rn(s,o),s=Ai(s),r=0,o=Fr(o,t),nn(e,t,n,s,i)),o&=-13,o!==r&&rn(s,o),s}function ap(e,t){var n=rv;return $p(Jp(e=e.v),e,void 0,n)===t?t:-1}function Jp(e){if(Qo)return e[Ac]??(e[Ac]=new Map);if(Ac in e)return e[Ac];let t=new Map;return Object.defineProperty(e,Ac,{value:t}),t}function _x(e,t,n,i,s){let r=Jp(e),o=$p(r,e,t,n,s);return o!==i&&(o&&(t=nn(e,t,o,void 0,s)),r.set(n,i)),t}function $p(e,t,n,i,s){let r=e.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){let a=i[o];ws(t,a,s)!=null&&(r!==0&&(n=nn(t,n,r,void 0,s)),r=a)}return e.set(i,r),r}function Kp(e,t,n){let i=0|e[Ft],s=ta(i),r=ws(e,n,s),o;if(r!=null&&r[Ho]===Wo){if(!$n(r))return ia(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){let a=0|o[Ft];2&a&&(o=na(o,a))}return o=Nr(o,t),o!==r&&nn(e,i,n,o,s),o}function xx(e,t,n,i,s){let r=!1;if((i=ws(e,i,s,(o=>{let a=Hp(o,n,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!$n(i)&&Hr(e,t),i}function me(e,t,n,i){let s=e.v,r=0|s[Ft];if((t=xx(s,r,t,n,i))==null)return t;if(r=0|s[Ft],!$n(e,r)){let o=Xp(t);o!==t&&(ia(e)&&(s=e.v,r=0|s[Ft]),r=nn(s,r,n,t=o,i),Hr(s,r))}return t}function vx(e,t,n,i,s,r,o,a){var c=$n(e,n);r=c?1:r,o=!!o||r===3,c=a&&!c,(r===2||c)&&ia(e)&&(n=0|(t=e.v)[Ft]);var l=(e=Yp(t,s))===Vr?7:0|e[Ft],h=Zp(l,n);if(a=!(4&h)){var d=e,u=n;let f=!!(2&h);f&&(u|=2);let m=!f,S=!0,g=0,p=0;for(;g<d.length;g++){let M=Hp(d[g],i,!1,u);if(M instanceof i){if(!f){let w=$n(M);m&&(m=!w),S&&(S=w)}d[p++]=M}}p<g&&(d.length=p),h|=4,h=S?-4097&h:4096|h,h=m?8|h:-9&h}if(h!==l&&(rn(e,h),2&h&&Object.freeze(e)),c&&!(8&h||!e.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(Ur(h)&&(e=Ai(e),h=Fr(h,n),n=nn(t,n,s,e)),i=e,c=h,l=0;l<i.length;l++)(d=i[l])!==(h=Xp(d))&&(i[l]=h);c|=8,rn(e,h=c=i.length?4096|c:-4097&c)}return px(e,h,t,n,s,r,a,o)}function Ts(e,t,n){let i=e.v;return vx(e,i,0|i[Ft],t,n,Lr(),!1,!0)}function yx(e){return e==null&&(e=void 0),e}function Wt(e,t,n,i,s){return Se(e,n,i=yx(i),s),i&&!$n(i)&&Hr(e.v),e}function Dc(e,t,n,i){t:{var s=i=yx(i);sa(e);let r=e.v,o=0|r[Ft];if(s==null){let a=Jp(r);if($p(a,r,o,n)!==t)break t;a.set(n,0)}else o=_x(r,o,n,t);nn(r,o,t,s)}i&&!$n(i)&&Hr(e.v)}function Fr(e,t){return-273&(2&t?2|e:-3&e)}function jp(e,t,n,i){var s=i;sa(e),e=vx(e,i=e.v,0|i[Ft],n,t,2,!0),s=s??new n,e.push(s),t=n=e===Vr?7:0|e[Ft],(s=$n(s))?(n&=-9,e.length===1&&(n&=-4097)):n|=4096,n!==t&&rn(e,n),s||Hr(i)}function ui(e,t,n){return ea(Fe(e,t,void 0,n))}function He(e,t){return Fe(e,t,void 0,void 0,Yi)??0}function Es(e,t,n){if(n!=null){if(typeof n!="number"||!Ju(n))throw mp("int32");n|=0}Se(e,t,n)}function zt(e,t,n){Se(e,t,Ic(n))}function Kn(e,t,n){Qs(e,t,Xc(n),"")}function zu(e,t,n){{sa(e);let o=e.v,a=0|o[Ft];if(n==null)nn(o,a,t);else{var i=e=n===Vr?7:0|n[Ft],s=Ur(e),r=s||Object.isFrozen(n);for(s||(e=0),r||(n=Ai(n),i=0,e=Fr(e,a),r=!1),e|=5,e|=(4&e?512&e?512:1024&e?1024:0:void 0)??1024,s=0;s<n.length;s++){let c=n[s],l=hx(c);Object.is(c,l)||(r&&(n=Ai(n),i=0,e=Fr(e,a),r=!1),n[s]=l)}e!==i&&(r&&(n=Ai(n),e=Fr(e,a)),rn(n,e)),nn(o,a,t,n)}}}function ju(e,t,n){sa(e),Dr(e,t,mn,2,!0).push(hx(n))}var Uo=class{constructor(e,t,n){if(this.buffer=e,n&&!t)throw Error();this.g=t}};function Qp(e,t){if(typeof e=="string")return new Uo(J1(e),t);if(Array.isArray(e))return new Uo(new Uint8Array(e),t);if(e.constructor===Uint8Array)return new Uo(e,!1);if(e.constructor===ArrayBuffer)return e=new Uint8Array(e),new Uo(e,!1);if(e.constructor===Zi)return t=Op(e)||new Uint8Array(0),new Uo(t,!0,e);if(e instanceof Uint8Array)return e=e.constructor===Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),new Uo(e,!1);throw Error()}function tm(e,t){let n,i=0,s=0,r=0,o=e.h,a=e.g;do n=o[a++],i|=(127&n)<<r,r+=7;while(r<32&&128&n);if(r>32)for(s|=(127&n)>>4,r=3;r<32&&128&n;r+=7)n=o[a++],s|=(127&n)<<r;if(Or(e,a),!(128&n))return t(i>>>0,s>>>0);throw Error()}function em(e){let t=0,n=e.g,i=n+10,s=e.h;for(;n<i;){let r=s[n++];if(t|=r,(128&r)==0)return Or(e,n),!!(127&t)}throw Error()}function er(e){let t=e.h,n=e.g,i=t[n++],s=127&i;if(128&i&&(i=t[n++],s|=(127&i)<<7,128&i&&(i=t[n++],s|=(127&i)<<14,128&i&&(i=t[n++],s|=(127&i)<<21,128&i&&(i=t[n++],s|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw Error();return Or(e,n),s}function Ji(e){return er(e)>>>0}function Gu(e){var t=e.h;let n=e.g;var i=t[n],s=t[n+1];let r=t[n+2];return t=t[n+3],Or(e,e.g+4),e=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:e*(1/0):i==0?1401298464324817e-60*e*s:e*Math.pow(2,i-150)*(s+8388608)}function Zw(e){return er(e)}function Or(e,t){if(e.g=t,t>e.l)throw Error()}function Sx(e,t){if(t<0)throw Error();let n=e.g;if((t=n+t)>e.l)throw Error();return e.g=t,n}function Mx(e,t){if(t==0)return kr();var n=Sx(e,t);return e.Y&&e.j?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?new Uint8Array(0):Dw?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?kr():new Zi(n,Go)}var J_=[];function bx(e,t,n,i){if(Vu.length){let s=Vu.pop();return s.o(i),s.g.init(e,t,n,i),s}return new Jw(e,t,n,i)}function wx(e){e.g.clear(),e.l=-1,e.h=-1,Vu.length<100&&Vu.push(e)}function Tx(e){var t=e.g;if(t.g==t.l)return!1;e.m=e.g.g;var n=Ji(e.g);if(t=n>>>3,!((n&=7)>=0&&n<=5)||t<1)throw Error();return e.l=t,e.h=n,!0}function Du(e){switch(e.h){case 0:e.h!=0?Du(e):em(e.g);break;case 1:Or(e=e.g,e.g+8);break;case 2:if(e.h!=2)Du(e);else{var t=Ji(e.g);Or(e=e.g,e.g+t)}break;case 5:Or(e=e.g,e.g+4);break;case 3:for(t=e.l;;){if(!Tx(e))throw Error();if(e.h==4){if(e.l!=t)throw Error();break}Du(e)}break;default:throw Error()}}function qc(e,t,n){let i=e.g.l;var s=Ji(e.g);let r=(s=e.g.g+s)-i;if(r<=0&&(e.g.l=s,n(t,e,void 0,void 0,void 0),r=s-e.g.g),r)throw Error();return e.g.g=s,e.g.l=i,t}function nm(e){var t=Ji(e.g),n=Sx(e=e.g,t);if(e=e.h,mw){var i,s=e;(i=rp)||(i=rp=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(a){if(Au===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Au=!0}catch{Au=!1}}throw!Au&&(rp=void 0),a}}else{t=(r=n)+t,n=[];let a,c=null;for(;r<t;){var o=e[r++];o<128?n.push(o):o<224?r>=t?Ir():(a=e[r++],o<194||(192&a)!=128?(r--,Ir()):n.push((31&o)<<6|63&a)):o<240?r>=t-1?Ir():(a=e[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=e[r++]))!=128?(r--,Ir()):n.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?Ir():(a=e[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,Ir()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):Ir(),n.length>=8192&&(c=E_(c,n),n.length=0)}r=E_(c,n)}return r}function Ex(e){let t=Ji(e.g);return Mx(e.g,t)}function Qu(e,t,n){var i=Ji(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}var Jw=class{constructor(e,t,n,i){if(J_.length){let s=J_.pop();s.init(e,t,n,i),e=s}else e=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:c=!1}={}){this.Y=a,this.ea=c,s&&(s=Qp(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(e,t,n,i);this.g=e,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:e=!1}={}){this.ha=e}},Vu=[];function $_(e){return e?/^\d+$/.test(e)?(Zu(e),new vp(Ue,Ye)):null:K_||(K_=new vp(0,0))}var vp=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}},K_;function j_(e){return e?/^-?\d+$/.test(e)?(Zu(e),new yp(Ue,Ye)):null:Q_||(Q_=new yp(0,0))}var yp=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}},Q_;function Bo(e,t,n){for(;n>0||t>127;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function oa(e,t){for(;t>127;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function td(e,t){if(t>=0)oa(e,t);else{for(let n=0;n<9;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function im(e){var t=Ue;e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function Yo(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function di(e,t,n){oa(e.g,8*t+n)}function sm(e,t){return di(e,t,2),t=e.g.end(),Yo(e,t),t.push(e.h),t}function rm(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function ed(e,t,n){di(e,t,2),oa(e.g,n.length),Yo(e,e.g.end()),Yo(e,n)}function Hu(e,t,n,i){n!=null&&(t=sm(e,t),i(n,e),rm(e,t))}function Ki(){let e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}var om=Ki(),Ax=Ki(),am=Ki(),cm=Ki(),lm=Ki(),Rx=Ki(),$w=Ki(),nd=Ki(),Cx=Ki(),Ix=Ki();function ji(e,t,n){var i=e.v;Zn&&Zn in i&&(i=i[Zn])&&delete i[t.g],t.h?t.j(e,t.h,t.g,n,t.l):t.j(e,t.g,n,t.l)}var Ot=class{constructor(e,t){this.v=dx(e,t,void 0,2048)}toJSON(){return ux(this)}j(){var e=IT,t=this.v,n=e.g,i=Zn;if(Qo&&i&&t[i]?.[n]!=null&&Vo(bw,3),t=e.g,U_&&Zn&&U_===void 0&&(i=(n=this.v)[Zn])&&(i=i.da))try{i(n,t,Ww)}catch(s){X1(s)}return e.h?e.m(this,e.h,e.g,e.l):e.m(this,e.g,e.defaultValue,e.l)}clone(){let e=this.v,t=0|e[Ft];return qp(this,e,t)?Wp(this,e,!0):new this.constructor(na(e,t,!1))}};Ot.prototype[Ho]=Wo,Ot.prototype.toString=function(){return this.v.toString()};var aa=class{constructor(e,t,n){this.g=e,this.h=t,e=om,this.l=!!e&&n===e||!1}};function id(e,t){return new aa(e,t,om)}function Px(e,t,n,i,s){Hu(e,n,Dx(t,i),s)}var Kw=id((function(e,t,n,i,s){return e.h===2&&(qc(e,Kp(t,i,n),s),!0)}),Px),jw=id((function(e,t,n,i,s){return e.h===2&&(qc(e,Kp(t,i,n),s),!0)}),Px),sd=Symbol(),rd=Symbol(),Sp=Symbol(),t1=Symbol(),e1=Symbol(),Mp,bp;function Wr(e,t,n,i){var s=i[e];if(s)return s;(s={}).qa=i,s.T=(function(d){switch(typeof d){case"boolean":return X_||(X_=[0,void 0,!0]);case"number":return d>0?void 0:d===0?q_||(q_=[0,void 0]):[-d,void 0];case"string":return[0,d];case"object":return d}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,Mp??(Mp=r),bp??(bp=i[o+1]),r=i[o+=2]));let a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var c=0;c<r.length;c++)a[r[c]]=r;r=i[++o]}for(c=1;r!==void 0;){let d;typeof r=="number"&&(c+=r,r=i[++o]);var l=void 0;if(r instanceof aa?d=r:(d=Kw,o--),d?.l){r=i[++o],l=i;var h=o;typeof r=="function"&&(r=r(),l[h]=r),l=r}for(h=c+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);c<h;c++){let u=a[c];l?n(s,c,d,l,u):t(s,c,d,u)}}return i[e]=s}function Lx(e){return Array.isArray(e)?e[0]instanceof aa?e:[jw,e]:[e,void 0]}function Dx(e,t){return e instanceof Ot?e.v:Array.isArray(e)?Nr(e,t):void 0}function hm(e,t,n,i){let s=n.g;e[t]=i?(r,o,a)=>s(r,o,a,i):s}function um(e,t,n,i,s){let r=n.g,o,a;e[t]=(c,l,h)=>r(c,l,h,a||(a=Wr(rd,hm,um,i).T),o||(o=dm(i)),s)}function dm(e){let t=e[Sp];if(t!=null)return t;let n=Wr(rd,hm,um,e);return t=n.ma?(i,s)=>Mp(i,s,n):(i,s)=>{for(;Tx(s)&&s.h!=4;){var r=s.l,o=n[r];if(o==null){var a=n.ba;a&&(a=a[r])&&(a=tT(a))!=null&&(o=n[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,Du(a),a.ha)var c=void 0;else c=a.g.g-o,a.g.g=o,c=Mx(a.g,c);o=void 0,a=i,c&&((o=a[Zn]??(a[Zn]=new xp))[r]??(o[r]=[])).push(c)}}return(i=$u(i))&&(i.da=n.qa[e1]),!0},e[Sp]=t,e[e1]=Qw.bind(e),t}function Qw(e,t,n,i){var s=this[rd];let r=this[Sp],o=Nr(void 0,s.T),a=$u(e);if(a){var c=!1,l=s.ba;if(l){if(s=(h,d,u)=>{if(u.length!==0)if(l[d])for(let f of u){h=bx(f);try{c=!0,r(o,h)}finally{wx(h)}}else i?.(e,d,u)},t==null)ku(a,s);else if(a!=null){let h=a[t];h&&s(a,t,h)}if(c){let h=0|e[Ft];if(2&h&&2048&h&&!n?.Ka)throw Error();let d=ta(h),u=(f,m)=>{if(ws(e,f,d)!=null){if(n?.Qa===1)return;throw Error()}m!=null&&(h=nn(e,h,f,m,d)),delete a[f]};t==null?tx(o,0|o[Ft],((f,m)=>{u(f,m)})):u(t,ws(o,t,d))}}}}function tT(e){let t=(e=Lx(e))[0].g;if(e=e[1]){let n=dm(e),i=Wr(rd,hm,um,e).T;return(s,r,o)=>t(s,r,o,i,n)}return t}function od(e,t,n){e[t]=n.h}function ad(e,t,n,i){let s,r,o=n.h;e[t]=(a,c,l)=>o(a,c,l,r||(r=Wr(sd,od,ad,i).T),s||(s=Nx(i)))}function Nx(e){let t=e[t1];if(!t){let n=Wr(sd,od,ad,e);t=(i,s)=>Ux(i,s,n),e[t1]=t}return t}function Ux(e,t,n){tx(e,0|e[Ft],((i,s)=>{if(s!=null){var r=(function(o,a){var c=o[a];if(c)return c;if((c=o.ba)&&(c=c[a])){var l=(c=Lx(c))[0].h;if(c=c[1]){let h=Nx(c),d=Wr(sd,od,ad,c).T;c=o.ma?bp(d,h):(u,f,m)=>l(u,f,m,d,h)}else c=l;return o[a]=c}})(n,i);r?r(t,s,i):i<500||Vo(gp,3)}})),(e=$u(e))&&ku(e,((i,s,r)=>{for(Yo(t,t.g.end()),i=0;i<r.length;i++)Yo(t,Op(r[i])||new Uint8Array(0))}))}var eT=Jn(0);function ca(e,t){if(Array.isArray(t)){var n=0|t[Ft];if(4&n)return t;for(var i=0,s=0;i<t.length;i++){let r=e(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(e=-1537&(5|n))!==n&&rn(t,e),2&e&&Object.freeze(t),t}}function Tn(e,t,n){return new aa(e,t,n)}function la(e,t,n){return new aa(e,t,n)}function En(e,t,n){nn(e,0|e[Ft],t,n,ta(0|e[Ft]))}var nT=id((function(e,t,n,i,s){if(e.h!==2)return!1;if(e=Ai(e=qc(e,Nr([void 0,void 0],i),s)),s=ta(i=0|t[Ft]),2&i)throw Error();let r=ws(t,n,s);if(r instanceof bs)(2&r.J)!=0?(r=r.V(),r.push(e),nn(t,i,n,r,s)):r.Ma(e);else if(Array.isArray(r)){var o=0|r[Ft];8192&o||rn(r,o|=8192),2&o&&(r=gx(r),nn(t,i,n,r,s)),r.push(e)}else nn(t,i,n,Fc([e]),s);return!0}),(function(e,t,n,i,s){if(t instanceof bs)t.forEach(((r,o)=>{Hu(e,n,Nr([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){let o=t[r];Array.isArray(o)&&Hu(e,n,Nr(o,i),s)}Fc(t)}}));function Fx(e,t,n){(t=Yi(t))!=null&&(di(e,n,5),e=e.g,kp(t),im(e))}function Ox(e,t,n){if(t=(function(i){if(i==null)return i;let s=typeof i;if(s==="bigint")return String(Hc(64,i));if(Wc(i)){if(s==="string")return ax(i);if(s==="number")return Vp(i)}})(t),t!=null&&(typeof t=="string"&&j_(t),t!=null))switch(di(e,n,0),typeof t){case"number":e=e.g,Xo(t),Bo(e,Ue,Ye);break;case"bigint":n=BigInt.asUintN(64,t),n=new yp(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Bo(e.g,n.h,n.g);break;default:n=j_(t),Bo(e.g,n.h,n.g)}}function Bx(e,t,n){(t=ea(t))!=null&&t!=null&&(di(e,n,0),td(e.g,t))}function kx(e,t,n){(t=sx(t))!=null&&(di(e,n,0),e.g.g.push(t?1:0))}function zx(e,t,n){(t=mn(t))!=null&&ed(e,n,W1(t))}function Gx(e,t,n,i,s){Hu(e,n,Dx(t,i),s)}function Vx(e,t,n){(t=t==null||typeof t=="string"||t instanceof Zi?t:void 0)!=null&&ed(e,n,Qp(t,!0).buffer)}function Hx(e,t,n){(t=rx(t))!=null&&t!=null&&(di(e,n,0),oa(e.g,t))}function Wx(e,t,n){return(e.h===5||e.h===2)&&(t=ra(t,0|t[Ft],n),e.h==2?Qu(e,Gu,t):t.push(Gu(e.g)),!0)}var Ze=Tn((function(e,t,n){return e.h===5&&(En(t,n,Gu(e.g)),!0)}),Fx,nd),iT=la(Wx,(function(e,t,n){if((t=ca(Yi,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(di(i,s,5),i=i.g,kp(r),im(i))}}),nd),fm=la(Wx,(function(e,t,n){if((t=ca(Yi,t))!=null&&t.length){di(e,n,2),oa(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,kp(t[i]),im(n)}}),nd),sT=Tn((function(e,t,n){return e.h===5&&(En(t,n,(e=Gu(e.g))===0?void 0:e),!0)}),Fx,nd),nr=Tn((function(e,t,n){return e.h!==0?e=!1:(En(t,n,tm(e.g,ix)),e=!0),e}),Ox,Rx),cp=Tn((function(e,t,n){return e.h!==0?t=!1:(En(t,n,(e=tm(e.g,ix))===eT?void 0:e),t=!0),t}),Ox,Rx),rT=Tn((function(e,t,n){return e.h!==0?e=!1:(En(t,n,tm(e.g,Nw)),e=!0),e}),(function(e,t,n){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(Uw(64,i));if(Wc(i)){if(s==="string")return s=qo(Number(i)),Gr(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(Zu(i),i=Oc(Ue,Ye))),i;if(s==="number")return(i=qo(i))>=0&&Gr(i)||(Xo(i),i=nx(Ue,Ye)),i}})(t),t!=null&&(typeof t=="string"&&$_(t),t!=null))switch(di(e,n,0),typeof t){case"number":e=e.g,Xo(t),Bo(e,Ue,Ye);break;case"bigint":n=BigInt.asUintN(64,t),n=new vp(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Bo(e.g,n.h,n.g);break;default:n=$_(t),Bo(e.g,n.h,n.g)}}),$w),en=Tn((function(e,t,n){return e.h===0&&(En(t,n,er(e.g)),!0)}),Bx,cm),Yc=la((function(e,t,n){return(e.h===0||e.h===2)&&(t=ra(t,0|t[Ft],n),e.h==2?Qu(e,er,t):t.push(er(e.g)),!0)}),(function(e,t,n){if((t=ca(ea,t))!=null&&t.length){n=sm(e,n);for(let i=0;i<t.length;i++)td(e.g,t[i]);rm(e,n)}}),cm),Oo=Tn((function(e,t,n){return e.h===0&&(En(t,n,(e=er(e.g))===0?void 0:e),!0)}),Bx,cm),Oe=Tn((function(e,t,n){return e.h===0&&(En(t,n,em(e.g)),!0)}),kx,Ax),Br=Tn((function(e,t,n){return e.h===0&&(En(t,n,(e=em(e.g))===!1?void 0:e),!0)}),kx,Ax),bn=la((function(e,t,n){return e.h===2&&(e=nm(e),ra(t,0|t[Ft],n).push(e),!0)}),(function(e,t,n){if((t=ca(mn,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&ed(i,s,W1(r))}}),am),tr=Tn((function(e,t,n){return e.h===2&&(En(t,n,(e=nm(e))===""?void 0:e),!0)}),zx,am),Te=Tn((function(e,t,n){return e.h===2&&(En(t,n,nm(e)),!0)}),zx,am),un=(function(e,t,n=om){return new aa(e,t,n)})((function(e,t,n,i,s){return e.h===2&&(i=Nr(void 0,i),ra(t,0|t[Ft],n).push(i),qc(e,i,s),!0)}),(function(e,t,n,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)Gx(e,t[r],n,i,s);1&(e=0|t[Ft])||rn(t,1|e)}})),Pe=id((function(e,t,n,i,s,r){if(e.h!==2)return!1;let o=0|t[Ft];return _x(t,o,r,n,ta(o)),qc(e,t=Kp(t,i,n),s),!0}),Gx),Xx=Tn((function(e,t,n){return e.h===2&&(En(t,n,Ex(e)),!0)}),Vx,Cx),oT=la((function(e,t,n){return(e.h===0||e.h===2)&&(t=ra(t,0|t[Ft],n),e.h==2?Qu(e,Ji,t):t.push(Ji(e.g)),!0)}),(function(e,t,n){if((t=ca(rx,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(di(i,s,0),oa(i.g,r))}}),lm),aT=Tn((function(e,t,n){return e.h===0&&(En(t,n,(e=Ji(e.g))===0?void 0:e),!0)}),Hx,lm),wn=Tn((function(e,t,n){return e.h===0&&(En(t,n,er(e.g)),!0)}),(function(e,t,n){(t=ea(t))!=null&&(t=parseInt(t,10),di(e,n,0),td(e.g,t))}),Ix),wp=class{constructor(t,n){var i=Qn;this.g=t,this.h=n,this.m=me,this.j=Wt,this.defaultValue=void 0,this.l=i.Oa!=null?ex:void 0}register(){Xu(this)}};function Qi(e,t){return new wp(e,t)}function sr(e,t){return(n,i)=>{{let r={ea:!0};i&&Object.assign(r,i),n=bx(n,void 0,void 0,r);try{let o=new e,a=o.v;dm(t)(a,n);var s=o}finally{wx(n)}}return s}}function cd(e){return function(){let t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let o=this.g;return this.g=[],o}}}};Ux(this.v,t,Wr(sd,od,ad,e)),Yo(t,t.g.end());let n=new Uint8Array(t.h),i=t.l,s=i.length,r=0;for(let o=0;o<s;o++){let a=i[o];n.set(a,r),r+=a.length}return t.l=[n],n}}var n1=class extends Ot{constructor(e){super(e)}},i1=[0,tr,Tn((function(e,t,n){return e.h===2&&(En(t,n,(e=Ex(e))===kr()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof Ot){let i=t.Ra;return void(i?(t=i(t),t!=null&&ed(e,n,Qp(t,!0).buffer)):Vo(gp,3))}if(Array.isArray(t))return void Vo(gp,3)}Vx(e,t,n)}),Cx)],lp,s1=globalThis.trustedTypes;function r1(e){var t;return lp===void 0&&(lp=(function(){let n=null;if(!s1)return n;try{let i=s=>s;n=s1.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),e=(t=lp)?t.createScriptURL(e):e,new class{constructor(n){this.g=n}toString(){return this.g+""}}(e)}function Ru(e,...t){if(t.length===0)return r1(e[0]);let n=e[0];for(let i=0;i<t.length;i++)n+=encodeURIComponent(t[i])+e[i+1];return r1(n)}var qx=[0,en,wn,Oe,-1,Yc,wn,-1,Oe],cT=class extends Ot{constructor(e){super(e)}},Yx=[0,Oe,Te,Oe,wn,-1,la((function(e,t,n){return(e.h===0||e.h===2)&&(t=ra(t,0|t[Ft],n),e.h==2?Qu(e,Zw,t):t.push(er(e.g)),!0)}),(function(e,t,n){if((t=ca(ea,t))!=null&&t.length){n=sm(e,n);for(let i=0;i<t.length;i++)td(e.g,t[i]);rm(e,n)}}),Ix),Te,-1,[0,Oe,-1],wn,Oe,-1],Zx=[0,3,Oe,-1,2,[0,[2],en,Pe,[0,Tn((function(e,t,n){return e.h===0&&(En(t,n,Ji(e.g)),!0)}),Hx,lm)]],[0,wn,Oe,wn,Oe,wn,Oe,Te,-1],[0,[3,4],Te,-1,Pe,[0,en],Pe,[0,wn]],[0]],Jx=[0,Te,-2],o1=class extends Ot{constructor(e){super(e)}},$x=[0],Kx=[0,en,Oe,1,Oe,-4],Qn=class extends Ot{constructor(e){super(e,2)}},sn={};sn[336783863]=[0,Te,Oe,-1,en,[0,[1,2,3,4,5,6,7,8,9],Pe,$x,Pe,Yx,Pe,Jx,Pe,Kx,Pe,qx,Pe,[0,Te,-2],Pe,[0,Te,wn],Pe,Zx,Pe,[0,wn,-1,Oe]],[0,Te],Oe,[0,[1,3],[2,4],Pe,[0,Yc],-1,Pe,[0,bn],-1,un,[0,Te,-1]],Te];var a1=[0,cp,-1,Br,-3,cp,Yc,tr,Oo,cp,-1,Br,Oo,Br,-2,tr];function Le(e,t){ju(e,3,t)}function ue(e,t){ju(e,4,t)}var Bn=class extends Ot{constructor(e){super(e,500)}o(e){return Wt(this,0,7,e)}},Nc=[-1,{}],c1=[0,Te,1,Nc],l1=[0,Te,bn,Nc];function fi(e,t){jp(e,1,Bn,t)}function Be(e,t){ju(e,10,t)}function _e(e,t){ju(e,15,t)}var ti=class extends Ot{constructor(e){super(e,500)}o(e){return Wt(this,0,1001,e)}},jx=[-500,un,[-500,tr,-1,bn,-3,[-2,sn,Oe],un,i1,Oo,-1,c1,l1,un,[0,tr,Br],tr,a1,Oo,bn,987,bn],4,un,[-500,Te,-1,[-1,{}],998,Te],un,[-500,Te,bn,-1,[-2,{},Oe],997,bn,-1],Oo,un,[-500,Te,bn,Nc,998,bn],bn,Oo,c1,l1,un,[0,tr,-1,Nc],bn,-2,a1,tr,-1,Br,[0,Br,aT],978,Nc,un,i1];ti.prototype.g=cd(jx);var lT=sr(ti,jx),hT=class extends Ot{constructor(e){super(e)}},Qx=class extends Ot{constructor(e){super(e)}g(){return Ts(this,hT,1)}},tv=[0,un,[0,en,Ze,Te,-1]],ld=sr(Qx,tv),uT=class extends Ot{constructor(e){super(e)}},dT=class extends Ot{constructor(e){super(e)}},hp=class extends Ot{constructor(e){super(e)}l(){return me(this,uT,2)}g(){return Ts(this,dT,5)}},ev=sr(class extends Ot{constructor(e){super(e)}},[0,bn,Yc,fm,[0,wn,[0,en,-3],[0,Ze,-3],[0,en,-1,[0,un,[0,en,-2]]],un,[0,Ze,-1,Te,Ze]],Te,-1,nr,un,[0,en,Ze],bn,nr]),nv=class extends Ot{constructor(e){super(e)}},ko=sr(class extends Ot{constructor(e){super(e)}},[0,un,[0,Ze,-4]]),iv=class extends Ot{constructor(e){super(e)}},Zc=sr(class extends Ot{constructor(e){super(e)}},[0,un,[0,Ze,-4]]),fT=class extends Ot{constructor(e){super(e)}},pT=[0,en,-1,fm,wn],sv=class extends Ot{constructor(e){super(e)}};sv.prototype.g=cd([0,Ze,-4,nr]);var mT=class extends Ot{constructor(e){super(e)}},gT=sr(class extends Ot{constructor(e){super(e)}},[0,un,[0,1,en,Te,tv],nr]),h1=class extends Ot{constructor(e){super(e)}},_T=class extends Ot{constructor(e){super(e)}na(){let e=Fe(this,1,void 0,void 0,mx);return e??kr()}},xT=class extends Ot{constructor(e){super(e)}},rv=[1,2],vT=sr(class extends Ot{constructor(e){super(e)}},[0,un,[0,rv,Pe,[0,fm],Pe,[0,Xx],en,Te],nr]),pm=class extends Ot{constructor(e){super(e)}},ov=[0,Te,en,Ze,bn,-1],u1=class extends Ot{constructor(e){super(e)}},yT=[0,Oe,-1],d1=class extends Ot{constructor(e){super(e)}},Nu=[1,2,3,4,5,6],Wu=class extends Ot{constructor(e){super(e)}g(){return Fe(this,1,void 0,void 0,mx)!=null}l(){return mn(Fe(this,2))!=null}},Ge=class extends Ot{constructor(e){super(e)}g(){return sx(Fe(this,2))??!1}},av=[0,Xx,Te,[0,en,nr,-1],[0,rT,nr]],Je=[0,av,Oe,[0,Nu,Pe,Kx,Pe,Yx,Pe,qx,Pe,$x,Pe,Jx,Pe,Zx],wn],hd=class extends Ot{constructor(e){super(e)}},mm=[0,Je,Ze,-1,en],ST=Qi(502141897,hd);sn[502141897]=mm;var MT=sr(class extends Ot{constructor(e){super(e)}},[0,[0,wn,-1,iT,oT],pT]),cv=class extends Ot{constructor(e){super(e)}},lv=class extends Ot{constructor(e){super(e)}},Tp=[0,Je,Ze,[0,Je],Oe],bT=Qi(508968150,lv);sn[508968150]=[0,Je,mm,Tp,Ze,[0,[0,av]]],sn[508968149]=Tp;var Fo=class extends Ot{constructor(e){super(e)}l(){return me(this,pm,2)}g(){Se(this,2)}},hv=[0,Je,ov];sn[478825465]=hv;var wT=class extends Ot{constructor(e){super(e)}},uv=class extends Ot{constructor(e){super(e)}},gm=class extends Ot{constructor(e){super(e)}},_m=class extends Ot{constructor(e){super(e)}},dv=class extends Ot{constructor(e){super(e)}},f1=[0,Je,[0,Je],hv,-1],fv=[0,Je,Ze,en],xm=[0,Je,Ze],pv=[0,Je,fv,xm,Ze],TT=Qi(479097054,dv);sn[479097054]=[0,Je,pv,f1],sn[463370452]=f1,sn[464864288]=fv;var ET=Qi(462713202,_m);sn[462713202]=pv,sn[474472470]=xm;var AT=class extends Ot{constructor(e){super(e)}},mv=class extends Ot{constructor(e){super(e)}},gv=class extends Ot{constructor(e){super(e)}},_v=class extends Ot{constructor(e){super(e)}},vm=[0,Je,Ze,-1,en],Ep=[0,Je,Ze,Oe];_v.prototype.g=cd([0,Je,xm,[0,Je],mm,Tp,vm,Ep]);var xv=class extends Ot{constructor(e){super(e)}},RT=Qi(456383383,xv);sn[456383383]=[0,Je,ov];var vv=class extends Ot{constructor(e){super(e)}},CT=Qi(476348187,vv);sn[476348187]=[0,Je,yT];var yv=class extends Ot{constructor(e){super(e)}},p1=class extends Ot{constructor(e){super(e)}},Sv=[0,wn,-1],IT=Qi(458105876,class extends Ot{constructor(e){super(e)}g(){let e;var t=this.v;let n=0|t[Ft];return e=$n(this,n),t=(function(i,s,r,o){var a=p1;!o&&ia(i)&&(r=0|(s=i.v)[Ft]);var c=ws(s,2);if(i=!1,c==null){if(o)return W_();c=[]}else if(c.constructor===bs){if(!(2&c.J)||o)return c;c=c.V()}else Array.isArray(c)?i=!!(2&(0|c[Ft])):c=[];if(o){if(!c.length)return W_();i||(i=!0,Vc(c))}else i&&(i=!1,Fc(c),c=gx(c));return!i&&32&r&&Gc(c,32),r=nn(s,r,2,o=new bs(c,a,Bw,void 0)),i||Hr(s,r),o})(this,t,n,e),!e&&p1&&(t.ra=!0),t}});sn[458105876]=[0,Sv,nT,[!0,nr,[0,Te,-1,bn]],[0,Yc,Oe,wn]];var ym=class extends Ot{constructor(e){super(e)}},Mv=Qi(458105758,ym);sn[458105758]=[0,Je,Te,Sv];var up=class extends Ot{constructor(e){super(e)}},m1=[0,sT,-1,Br],PT=class extends Ot{constructor(e){super(e)}},bv=class extends Ot{constructor(e){super(e)}},Ap=[1,2];bv.prototype.g=cd([0,Ap,Pe,m1,Pe,[0,un,m1]]);var wv=class extends Ot{constructor(e){super(e)}},LT=Qi(443442058,wv);sn[443442058]=[0,Je,Te,en,Ze,bn,-1,Oe,Ze],sn[514774813]=vm;var Tv=class extends Ot{constructor(e){super(e)}},DT=Qi(516587230,Tv);function Rp(e,t){return t=t?t.clone():new pm,e.displayNamesLocale!==void 0?Se(t,1,Xc(e.displayNamesLocale)):e.displayNamesLocale===void 0&&Se(t,1),e.maxResults!==void 0?Es(t,2,e.maxResults):"maxResults"in e&&Se(t,2),e.scoreThreshold!==void 0?zt(t,3,e.scoreThreshold):"scoreThreshold"in e&&Se(t,3),e.categoryAllowlist!==void 0?zu(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&Se(t,4),e.categoryDenylist!==void 0?zu(t,5,e.categoryDenylist):"categoryDenylist"in e&&Se(t,5),t}function Ev(e){let t=Number(e);return Number.isSafeInteger(t)?t:String(e)}function Sm(e,t=-1,n=""){return{categories:e.map((i=>({index:ui(i,1)??0??-1,score:He(i,2)??0,categoryName:mn(Fe(i,3))??""??"",displayName:mn(Fe(i,4))??""??""}))),headIndex:t,headName:n}}function NT(e){let t={classifications:Ts(e,mT,1).map((n=>Sm(me(n,Qx,4)?.g()??[],ui(n,2)??0,mn(Fe(n,3))??"")))};return(function(n){return n==null?n:typeof n=="bigint"?(_p(n)?n=Number(n):(n=Hc(64,n),n=_p(n)?Number(n):String(n)),n):Wc(n)?typeof n=="number"?Vp(n):ax(n):void 0})(Fe(e,2,void 0,void 0,Bu))!=null&&(t.timestampMs=Ev(Fe(e,2,void 0,void 0,Bu)??fx)),t}function Av(e){var t=Dr(e,3,Yi,Lr()),n=Dr(e,2,ea,Lr()),i=Dr(e,1,mn,Lr()),s=Dr(e,9,mn,Lr());let r={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)r.categories.push({score:t[o],index:n[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((t=me(e,hp,4)?.l())&&(r.boundingBox={originX:ui(t,1,Ks)??0,originY:ui(t,2,Ks)??0,width:ui(t,3,Ks)??0,height:ui(t,4,Ks)??0,angle:0}),me(e,hp,4)?.g().length)for(let o of me(e,hp,4).g())r.keypoints.push({x:Fe(o,1,void 0,Ks,Yi)??0,y:Fe(o,2,void 0,Ks,Yi)??0,score:Fe(o,4,void 0,Ks,Yi)??0,label:mn(Fe(o,3,void 0,Ks))??""});return r}function ud(e){let t=[];for(let n of Ts(e,iv,1))t.push({x:He(n,1)??0,y:He(n,2)??0,z:He(n,3)??0,visibility:He(n,4)??0});return t}function Uc(e){let t=[];for(let n of Ts(e,nv,1))t.push({x:He(n,1)??0,y:He(n,2)??0,z:He(n,3)??0,visibility:He(n,4)??0});return t}function g1(e){return Array.from(e,(t=>t>127?t-256:t))}function _1(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}var Cu;sn[516587230]=[0,Je,vm,Ep,Ze],sn[518928384]=Ep;var UT=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function Rv(e){if(e)return!0;if(Cu===void 0)try{await WebAssembly.instantiate(UT),Cu=!0}catch{Cu=!1}return Cu}async function Iu(e,t,n){return{wasmLoaderPath:`${t}/${e}_${n=`wasm${n?"_module":""}${await Rv(n)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var Pr=class{};function Cv(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function x1(e){if(typeof importScripts!="function"){let t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(e.toString())}catch(t){if(!(t instanceof TypeError))throw t;{let n=self.import;n?await n(e.toString()):await import(e.toString())}}}function Iv(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function kt(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function v1(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);let[i,s]=Iv(t);return!e.l||i===e.i.canvas.width&&s===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=s),[i,s]}function y1(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.i.stringToNewUTF8(t[s]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(let s of i)e.i._free(s);e.i._free(t)}function Wi(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function js(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(s,r,o)=>{r?(n(i,o),i=[]):i.push(s)}}Pr.forVisionTasks=function(e,t=!1){return Iu("vision",e??Ru``,t)},Pr.forTextTasks=function(e,t=!1){return Iu("text",e??Ru``,t)},Pr.forGenAiTasks=function(e,t=!1){return Iu("genai",e??Ru``,t)},Pr.forAudioTasks=function(e,t=!1){return Iu("audio",e??Ru``,t)},Pr.isSimdSupported=function(e=!1){return Rv(e)};async function FT(e,t,n,i){return e=await(async(s,r,o,a,c)=>{if(r&&await x1(r),!self.ModuleFactory||o&&(await x1(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&c&&((r=self.Module).locateFile=c.locateFile,c.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=c.mainScriptUrlOrBlob)),c=await self.ModuleFactory(self.Module||c),self.ModuleFactory=self.Module=void 0,new s(c,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await e.o(i),e}function dp(e,t){let n=me(e.baseOptions,Wu,1)||new Wu;typeof t=="string"?(Se(n,2,Xc(t)),Se(n,1)):t instanceof Uint8Array&&(Se(n,1,Bp(t,!1)),Se(n,2)),Wt(e.baseOptions,0,1,n)}function S1(e){try{let t=e.H.length;if(t===1)throw Error(e.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+e.H.map((n=>n.message)).join(", "))}finally{e.H=[]}}function Rt(e,t){e.C=Math.max(e.C,t)}function dd(e,t){e.B=new Bn,Kn(e.B,2,"PassThroughCalculator"),Le(e.B,"free_memory"),ue(e.B,"free_memory_unused_out"),Be(t,"free_memory"),fi(t,e.B)}function Zo(e,t){Le(e.B,t),ue(e.B,t+"_unused_out")}function fd(e){e.g.addBoolToStream(!0,"free_memory",e.C)}var Cp=class{constructor(e){this.g=e,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){if(t){let n=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(me(this.baseOptions,Wu,1)?.g()||me(this.baseOptions,Wu,1)?.l()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=me(i.baseOptions,d1,3);if(!r){var o=r=new d1,a=new o1;Dc(o,4,Nu,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new cT,Dc(s,2,Nu,o)):(s=r,o=new o1,Dc(s,4,Nu,o))),Wt(i.baseOptions,0,3,r)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),dp(this,"/model.dat"),this.m(),this.L()}));if(n.modelAssetBuffer instanceof Uint8Array)dp(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){let s=[];for(var r=0;;){let{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(let o of s)i.set(o,r),r+=o.length;return i})(n.modelAssetBuffer).then((i=>{dp(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let e;if(this.g.ca((t=>{e=lT(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(e,t),this.B=void 0,S1(this)}finishProcessing(){this.g.finishProcessing(),S1(this)}close(){this.B=void 0,this.g.closeGraph()}};function Nn(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}Cp.prototype.close=Cp.prototype.close;var Ip=class{constructor(t,n,i,s){this.g=t,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};function M1(e,t,n){let i=e.g;if(n=Nn(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function b1(e,t){let n=e.g,i=Nn(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);let s=Nn(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.O),n.vertexAttribPointer(e.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);let r=Nn(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.L),n.vertexAttribPointer(e.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new Ip(n,i,s,r)}function Mm(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function Jc(e,t,n,i){return Mm(e,t),e.h||(e.m(),e.D()),n?(e.u||(e.u=b1(e,!0)),n=e.u):(e.A||(e.A=b1(e,!1)),n=e.A),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function ir(e,t,n){return Mm(e,t),e=Nn(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function pd(e,t,n){Mm(e,t),e.B||(e.B=Nn(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function bm(e){e.g?.bindFramebuffer(e.g.FRAMEBUFFER,null)}var ha=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let e=this.g;if(this.h=Nn(e.createProgram(),"Failed to create WebGL program"),this.X=M1(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.W=M1(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.O=e.getAttribLocation(this.h,"aVertex"),this.L=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){let e=this.g;e.deleteProgram(this.h),e.deleteShader(this.X),e.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}},OT=class extends ha{H(){return`
  precision mediump float;
  uniform sampler2D backgroundTexture;
  uniform sampler2D maskTexture;
  uniform sampler2D colorMappingTexture;
  varying vec2 vTex;
  void main() {
    vec4 backgroundColor = texture2D(backgroundTexture, vTex);
    float category = texture2D(maskTexture, vTex).r;
    vec4 categoryColor = texture2D(colorMappingTexture, vec2(category, 0.0));
    gl_FragColor = mix(backgroundColor, categoryColor, categoryColor.a);
  }
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.C=ir(this,e,e.LINEAR),e.activeTexture(e.TEXTURE2),this.j=ir(this,e,e.NEAREST)}m(){super.m();let e=this.g;this.P=Nn(e.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.U=Nn(e.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.M=Nn(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.M,0),e.uniform1i(this.P,1),e.uniform1i(this.U,2)}close(){this.C&&this.g.deleteTexture(this.C),this.j&&this.g.deleteTexture(this.j),super.close()}},BT=class extends ha{H(){return`
  precision mediump float;
  uniform sampler2D maskTexture;
  uniform sampler2D defaultTexture;
  uniform sampler2D overlayTexture;
  varying vec2 vTex;
  void main() {
    float confidence = texture2D(maskTexture, vTex).r;
    vec4 defaultColor = texture2D(defaultTexture, vTex);
    vec4 overlayColor = texture2D(overlayTexture, vTex);
    // Apply the alpha from the overlay and merge in the default color
    overlayColor = mix(defaultColor, overlayColor, overlayColor.a);
    gl_FragColor = mix(defaultColor, overlayColor, confidence);
  }
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.j=ir(this,e),e.activeTexture(e.TEXTURE2),this.C=ir(this,e)}m(){super.m();let e=this.g;this.M=Nn(e.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.P=Nn(e.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.I=Nn(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.I,0),e.uniform1i(this.M,1),e.uniform1i(this.P,2)}close(){this.j&&this.g.deleteTexture(this.j),this.C&&this.g.deleteTexture(this.C),super.close()}};function Ms(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Pp(e){var t=Ms(e,1);if(!t){if(t=Ms(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);let i=Jo(e);var n=wm(e);if(pd(n,i,Pv(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function Pv(e){let t=Ms(e,2);if(!t){let n=Jo(e);t=Dv(e);let i=Pp(e),s=Lv(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),Lp(e)}return t}function Jo(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=Nn(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function Lv(e){if(e=Jo(e),!Pu)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))Pu=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Pu=e.R16F}return Pu}function wm(e){return e.l||(e.l=new ha),e.l}function Dv(e){let t=Jo(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Ms(e,2);return n||(n=ir(wm(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Lp(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var Pu,tn=class{constructor(e,t,n,i,s,r,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--w1===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Ms(this,0)}ka(){return!!Ms(this,1)}R(){return!!Ms(this,2)}ja(){return(t=Ms(e=this,0))||(t=Pp(e),t=new Uint8Array(t.map((n=>Math.round(255*n)))),e.g.push(t)),t;var e,t}ia(){return Pp(this)}N(){return Pv(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let i=Jo(this),s=wm(this);i.activeTexture(i.TEXTURE1),n=ir(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=Lv(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),pd(s,i,n),Jc(s,i,!1,(()=>{Dv(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Lp(this)})),bm(s),Lp(this)}}e.push(n)}return new tn(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Jo(this).deleteTexture(Ms(this,2)),w1=-1}};tn.prototype.close=tn.prototype.close,tn.prototype.clone=tn.prototype.clone,tn.prototype.getAsWebGLTexture=tn.prototype.N,tn.prototype.getAsFloat32Array=tn.prototype.ia,tn.prototype.getAsUint8Array=tn.prototype.ja,tn.prototype.hasWebGLTexture=tn.prototype.R,tn.prototype.hasFloat32Array=tn.prototype.ka,tn.prototype.hasUint8Array=tn.prototype.Fa;var w1=250,kT={color:"white",lineWidth:4,radius:6};function fp(e){return{...kT,fillColor:(e=e||{}).color,...e}}function Ss(e,t){return e instanceof Function?e(t):e}function T1(e,t,n){return Math.max(Math.min(t,n),Math.min(Math.max(t,n),e))}function Rc(e){if(!e.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return e.l}function zc(e){if(!e.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return e.j}function E1(e,t,n){if(t.R())n(t.N());else{let i=t.ka()?t.ia():t.ja();e.m=e.m??new ha;let s=zc(e);n((e=new tn([i],t.m,!1,s.canvas,e.m,t.width,t.height)).N()),e.close()}}function A1(e,t,n,i){let s=(function(a){return a.g||(a.g=new OT),a.g})(e),r=zc(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;Jc(s,r,!0,(()=>{(function(c,l,h,d){let u=c.g;if(u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,l),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,c.C),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,h),c.I&&(function(f,m){if(f!==m)return!1;f=f.entries(),m=m.entries();for(let[S,g]of f){f=S;let p=g,M=m.next();if(M.done)return!1;let[w,y]=M.value;if(f!==w||p[0]!==y[0]||p[1]!==y[1]||p[2]!==y[2]||p[3]!==y[3])return!1}return!!m.next().done})(c.I,d))u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,c.j);else{c.I=d;let f=Array(1024).fill(0);d.forEach(((m,S)=>{if(m.length!==4)throw Error(`Color at index ${S} is not a four-channel value.`);f[4*S]=m[0],f[4*S+1]=m[1],f[4*S+2]=m[2],f[4*S+3]=m[3]})),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,c.j),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,256,1,0,u.RGBA,u.UNSIGNED_BYTE,new Uint8Array(f))}})(s,t,o,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);let a=s.g;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null)}))}function R1(e,t,n,i){let s=zc(e),r=(function(c){return c.h||(c.h=new BT),c.h})(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,a=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;Jc(r,s,!0,(()=>{var c=r.g;c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,t),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,r.j),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,o),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,r.C),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,a),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(c=r.g).activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,null)}))}var Fn=class{constructor(e,t){typeof CanvasRenderingContext2D<"u"&&e instanceof CanvasRenderingContext2D||e instanceof OffscreenCanvasRenderingContext2D?(this.l=e,this.j=t):this.j=e}ya(e,t){if(e){var n=Rc(this);t=fp(t),n.save();var i=n.canvas,s=0;for(let r of e)n.fillStyle=Ss(t.fillColor,{index:s,from:r}),n.strokeStyle=Ss(t.color,{index:s,from:r}),n.lineWidth=Ss(t.lineWidth,{index:s,from:r}),(e=new Path2D).arc(r.x*i.width,r.y*i.height,Ss(t.radius,{index:s,from:r}),0,2*Math.PI),n.fill(e),n.stroke(e),++s;n.restore()}}xa(e,t,n){if(e&&t){var i=Rc(this);n=fp(n),i.save();var s=i.canvas,r=0;for(let o of t){i.beginPath(),t=e[o.start];let a=e[o.end];t&&a&&(i.strokeStyle=Ss(n.color,{index:r,from:t,to:a}),i.lineWidth=Ss(n.lineWidth,{index:r,from:t,to:a}),i.moveTo(t.x*s.width,t.y*s.height),i.lineTo(a.x*s.width,a.y*s.height)),++r,i.stroke()}i.restore()}}ua(e,t){let n=Rc(this);t=fp(t),n.save(),n.beginPath(),n.lineWidth=Ss(t.lineWidth,{}),n.strokeStyle=Ss(t.color,{}),n.fillStyle=Ss(t.fillColor,{}),n.moveTo(e.originX,e.originY),n.lineTo(e.originX+e.width,e.originY),n.lineTo(e.originX+e.width,e.originY+e.height),n.lineTo(e.originX,e.originY+e.height),n.lineTo(e.originX,e.originY),n.stroke(),n.fill(),n.restore()}va(e,t,n=[0,0,0,255]){this.l?(function(i,s,r,o){let a=zc(i);E1(i,s,(c=>{A1(i,c,r,o),(c=Rc(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,e,n,t):A1(this,e.N(),n,t)}wa(e,t,n){this.l?(function(i,s,r,o){let a=zc(i);E1(i,s,(c=>{R1(i,c,r,o),(c=Rc(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,e,t,n):R1(this,e.N(),t,n)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};function qi(e,t){switch(t){case 0:return e.g.find((n=>n instanceof ImageData));case 1:return e.g.find((n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Nv(e){var t=qi(e,0);if(!t){t=$o(e);let n=md(e),i=new Uint8Array(e.width*e.height*4);pd(n,t,Uu(e)),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,i),bm(n),t=new ImageData(new Uint8ClampedArray(i.buffer),e.width,e.height),e.g.push(t)}return t}function Uu(e){let t=qi(e,2);if(!t){let n=$o(e);t=Fu(e);let i=qi(e,1)||Nv(e);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),Pc(e)}return t}function $o(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=Nn(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function md(e){return e.l||(e.l=new ha),e.l}function Fu(e){let t=$o(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=qi(e,2);return n||(n=ir(md(e),t),e.g.push(n),e.m=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Pc(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}function C1(e){let t=$o(e);return Jc(md(e),t,!0,(()=>(function(n,i){let s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();let r=s.width,o=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=o,n})(e,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(e.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return e.canvas.transferToImageBitmap()}))))}Fn.prototype.close=Fn.prototype.close,Fn.prototype.drawConfidenceMask=Fn.prototype.wa,Fn.prototype.drawCategoryMask=Fn.prototype.va,Fn.prototype.drawBoundingBox=Fn.prototype.ua,Fn.prototype.drawConnectors=Fn.prototype.xa,Fn.prototype.drawLandmarks=Fn.prototype.ya,Fn.lerp=function(e,t,n,i,s){return T1(i*(1-(e-t)/(n-t))+s*(1-(n-e)/(n-t)),i,s)},Fn.clamp=T1;var pn=class{constructor(e,t,n,i,s,r,o){this.g=e,this.j=t,this.m=n,this.canvas=i,this.l=s,this.width=r,this.height=o,(this.j||this.m)&&--I1===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ea(){return!!qi(this,0)}la(){return!!qi(this,1)}R(){return!!qi(this,2)}Ca(){return Nv(this)}Ba(){var e=qi(this,1);return e||(Uu(this),Fu(this),e=C1(this),Pc(this),this.g.push(e),this.j=!0),e}N(){return Uu(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof ImageData)n=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let i=$o(this),s=md(this);i.activeTexture(i.TEXTURE1),n=ir(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),pd(s,i,n),Jc(s,i,!1,(()=>{Fu(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Pc(this)})),bm(s),Pc(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);Uu(this),Fu(this),n=C1(this),Pc(this)}e.push(n)}return new pn(e,this.la(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&qi(this,1).close(),this.m&&$o(this).deleteTexture(qi(this,2)),I1=-1}};pn.prototype.close=pn.prototype.close,pn.prototype.clone=pn.prototype.clone,pn.prototype.getAsWebGLTexture=pn.prototype.N,pn.prototype.getAsImageBitmap=pn.prototype.Ba,pn.prototype.getAsImageData=pn.prototype.Ca,pn.prototype.hasWebGLTexture=pn.prototype.R,pn.prototype.hasImageBitmap=pn.prototype.la,pn.prototype.hasImageData=pn.prototype.Ea;var I1=250;function Ri(...e){return e.map((([t,n])=>({start:t,end:n})))}var zT=(function(e){return class extends e{Ja(){this.i._registerModelResourcesGraphService()}}})((P1=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:Cv()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){let t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){let n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),kt(this,i||"input_audio",(r=>{kt(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,e,t??0,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}ca(e){Wi(this,"__graph_config__",(t=>{e(t)})),kt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){let r=4*e.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(e,this.g/4),kt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,s)}))}addGpuBufferToStream(e,t,n){kt(this,t,(i=>{let[s,r]=v1(this,e,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(e,t,n){kt(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){kt(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){kt(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){kt(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){kt(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){kt(this,t,(i=>{kt(this,e,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(e,t,n){kt(this,t,(i=>{y1(this,Object.keys(e),(s=>{y1(this,Object.values(e),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){kt(this,n,(s=>{kt(this,t,(r=>{let o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){kt(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){kt(this,t,(i=>{let s=this.i._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of e)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(e,t,n){kt(this,t,(i=>{let s=this.i._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of e)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(e,t,n){kt(this,t,(i=>{let s=this.i._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of e)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(e,t,n){kt(this,t,(i=>{let s=this.i._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of e)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(e,t,n){kt(this,t,(i=>{let s=this.i._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of e)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(e,t,n){kt(this,t,(i=>{let s=this.i._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of e)kt(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(e,t){kt(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){kt(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){kt(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){kt(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){kt(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){kt(this,t,(n=>{kt(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){kt(this,n,(i=>{kt(this,t,(s=>{let r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(e,t){kt(this,t,(n=>{let i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of e)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){kt(this,t,(n=>{let i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of e)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){kt(this,t,(n=>{let i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of e)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){kt(this,t,(n=>{let i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of e)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){kt(this,t,(n=>{let i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of e)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){kt(this,t,(n=>{let i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of e)kt(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){Wi(this,e,t),kt(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){js(this,e,t),kt(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){Wi(this,e,t),kt(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){js(this,e,t),kt(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){Wi(this,e,t),kt(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){js(this,e,t),kt(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){Wi(this,e,t),kt(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){js(this,e,t),kt(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){Wi(this,e,t),kt(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){js(this,e,t),kt(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){Wi(this,e,t),kt(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){js(this,e,t),kt(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){Wi(this,e,t),kt(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){js(this,e,t),kt(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Wi(this,e,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),kt(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends P1{get ga(){return this.i}pa(e,t,n){kt(this,t,(i=>{let[s,r]=v1(this,e,i);this.ga._addBoundTextureAsImageToStream(i,s,r,n)}))}Z(e,t){Wi(this,e,t),kt(this,e,(n=>{this.ga._attachImageListener(n)}))}aa(e,t){js(this,e,t),kt(this,e,(n=>{this.ga._attachImageVectorListener(n)}))}})),P1,Ci=class extends zT{};async function fe(e,t,n){return(async function(i,s,r,o){return FT(i,s,r,o)})(e,n.canvas??(Cv()?void 0:document.createElement("canvas")),t,n)}function Uv(e,t,n,i){if(e.U){let r=new sv;if(n?.regionOfInterest){if(!e.oa)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");zt(r,1,(s.left+s.right)/2),zt(r,2,(s.top+s.bottom)/2),zt(r,4,s.right-s.left),zt(r,3,s.bottom-s.top)}else zt(r,1,.5),zt(r,2,.5),zt(r,4,1),zt(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(zt(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[o,a]=Iv(t);n=He(r,3)*a/o,s=He(r,4)*o/a,zt(r,4,n),zt(r,3,s)}}e.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",e.U,i)}e.g.pa(t,e.X,i??performance.now()),e.finishProcessing()}function Ii(e,t,n){if(e.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");Uv(e,t,n,e.C+1)}function ts(e,t,n,i){if(!e.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");Uv(e,t,n,i)}function Ko(e,t,n,i){var s=t.data;let r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return e=new tn([s],n,!1,e.g.i.canvas,e.P,r,t),i?e.clone():e}var jn=class extends Cp{constructor(e,t,n,i){super(e),this.g=e,this.X=t,this.U=n,this.oa=i,this.P=new ha}l(e,t=!0){if("runningMode"in e&&Se(this.baseOptions,2,Bc(!!e.runningMode&&e.runningMode!=="IMAGE")),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.P.close(),super.close()}};jn.prototype.close=jn.prototype.close;var ci=class extends jn{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Wt(e=this.h=new hd,0,1,t=new Ge),zt(this.h,2,.5),zt(this.h,3,.3)}get baseOptions(){return me(this.h,Ge,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&zt(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&zt(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}F(e,t){return this.j={detections:[]},Ii(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},ts(this,e,n,t),this.j}m(){var e=new ti;Be(e,"image_in"),Be(e,"norm_rect_in"),_e(e,"detections");let t=new Qn;ji(t,ST,this.h);let n=new Bn;Kn(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Le(n,"IMAGE:image_in"),Le(n,"NORM_RECT:norm_rect_in"),ue(n,"DETECTIONS:detections"),n.o(t),fi(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=ev(r),this.j.detections.push(Av(i));Rt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ci.prototype.detectForVideo=ci.prototype.G,ci.prototype.detect=ci.prototype.F,ci.prototype.setOptions=ci.prototype.o,ci.createFromModelPath=async function(e,t){return fe(ci,e,{baseOptions:{modelAssetPath:t}})},ci.createFromModelBuffer=function(e,t){return fe(ci,e,{baseOptions:{modelAssetBuffer:t}})},ci.createFromOptions=function(e,t){return fe(ci,e,t)};var Tm=Ri([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Em=Ri([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Am=Ri([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),Fv=Ri([474,475],[475,476],[476,477],[477,474]),Rm=Ri([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Cm=Ri([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Ov=Ri([469,470],[470,471],[471,472],[472,469]),Im=Ri([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),Bv=[...Tm,...Em,...Am,...Rm,...Cm,...Im],kv=Ri([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function L1(e){e.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var ze=class extends jn{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Wt(e=this.h=new lv,0,1,t=new Ge),this.A=new cv,Wt(this.h,0,3,this.A),this.u=new hd,Wt(this.h,0,2,this.u),Es(this.u,4,1),zt(this.u,2,.5),zt(this.A,2,.5),zt(this.h,4,.5)}get baseOptions(){return me(this.h,Ge,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return"numFaces"in e&&Es(this.u,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&zt(this.u,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&zt(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&zt(this.A,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}F(e,t){return L1(this),Ii(this,e,t),this.j}G(e,t,n){return L1(this),ts(this,e,n,t),this.j}m(){var e=new ti;Be(e,"image_in"),Be(e,"norm_rect"),_e(e,"face_landmarks");let t=new Qn;ji(t,bT,this.h);let n=new Bn;Kn(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Le(n,"IMAGE:image_in"),Le(n,"NORM_RECT:norm_rect"),ue(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),fi(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(let r of i)i=Zc(r),this.j.faceLandmarks.push(ud(i));Rt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{Rt(this,i)})),this.outputFaceBlendshapes&&(_e(e,"blendshapes"),ue(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=ld(r),this.j.faceBlendshapes.push(Sm(i.g()??[]));Rt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{Rt(this,i)}))),this.outputFacialTransformationMatrixes&&(_e(e,"face_geometry"),ue(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=me(i=MT(r),fT,2))&&this.j.facialTransformationMatrixes.push({rows:ui(i,1)??0??0,columns:ui(i,2)??0??0,data:Dr(i,3,Yi,Lr()).slice()??[]});Rt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{Rt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ze.prototype.detectForVideo=ze.prototype.G,ze.prototype.detect=ze.prototype.F,ze.prototype.setOptions=ze.prototype.o,ze.createFromModelPath=function(e,t){return fe(ze,e,{baseOptions:{modelAssetPath:t}})},ze.createFromModelBuffer=function(e,t){return fe(ze,e,{baseOptions:{modelAssetBuffer:t}})},ze.createFromOptions=function(e,t){return fe(ze,e,t)},ze.FACE_LANDMARKS_LIPS=Tm,ze.FACE_LANDMARKS_LEFT_EYE=Em,ze.FACE_LANDMARKS_LEFT_EYEBROW=Am,ze.FACE_LANDMARKS_LEFT_IRIS=Fv,ze.FACE_LANDMARKS_RIGHT_EYE=Rm,ze.FACE_LANDMARKS_RIGHT_EYEBROW=Cm,ze.FACE_LANDMARKS_RIGHT_IRIS=Ov,ze.FACE_LANDMARKS_FACE_OVAL=Im,ze.FACE_LANDMARKS_CONTOURS=Bv,ze.FACE_LANDMARKS_TESSELATION=kv;var Pm=Ri([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function D1(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function N1(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function U1(e,t=!0){let n=[];for(let s of e){var i=ld(s);e=[];for(let r of i.g())i=t&&ui(r,1)!=null?ui(r,1)??0:-1,e.push({score:He(r,2)??0,index:i,categoryName:mn(Fe(r,3))??""??"",displayName:mn(Fe(r,4))??""??""});n.push(e)}return n}var Xn=class extends jn{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Wt(e=this.j=new dv,0,1,t=new Ge),this.u=new _m,Wt(this.j,0,2,this.u),this.D=new gm,Wt(this.u,0,3,this.D),this.A=new uv,Wt(this.u,0,2,this.A),this.h=new wT,Wt(this.j,0,3,this.h),zt(this.A,2,.5),zt(this.u,4,.5),zt(this.D,2,.5)}get baseOptions(){return me(this.j,Ge,1)}set baseOptions(e){Wt(this.j,0,1,e)}o(e){if(Es(this.A,3,e.numHands??1),"minHandDetectionConfidence"in e&&zt(this.A,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&zt(this.u,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&zt(this.D,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new Fo,n=t,i=Rp(e.cannedGesturesClassifierOptions,me(this.h,Fo,3)?.l());Wt(n,0,2,i),Wt(this.h,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&me(this.h,Fo,3)?.g();return e.customGesturesClassifierOptions?(Wt(n=t=new Fo,0,2,i=Rp(e.customGesturesClassifierOptions,me(this.h,Fo,4)?.l())),Wt(this.h,0,4,t)):e.customGesturesClassifierOptions===void 0&&me(this.h,Fo,4)?.g(),this.l(e)}Ha(e,t){return D1(this),Ii(this,e,t),N1(this)}Ia(e,t,n){return D1(this),ts(this,e,n,t),N1(this)}m(){var e=new ti;Be(e,"image_in"),Be(e,"norm_rect"),_e(e,"hand_gestures"),_e(e,"hand_landmarks"),_e(e,"world_hand_landmarks"),_e(e,"handedness");let t=new Qn;ji(t,TT,this.j);let n=new Bn;Kn(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Le(n,"IMAGE:image_in"),Le(n,"NORM_RECT:norm_rect"),ue(n,"HAND_GESTURES:hand_gestures"),ue(n,"LANDMARKS:hand_landmarks"),ue(n,"WORLD_LANDMARKS:world_hand_landmarks"),ue(n,"HANDEDNESS:handedness"),n.o(t),fi(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i){i=Zc(r);let o=[];for(let a of Ts(i,iv,1))o.push({x:He(a,1)??0,y:He(a,2)??0,z:He(a,3)??0,visibility:He(a,4)??0});this.landmarks.push(o)}Rt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Rt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i){i=ko(r);let o=[];for(let a of Ts(i,nv,1))o.push({x:He(a,1)??0,y:He(a,2)??0,z:He(a,3)??0,visibility:He(a,4)??0});this.worldLandmarks.push(o)}Rt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Rt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...U1(i,!1)),Rt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{Rt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...U1(i)),Rt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function F1(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}Xn.prototype.recognizeForVideo=Xn.prototype.Ia,Xn.prototype.recognize=Xn.prototype.Ha,Xn.prototype.setOptions=Xn.prototype.o,Xn.createFromModelPath=function(e,t){return fe(Xn,e,{baseOptions:{modelAssetPath:t}})},Xn.createFromModelBuffer=function(e,t){return fe(Xn,e,{baseOptions:{modelAssetBuffer:t}})},Xn.createFromOptions=function(e,t){return fe(Xn,e,t)},Xn.HAND_CONNECTIONS=Pm;var Dn=class extends jn{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Wt(e=this.h=new _m,0,1,t=new Ge),this.u=new gm,Wt(this.h,0,3,this.u),this.j=new uv,Wt(this.h,0,2,this.j),Es(this.j,3,1),zt(this.j,2,.5),zt(this.u,2,.5),zt(this.h,4,.5)}get baseOptions(){return me(this.h,Ge,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return"numHands"in e&&Es(this.j,3,e.numHands??1),"minHandDetectionConfidence"in e&&zt(this.j,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&zt(this.h,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&zt(this.u,2,e.minHandPresenceConfidence??.5),this.l(e)}F(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ii(this,e,t),F1(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ts(this,e,n,t),F1(this)}m(){var e=new ti;Be(e,"image_in"),Be(e,"norm_rect"),_e(e,"hand_landmarks"),_e(e,"world_hand_landmarks"),_e(e,"handedness");let t=new Qn;ji(t,ET,this.h);let n=new Bn;Kn(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Le(n,"IMAGE:image_in"),Le(n,"NORM_RECT:norm_rect"),ue(n,"LANDMARKS:hand_landmarks"),ue(n,"WORLD_LANDMARKS:world_hand_landmarks"),ue(n,"HANDEDNESS:handedness"),n.o(t),fi(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i)i=Zc(r),this.landmarks.push(ud(i));Rt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Rt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i)i=ko(r),this.worldLandmarks.push(Uc(i));Rt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Rt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;let a=[];for(let c of i){i=ld(c);let l=[];for(let h of i.g())l.push({score:He(h,2)??0,index:ui(h,1)??0??-1,categoryName:mn(Fe(h,3))??""??"",displayName:mn(Fe(h,4))??""??""});a.push(l)}o.call(r,...a),Rt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Dn.prototype.detectForVideo=Dn.prototype.G,Dn.prototype.detect=Dn.prototype.F,Dn.prototype.setOptions=Dn.prototype.o,Dn.createFromModelPath=function(e,t){return fe(Dn,e,{baseOptions:{modelAssetPath:t}})},Dn.createFromModelBuffer=function(e,t){return fe(Dn,e,{baseOptions:{modelAssetBuffer:t}})},Dn.createFromOptions=function(e,t){return fe(Dn,e,t)},Dn.HAND_CONNECTIONS=Pm;var zv=Ri([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function O1(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function B1(e){try{if(!e.D)return e.h;e.D(e.h)}finally{fd(e)}}function Lu(e,t){e=Zc(e),t.push(ud(e))}var Ie=class extends jn{constructor(e,t){super(new Ci(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Wt(e=this.j=new _v,0,1,t=new Ge),this.I=new gm,Wt(this.j,0,2,this.I),this.W=new AT,Wt(this.j,0,3,this.W),this.u=new hd,Wt(this.j,0,4,this.u),this.O=new cv,Wt(this.j,0,5,this.O),this.A=new mv,Wt(this.j,0,6,this.A),this.M=new gv,Wt(this.j,0,7,this.M),zt(this.u,2,.5),zt(this.u,3,.3),zt(this.O,2,.5),zt(this.A,2,.5),zt(this.A,3,.3),zt(this.M,2,.5),zt(this.I,2,.5)}get baseOptions(){return me(this.j,Ge,1)}set baseOptions(e){Wt(this.j,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&zt(this.u,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&zt(this.u,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&zt(this.O,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&zt(this.A,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&zt(this.A,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&zt(this.M,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&zt(this.I,2,e.minHandLandmarksConfidence??.5),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:n,O1(this),Ii(this,e,i),B1(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.D=typeof n=="function"?n:i,O1(this),ts(this,e,s,t),B1(this)}m(){var e=new ti;Be(e,"input_frames_image"),_e(e,"pose_landmarks"),_e(e,"pose_world_landmarks"),_e(e,"face_landmarks"),_e(e,"left_hand_landmarks"),_e(e,"left_hand_world_landmarks"),_e(e,"right_hand_landmarks"),_e(e,"right_hand_world_landmarks");let t=new Qn,n=new n1;Kn(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))Se(s,2,Ku(r,0,kc));else{if(!(typeof r=="string"||r instanceof Zi||Fp(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Qs(s,2,Bp(r,!1),kr())}})(n,this.j.g());let i=new Bn;Kn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),jp(i,8,n1,n),Le(i,"IMAGE:input_frames_image"),ue(i,"POSE_LANDMARKS:pose_landmarks"),ue(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),ue(i,"FACE_LANDMARKS:face_landmarks"),ue(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),ue(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),ue(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),ue(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),fi(e,i),dd(this,e),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Lu(s,this.h.poseLandmarks),Rt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{Rt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=ko(s),o.push(Uc(s)),Rt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{Rt(this,s)})),this.outputPoseSegmentationMasks&&(ue(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Zo(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[Ko(this,s,!0,!this.D)],Rt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],Rt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Lu(s,this.h.faceLandmarks),Rt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{Rt(this,s)})),this.outputFaceBlendshapes&&(_e(e,"extra_blendshapes"),ue(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=ld(s),o.push(Sm(s.g()??[]))),Rt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{Rt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Lu(s,this.h.leftHandLandmarks),Rt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{Rt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=ko(s),o.push(Uc(s)),Rt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{Rt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Lu(s,this.h.rightHandLandmarks),Rt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{Rt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=ko(s),o.push(Uc(s)),Rt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{Rt(this,s)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ie.prototype.detectForVideo=Ie.prototype.G,Ie.prototype.detect=Ie.prototype.F,Ie.prototype.setOptions=Ie.prototype.o,Ie.createFromModelPath=function(e,t){return fe(Ie,e,{baseOptions:{modelAssetPath:t}})},Ie.createFromModelBuffer=function(e,t){return fe(Ie,e,{baseOptions:{modelAssetBuffer:t}})},Ie.createFromOptions=function(e,t){return fe(Ie,e,t)},Ie.HAND_CONNECTIONS=Pm,Ie.POSE_CONNECTIONS=zv,Ie.FACE_LANDMARKS_LIPS=Tm,Ie.FACE_LANDMARKS_LEFT_EYE=Em,Ie.FACE_LANDMARKS_LEFT_EYEBROW=Am,Ie.FACE_LANDMARKS_LEFT_IRIS=Fv,Ie.FACE_LANDMARKS_RIGHT_EYE=Rm,Ie.FACE_LANDMARKS_RIGHT_EYEBROW=Cm,Ie.FACE_LANDMARKS_RIGHT_IRIS=Ov,Ie.FACE_LANDMARKS_FACE_OVAL=Im,Ie.FACE_LANDMARKS_CONTOURS=Bv,Ie.FACE_LANDMARKS_TESSELATION=kv;var li=class extends jn{constructor(e,t){super(new Ci(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},Wt(e=this.h=new xv,0,1,t=new Ge)}get baseOptions(){return me(this.h,Ge,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return Wt(this.h,0,2,Rp(e,me(this.h,pm,2))),this.l(e)}sa(e,t){return this.j={classifications:[]},Ii(this,e,t),this.j}ta(e,t,n){return this.j={classifications:[]},ts(this,e,n,t),this.j}m(){var e=new ti;Be(e,"input_image"),Be(e,"norm_rect"),_e(e,"classifications");let t=new Qn;ji(t,RT,this.h);let n=new Bn;Kn(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Le(n,"IMAGE:input_image"),Le(n,"NORM_RECT:norm_rect"),ue(n,"CLASSIFICATIONS:classifications"),n.o(t),fi(e,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=NT(gT(i)),Rt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};li.prototype.classifyForVideo=li.prototype.ta,li.prototype.classify=li.prototype.sa,li.prototype.setOptions=li.prototype.o,li.createFromModelPath=function(e,t){return fe(li,e,{baseOptions:{modelAssetPath:t}})},li.createFromModelBuffer=function(e,t){return fe(li,e,{baseOptions:{modelAssetBuffer:t}})},li.createFromOptions=function(e,t){return fe(li,e,t)};var qn=class extends jn{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect",!0),this.h=new vv,this.embeddings={embeddings:[]},Wt(e=this.h,0,1,t=new Ge)}get baseOptions(){return me(this.h,Ge,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){var t=this.h,n=me(this.h,u1,2);return n=n?n.clone():new u1,e.l2Normalize!==void 0?Se(n,1,Bc(e.l2Normalize)):"l2Normalize"in e&&Se(n,1),e.quantize!==void 0?Se(n,2,Bc(e.quantize)):"quantize"in e&&Se(n,2),Wt(t,0,2,n),this.l(e)}za(e,t){return Ii(this,e,t),this.embeddings}Aa(e,t,n){return ts(this,e,n,t),this.embeddings}m(){var e=new ti;Be(e,"image_in"),Be(e,"norm_rect"),_e(e,"embeddings_out");let t=new Qn;ji(t,CT,this.h);let n=new Bn;Kn(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Le(n,"IMAGE:image_in"),Le(n,"NORM_RECT:norm_rect"),ue(n,"EMBEDDINGS:embeddings_out"),n.o(t),fi(e,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=vT(i),this.embeddings=(function(r){return{embeddings:Ts(r,xT,1).map((o=>{let a={headIndex:ui(o,3)??0??-1,headName:mn(Fe(o,4))??""??""};var c=o.v;return xx(c,0|c[Ft],h1,ap(o,1))!==void 0?(o=Dr(o=me(o,h1,ap(o,1),void 0),1,Yi,Lr()),a.floatEmbedding=o.slice()):(c=new Uint8Array(0),a.quantizedEmbedding=me(o,_T,ap(o,2),void 0)?.na()?.h()??c),a})),timestampMs:Ev(Fe(r,2,void 0,void 0,Bu)??fx)}})(i),Rt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};qn.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=_1(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=_1(g1(e.quantizedEmbedding),g1(t.quantizedEmbedding))}return e},qn.prototype.embedForVideo=qn.prototype.Aa,qn.prototype.embed=qn.prototype.za,qn.prototype.setOptions=qn.prototype.o,qn.createFromModelPath=function(e,t){return fe(qn,e,{baseOptions:{modelAssetPath:t}})},qn.createFromModelBuffer=function(e,t){return fe(qn,e,{baseOptions:{modelAssetBuffer:t}})},qn.createFromOptions=function(e,t){return fe(qn,e,t)};var Dp=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};function GT(e){let t=(function(n){return Ts(n,Bn,1)})(e.ca()).filter((n=>(mn(Fe(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(me(t[0],Qn,7)?.j()?.g()??new Map).forEach(((n,i)=>{e.u[Number(i)]=mn(Fe(n,1))??""}))}function k1(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function z1(e){try{let t=new Dp(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{fd(e)}}Dp.prototype.close=Dp.prototype.close;var On=class extends jn{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new ym,this.A=new yv,Wt(this.h,0,3,this.A),Wt(e=this.h,0,1,t=new Ge)}get baseOptions(){return me(this.h,Ge,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?Se(this.h,2,Xc(e.displayNamesLocale)):"displayNamesLocale"in e&&Se(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}L(){GT(this)}segment(e,t,n){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,k1(this),Ii(this,e,i),z1(this)}La(e,t,n,i){let s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,k1(this),ts(this,e,s,t),z1(this)}Da(){return this.u}m(){var e=new ti;Be(e,"image_in"),Be(e,"norm_rect");let t=new Qn;ji(t,Mv,this.h);let n=new Bn;Kn(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Le(n,"IMAGE:image_in"),Le(n,"NORM_RECT:norm_rect"),n.o(t),fi(e,n),dd(this,e),this.outputConfidenceMasks&&(_e(e,"confidence_masks"),ue(n,"CONFIDENCE_MASKS:confidence_masks"),Zo(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Ko(this,r,!0,!this.j))),Rt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Rt(this,i)}))),this.outputCategoryMask&&(_e(e,"category_mask"),ue(n,"CATEGORY_MASK:category_mask"),Zo(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Ko(this,i,!1,!this.j),Rt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Rt(this,i)}))),_e(e,"quality_scores"),ue(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Rt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};On.prototype.getLabels=On.prototype.Da,On.prototype.segmentForVideo=On.prototype.La,On.prototype.segment=On.prototype.segment,On.prototype.setOptions=On.prototype.o,On.createFromModelPath=function(e,t){return fe(On,e,{baseOptions:{modelAssetPath:t}})},On.createFromModelBuffer=function(e,t){return fe(On,e,{baseOptions:{modelAssetBuffer:t}})},On.createFromOptions=function(e,t){return fe(On,e,t)};var Np=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};Np.prototype.close=Np.prototype.close;var Xi=class extends jn{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new ym,this.u=new yv,Wt(this.h,0,3,this.u),Wt(e=this.h,0,1,t=new Ge)}get baseOptions(){return me(this.h,Ge,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}segment(e,t,n,i){let s=typeof n!="function"?n:{};if(this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.C+1,i=new bv,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new up;Qs(r,3,Bc(!0),!1),Qs(r,1,Ic(t.keypoint.x),0),Qs(r,2,Ic(t.keypoint.y),0),Dc(i,1,Ap,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{let a=new PT;for(r of t.scribble)Qs(t=new up,3,Bc(!0),!1),Qs(t,1,Ic(r.x),0),Qs(t,2,Ic(r.y),0),jp(a,1,up,t);Dc(i,2,Ap,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",n),Ii(this,e,s);t:{try{let a=new Np(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{fd(this)}o=void 0}return o}m(){var e=new ti;Be(e,"image_in"),Be(e,"roi_in"),Be(e,"norm_rect_in");let t=new Qn;ji(t,Mv,this.h);let n=new Bn;Kn(n,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),Le(n,"IMAGE:image_in"),Le(n,"ROI:roi_in"),Le(n,"NORM_RECT:norm_rect_in"),n.o(t),fi(e,n),dd(this,e),this.outputConfidenceMasks&&(_e(e,"confidence_masks"),ue(n,"CONFIDENCE_MASKS:confidence_masks"),Zo(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Ko(this,r,!0,!this.j))),Rt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Rt(this,i)}))),this.outputCategoryMask&&(_e(e,"category_mask"),ue(n,"CATEGORY_MASK:category_mask"),Zo(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Ko(this,i,!1,!this.j),Rt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Rt(this,i)}))),_e(e,"quality_scores"),ue(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Rt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Xi.prototype.segment=Xi.prototype.segment,Xi.prototype.setOptions=Xi.prototype.o,Xi.createFromModelPath=function(e,t){return fe(Xi,e,{baseOptions:{modelAssetPath:t}})},Xi.createFromModelBuffer=function(e,t){return fe(Xi,e,{baseOptions:{modelAssetBuffer:t}})},Xi.createFromOptions=function(e,t){return fe(Xi,e,t)};var hi=class extends jn{constructor(e,t){super(new Ci(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Wt(e=this.h=new wv,0,1,t=new Ge)}get baseOptions(){return me(this.h,Ge,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?Se(this.h,2,Xc(e.displayNamesLocale)):"displayNamesLocale"in e&&Se(this.h,2),e.maxResults!==void 0?Es(this.h,3,e.maxResults):"maxResults"in e&&Se(this.h,3),e.scoreThreshold!==void 0?zt(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&Se(this.h,4),e.categoryAllowlist!==void 0?zu(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&Se(this.h,5),e.categoryDenylist!==void 0?zu(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&Se(this.h,6),this.l(e)}F(e,t){return this.j={detections:[]},Ii(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},ts(this,e,n,t),this.j}m(){var e=new ti;Be(e,"input_frame_gpu"),Be(e,"norm_rect"),_e(e,"detections");let t=new Qn;ji(t,LT,this.h);let n=new Bn;Kn(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Le(n,"IMAGE:input_frame_gpu"),Le(n,"NORM_RECT:norm_rect"),ue(n,"DETECTIONS:detections"),n.o(t),fi(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=ev(r),this.j.detections.push(Av(i));Rt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};hi.prototype.detectForVideo=hi.prototype.G,hi.prototype.detect=hi.prototype.F,hi.prototype.setOptions=hi.prototype.o,hi.createFromModelPath=async function(e,t){return fe(hi,e,{baseOptions:{modelAssetPath:t}})},hi.createFromModelBuffer=function(e,t){return fe(hi,e,{baseOptions:{modelAssetBuffer:t}})},hi.createFromOptions=function(e,t){return fe(hi,e,t)};var Up=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((e=>{e.close()}))}};function G1(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function V1(e){try{let t=new Up(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.u)return t;e.u(t)}finally{fd(e)}}Up.prototype.close=Up.prototype.close;var Yn=class extends jn{constructor(e,t){super(new Ci(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Wt(e=this.h=new Tv,0,1,t=new Ge),this.A=new gv,Wt(this.h,0,3,this.A),this.j=new mv,Wt(this.h,0,2,this.j),Es(this.j,4,1),zt(this.j,2,.5),zt(this.A,2,.5),zt(this.h,4,.5)}get baseOptions(){return me(this.h,Ge,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return"numPoses"in e&&Es(this.j,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&zt(this.j,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&zt(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&zt(this.A,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:n,G1(this),Ii(this,e,i),V1(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,G1(this),ts(this,e,s,t),V1(this)}m(){var e=new ti;Be(e,"image_in"),Be(e,"norm_rect"),_e(e,"normalized_landmarks"),_e(e,"world_landmarks"),_e(e,"segmentation_masks");let t=new Qn;ji(t,DT,this.h);let n=new Bn;Kn(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Le(n,"IMAGE:image_in"),Le(n,"NORM_RECT:norm_rect"),ue(n,"NORM_LANDMARKS:normalized_landmarks"),ue(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),fi(e,n),dd(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(let r of i)i=Zc(r),this.landmarks.push(ud(i));Rt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],Rt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(let r of i)i=ko(r),this.worldLandmarks.push(Uc(i));Rt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],Rt(this,i)})),this.outputSegmentationMasks&&(ue(n,"SEGMENTATION_MASK:segmentation_masks"),Zo(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>Ko(this,r,!0,!this.u))),Rt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],Rt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Yn.prototype.detectForVideo=Yn.prototype.G,Yn.prototype.detect=Yn.prototype.F,Yn.prototype.setOptions=Yn.prototype.o,Yn.createFromModelPath=function(e,t){return fe(Yn,e,{baseOptions:{modelAssetPath:t}})},Yn.createFromModelBuffer=function(e,t){return fe(Yn,e,{baseOptions:{modelAssetBuffer:t}})},Yn.createFromOptions=function(e,t){return fe(Yn,e,t)},Yn.POSE_CONNECTIONS=zv;var ei=Uint8Array,ua=Uint16Array,VT=Int32Array,Gv=new ei([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Vv=new ei([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),HT=new ei([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Hv=function(e,t){for(var n=new ua(31),i=0;i<31;++i)n[i]=t+=1<<e[i-1];for(var s=new VT(n[30]),i=1;i<30;++i)for(var r=n[i];r<n[i+1];++r)s[r]=r-n[i]<<5|i;return{b:n,r:s}},Wv=Hv(Gv,2),Xv=Wv.b,WT=Wv.r;Xv[28]=258,WT[258]=28;var qv=Hv(Vv,0),XT=qv.b,xI=qv.r,Nm=new ua(32768);for(xe=0;xe<32768;++xe)As=(xe&43690)>>1|(xe&21845)<<1,As=(As&52428)>>2|(As&13107)<<2,As=(As&61680)>>4|(As&3855)<<4,Nm[xe]=((As&65280)>>8|(As&255)<<8)>>1;var As,xe,$c=(function(e,t,n){for(var i=e.length,s=0,r=new ua(t);s<i;++s)e[s]&&++r[e[s]-1];var o=new ua(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(n){a=new ua(1<<t);var c=15-t;for(s=0;s<i;++s)if(e[s])for(var l=s<<4|e[s],h=t-e[s],d=o[e[s]-1]++<<h,u=d|(1<<h)-1;d<=u;++d)a[Nm[d]>>c]=l}else for(a=new ua(i),s=0;s<i;++s)e[s]&&(a[s]=Nm[o[e[s]-1]++]>>15-e[s]);return a}),Kc=new ei(288);for(xe=0;xe<144;++xe)Kc[xe]=8;var xe;for(xe=144;xe<256;++xe)Kc[xe]=9;var xe;for(xe=256;xe<280;++xe)Kc[xe]=7;var xe;for(xe=280;xe<288;++xe)Kc[xe]=8;var xe,Yv=new ei(32);for(xe=0;xe<32;++xe)Yv[xe]=5;var xe,qT=$c(Kc,9,1),YT=$c(Yv,5,1),Lm=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},Pi=function(e,t,n){var i=t/8|0;return(e[i]|e[i+1]<<8)>>(t&7)&n},Dm=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},ZT=function(e){return(e+7)/8|0},JT=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new ei(e.subarray(t,n))},$T=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Li=function(e,t,n){var i=new Error(t||$T[e]);if(i.code=e,Error.captureStackTrace&&Error.captureStackTrace(i,Li),!n)throw i;return i},KT=function(e,t,n,i){var s=e.length,r=i?i.length:0;if(!s||t.f&&!t.l)return n||new ei(0);var o=!n,a=o||t.i!=2,c=t.i;o&&(n=new ei(s*3));var l=function(Tt){var Et=n.length;if(Tt>Et){var Yt=new ei(Math.max(Et*2,Tt));Yt.set(n),n=Yt}},h=t.f||0,d=t.p||0,u=t.b||0,f=t.l,m=t.d,S=t.m,g=t.n,p=s*8;do{if(!f){h=Pi(e,d,1);var M=Pi(e,d+1,3);if(d+=3,M)if(M==1)f=qT,m=YT,S=9,g=5;else if(M==2){var w=Pi(e,d,31)+257,y=Pi(e,d+10,15)+4,A=w+Pi(e,d+5,31)+1;d+=14;for(var E=new ei(A),_=new ei(19),b=0;b<y;++b)_[HT[b]]=Pi(e,d+b*3,7);d+=y*3;for(var U=Lm(_),I=(1<<U)-1,N=$c(_,U,1),b=0;b<A;){var z=N[Pi(e,d,I)];d+=z&15;var H=z>>4;if(H<16)E[b++]=H;else{var C=0,B=0;for(H==16?(B=3+Pi(e,d,3),d+=2,C=E[b-1]):H==17?(B=3+Pi(e,d,7),d+=3):H==18&&(B=11+Pi(e,d,127),d+=7);B--;)E[b++]=C}}var V=E.subarray(0,w),F=E.subarray(w);S=Lm(V),g=Lm(F),f=$c(V,S,1),m=$c(F,g,1)}else Li(1);else{var H=ZT(d)+4,et=e[H-4]|e[H-3]<<8,X=H+et;if(X>s){c&&Li(0);break}a&&l(u+et),n.set(e.subarray(H,X),u),t.b=u+=et,t.p=d=X*8,t.f=h;continue}if(d>p){c&&Li(0);break}}a&&l(u+131072);for(var J=(1<<S)-1,tt=(1<<g)-1,Mt=d;;Mt=d){var C=f[Dm(e,d)&J],Ct=C>>4;if(d+=C&15,d>p){c&&Li(0);break}if(C||Li(2),Ct<256)n[u++]=Ct;else if(Ct==256){Mt=d,f=null;break}else{var q=Ct-254;if(Ct>264){var b=Ct-257,at=Gv[b];q=Pi(e,d,(1<<at)-1)+Xv[b],d+=at}var bt=m[Dm(e,d)&tt],Lt=bt>>4;bt||Li(3),d+=bt&15;var F=XT[Lt];if(Lt>3){var at=Vv[Lt];F+=Dm(e,d)&(1<<at)-1,d+=at}if(d>p){c&&Li(0);break}a&&l(u+131072);var ct=u+q;if(u<F){var Nt=r-F,he=Math.min(F,ct);for(Nt+u<0&&Li(3);u<he;++u)n[u]=i[Nt+u]}for(;u<ct;++u)n[u]=n[u-F]}}t.l=f,t.p=Mt,t.b=u,t.f=h,f&&(h=1,t.m=S,t.d=m,t.n=g)}while(!h);return u!=n.length&&o?JT(n,0,u):n.subarray(0,u)},jT=new ei(0),QT=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&Li(6,"invalid gzip data");var t=e[3],n=10;t&4&&(n+=(e[10]|e[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!e[n++]);return n+(t&2)},tE=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0};function Zv(e,t){var n=QT(e);return n+8>e.length&&Li(6,"invalid gzip data"),KT(e.subarray(n,-8),{i:2},t&&t.out||new ei(tE(e)),t&&t.dictionary)}var eE=typeof TextDecoder<"u"&&new TextDecoder,nE=0;try{eE.decode(jT,{stream:!0}),nE=1}catch{}var jc={model:[["13f035cf486545ce86496fa899d7e1fece25d7fc8e9e5c1aaf30252522c322d9",491520],["6b324f3f78cbf1182fbdab734322c5955d4753abf4ca4ecc498a6a96d6f8b75f",491520],["6f2504465ddaba3da0b7a69ca547288ae6e80aa9a88fc6dd200288107f66d36c",491520],["ba5ec47bd1df45acaf23ffe05d096845d9f7102ea8a21a6603497486c642844e",491520],["c86405dff16cd034d421c75983965cc6ac753fd8f6fbb3f760bf0d4eb511344d",491520],["4021e6db3cea8c796cea0d1cf2637da4269aacb87f796738d73f263f802646df",491520],["15a0655f1b5832c55e9aad1888a19648c94e0b9f20be0f74c112f284ffbcddfb",491520],["b89d14677f5287f23f226940382106fb52d3945cdf25e91afb24b35e981ea0a9",135005]],fast:[["8485a3d2d0fb519425a9be4cb976e26016af3530d1e8543874d9a15b3bfa50a0",491520],["f5b8313f86ddb2fb37465597fa073337e293f94c360c90cf4513afc36afaa670",491520],["111f089dcb3e022b3787a8f475ba2f3829ab302e494ddd6d2cc03a74dd6b60ce",491520],["5a44c02bd3f6f5fd0b408a317ea0f9430bf4d0aabb82c29206eebe69d94cbd12",491520],["e73632e3fb6283c48d75538d480e3789cb9b69f1b540316339037833acf78c5a",491520],["e0b71e60dac33896eaadb21e2dc44af5d3004f9f06d2bc03d84b54d66db02585",491520],["50b42374ffc0cf8db182e03df9132b39f83e294d0d60327bf86c01285f740d1a",324844]],compat:[["0d70d3c84431cb54606259a2c64bedd925227b53862d84cfe61ab4cb996b2f25",491520],["00a422bf7d2043719f9eb08a676581a7f0f143b357c836c6f618be0a48418f02",491520],["d9af881aba23830fe07d0f22cd61c368c015c20ff27fe5a48ba1f39f8e97223d",491520],["b540b311d37a9191c302fd10049f98e988cee2cadf4ce74d04e1856b47459f49",491520],["4c8f3d2bdb6732df0ce67c4f00993077f3b54f8d0df8133e63e940e6f28e821a",491520],["4cc936c2018cdec062ab9fd607efff4ac7cdc289708f8aa36e32947a96c8408d",491520],["82586c10ab87be86a4917bbe20680d010d8f3194fea2421a231995490c5b5f7b",235323]]};var el=new Map,gd,Qc,Xr=0,tl=()=>{};async function iE([e,t],n){if(el.has(e))return;let i="../public/gestures/"+e.slice(0,16)+".bin";for(let s=0;s<3;s++){let a=function(){clearTimeout(o),o=setTimeout(()=>r.abort(),14e3)},r=new AbortController,o;try{a();let c=await fetch(i,{signal:r.signal,cache:s?"reload":"force-cache"});if(!c.ok)throw Error("HTTP "+c.status);let l;if(c.body?.getReader){l=new Uint8Array(t);let d=c.body.getReader(),u=0;for(;;){let{done:f,value:m}=await d.read();if(f)break;a(),l.set(m,u),u+=m.length,n(e,u)}if(u!==t)throw Error("Incomplete part")}else l=new Uint8Array(await c.arrayBuffer());let h=new Uint8Array(await crypto.subtle.digest("SHA-256",l));if(Array.from(h,d=>d.toString(16).padStart(2,"0")).join("")!==e)throw Error("Bad part");el.set(e,l);return}catch(c){if(s===2)throw c;tl(Xr,!0),await new Promise(l=>setTimeout(l,650*(s+1)))}finally{clearTimeout(o)}}}async function sE(){let e=await Pr.forVisionTasks(new URL("../vendor/mp035",import.meta.url).href),t=e.wasmBinaryPath.includes("nosimd")?jc.compat:jc.fast,n=[...t,...jc.model],i=n.reduce((l,h)=>l+h[1],0),s=new Map;function r(l,h){s.set(l,h);let d=n.reduce((f,[m,S])=>f+(el.has(m)?S:s.get(m)||0),0),u=Math.min(99,Math.floor(d*100/i));u>Xr&&(Xr=u,tl(Xr,!1))}let o=0,a;async function c(){for(;!a&&o<n.length;){let l=n[o++];try{await iE(l,r),r(...l)}catch(h){a=h;return}}}if(await Promise.all([c(),c(),c()]),a)throw a;return Xr=100,{wasm:e,runtime:t}}function Jv(){return gd||(gd=sE().catch(e=>{throw gd=null,e})),gd}async function $v(e){let t=await new Blob(e.map(([n])=>el.get(n))).arrayBuffer();return Zv(new Uint8Array(t))}async function rE({wasm:e,runtime:t}){let[n,i]=await Promise.all([$v(t),$v(jc.model)]),s=URL.createObjectURL(new Blob([n],{type:"application/wasm"}));try{let r=await Dn.createFromOptions({...e,wasmBinaryPath:s},{baseOptions:{modelAssetBuffer:i,delegate:"CPU"},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.35,minHandPresenceConfidence:.4,minTrackingConfidence:.4});return el.clear(),r}finally{URL.revokeObjectURL(s)}}var $e=e=>document.getElementById(e),es=$e("video"),rr=$e("overlay"),Di=rr.getContext("2d"),da=document.createElement("canvas"),Kv=da.getContext("2d",{alpha:!1,willReadFrequently:!0}),oE=[[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[0,17]];function aE(e){Di.strokeStyle="#ffd6e7",Di.fillStyle="#fff9eb",Di.lineWidth=3.5;for(let t of oE){Di.beginPath();for(let n of t)Di.lineTo(e[n].x,e[n].y);Di.stroke()}for(let t of e)Di.beginPath(),Di.arc(t.x,t.y,5,0,Math.PI*2),Di.fill()}function jv(e){let t=(s,r)=>Math.hypot(e[s].x-e[r].x,e[s].y-e[r].y),n=Math.max(1,t(5,17),t(0,9)*.75),i=[8,12,16,20].filter(s=>t(s,0)>t(s-2,0)*1.12&&t(s,s-3)>t(s-2,s-3)*1.46).length;return i>=1&&t(4,8)<n*.37?"\u634F\u5408":i===4&&t(4,5)>n*.53&&t(4,17)>n*1.15?"\u5F20\u5F00\u624B\u638C":["\u63E1\u62F3","\u4E00\u6307","\u4E24\u6307","\u4E09\u6307","\u56DB\u6307"][i]}function Qv({act:e,moveHand:t,chooseByHand:n}){let i=0,s,r,o="user",a=!1,c=/MicroMessenger/i.test(navigator.userAgent)?"\u70B9\u5FAE\u4FE1\u53F3\u4E0A\u89D2\u300C\xB7\xB7\xB7\u300D\uFF0C\u9009\u62E9\u5728\u6D4F\u89C8\u5668\u6253\u5F00":"\u8BD5\u8BD5\u5207\u6362\u955C\u5934\uFF0C\u6216\u7528\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00";function l(f,m){$e("gesture").textContent=f,$e("connection").textContent=m,document.body.classList.toggle("notified",!!m)}function h(f){$e("camera-inset").classList.toggle("mini",f),$e("preview").hidden=!f}function d(f="\u6444\u50CF\u5934\u5DF2\u5173\u95ED \xB7 \u53EF\u7EE7\u7EED\u89E6\u63A7"){i++,a=!1,tl=()=>{},clearTimeout(s),clearTimeout(r),es.srcObject?.getTracks().forEach(m=>m.stop()),es.srcObject=null,Di.clearRect(0,0,rr.width,rr.height),document.body.classList.remove("tracking"),$e("start").hidden=!1,$e("stop").hidden=!0,$e("camera-inset").hidden=!0,h(!1),t(0),l("",f)}async function u(){if(a)return;if(!window.WebAssembly||!window.crypto?.subtle)return d("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u624B\u52BF\uFF0C\u8BF7\u7528\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00");if(!navigator.mediaDevices?.getUserMedia)return d("\u8BF7\u7528\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00\u94FE\u63A5\uFF0C\u5E76\u5141\u8BB8\u6444\u50CF\u5934");let f=++i;a=!0,document.body.classList.add("tracking"),$e("start").hidden=!0,$e("stop").hidden=!1,$e("camera-inset").hidden=!1,$e("switch").disabled=!0,l("\u8BF7\u6C42\u6743\u9650","\u8BF7\u5141\u8BB8\u4F7F\u7528\u6444\u50CF\u5934");let m="camera";Jv().catch(()=>{});try{let B=function(){if(f!==i)return;let V=performance.now(),F=es.videoWidth,et=es.videoHeight;if(es.readyState<2||!F||!et){if(++N>55)return d("\u6444\u50CF\u5934\u753B\u9762\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5\u6216\u7528\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00");s=setTimeout(B,100);return}N=0;let X=Math.min(1,576/Math.max(F,et)),J=Math.round(F*X),tt=Math.round(et*X);(rr.width!==J||rr.height!==tt)&&(rr.width=J,rr.height=tt);let Mt=Math.min(F,et)*.84,Ct=z?Mt:F,q=z?Mt:et,at=(F-Ct)*.5,bt=(et-q)*.5,Lt=z?384:J,ct=z?384:tt;(da.width!==Lt||da.height!==ct)&&(da.width=Lt,da.height=ct);let Nt;try{Kv.drawImage(es,at,bt,Ct,q,0,0,Lt,ct),Nt=y.detectForVideo(da,V)}catch(Tt){return console.warn("Frame processing failed",Tt.name),d("\u8BC6\u522B\u65E0\u6CD5\u8FD0\u884C\uFF0C\u8BF7\u7528\u7CFB\u7EDF\u6D4F\u89C8\u5668\u91CD\u65B0\u6253\u5F00")}Di.clearRect(0,0,J,tt);let he=Nt.landmarks.map(Tt=>Tt.map(Et=>({x:(at+Et.x*Ct)*J/F,y:(bt+Et.y*q)*tt/et})));if($e("camera-inset").classList.contains("mini")||he.forEach(aE),he.length){U=V,I=0,A=!1;let Tt=he[0],Et=jv(Tt);if(he.length===2&&Et==="\u5F20\u5F00\u624B\u638C"&&jv(he[1])===Et){let nt=Math.abs(Tt[9].x-he[1][9].x)/J;nt>.42?Et="\u53CC\u638C\u62C9\u5F00":nt<.29?Et="\u53CC\u638C\u5408\u62E2":Et="\u53CC\u638C"}let Yt=M?1-Tt[9].x/J:Tt[9].x/J;Et!==E&&(E=Et,_=0);let j=document.querySelector("dialog[open]")||document.body.classList.contains("playing"),rt=document.body.dataset.mode==="scene";if(!rt&&!j&&he.length===1&&["\u5F20\u5F00\u624B\u638C","\u56DB\u6307"].includes(Et)&&V>C){if(H=H.filter(nt=>V-nt.t<640),H.push({x:Yt,t:V}),H.length>=3&&Math.abs(Yt-H[0].x)>.165){let nt=Yt<H[0].x;e(nt?"next":"prev"),C=V+800,H=[],l(nt?"\u5411\u5DE6\u6325":"\u5411\u53F3\u6325",nt?"\u4E0B\u4E00\u5F20":"\u4E0A\u4E00\u5F20")}}else H=[];if(++_>=3){if(Et!==b&&(t(0),b=Et,!j)){let nt=["\u4E00\u6307","\u4E24\u6307","\u4E09\u6307","\u56DB\u6307"].indexOf(Et);rt&&nt>=0?n(nt):Et==="\u63E1\u62F3"||Et==="\u53CC\u638C\u5408\u62E2"?rt?n(0):e("scene"):Et==="\u634F\u5408"?e("pick"):Et==="\u53CC\u638C\u62C9\u5F00"&&e("all")}!j&&rt&&Et==="\u5F20\u5F00\u624B\u638C"&&t((Yt-.5)*1.5),V>C&&l(Et,"")}else!b&&V>C&&l("\u5DF2\u770B\u5230\u624B","")}else{++I%6===0&&(z=!z,A=!Kv.getImageData(0,Math.floor(ct/2),Lt,1).data.some((Yt,j)=>j%4!==3&&Yt>15));let Tt=V-U;Tt>450&&(H=[],b==="\u5F20\u5F00\u624B\u638C"&&t(0),b=E="",_=0,l("\u5BFB\u627E\u624B\u638C",A?"\u53D6\u666F\u8FC7\u6697\uFF0C\u8BD5\u8BD5\u5207\u6362\u955C\u5934\u6216\u6362\u5230\u4EAE\u5904":Tt>7500?c:Tt>2400?"\u79FB\u5230\u4EAE\u5904\uFF0C\u624B\u638C\u9760\u8FD1\u4E00\u4E9B\uFF0C\u9732\u51FA\u624B\u8155":"\u4E00\u6307\u770B\u6811\uFF0C\u4E24\u6307\u7231\u5FC3\uFF0C\u634F\u5408\u770B\u7167\u7247"))}s=setTimeout(B,Math.max(18,82-(performance.now()-V)))},S={facingMode:{ideal:o},width:{ideal:640},height:{ideal:480},frameRate:{ideal:24}},g;try{g=await navigator.mediaDevices.getUserMedia({video:S,audio:!1})}catch(V){if(V.name!=="OverconstrainedError"||f!==i)throw V;g=await navigator.mediaDevices.getUserMedia({video:!0,audio:!1})}if(f!==i){g.getTracks().forEach(V=>V.stop());return}let p=g.getVideoTracks()[0];p.onended=()=>{i===f&&d("\u6444\u50CF\u5934\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u91CD\u65B0\u5F00\u542F")},es.srcObject=g,es.muted=!0;let M=(p.getSettings?.().facingMode||o)!=="environment";if(es.style.transform=rr.style.transform=M?"scaleX(-1)":"none",m="video",l("\u8FDE\u63A5\u4E2D","\u6B63\u5728\u8BFB\u53D6\u6444\u50CF\u5934\u753B\u9762\u2026"),r=setTimeout(()=>d("\u65E0\u6CD5\u8BFB\u53D6\u753B\u9762\uFF0C\u8BF7\u7528\u624B\u673A\u6D4F\u89C8\u5668\u6253\u5F00"),12e3),await es.play(),i!==f)return;clearTimeout(r),$e("switch").disabled=!1,m="download",tl=(V,F)=>l(V+"%",(F?"\u7F51\u7EDC\u6CE2\u52A8\uFF0C\u6B63\u5728\u7EED\u4F20":"\u6B63\u5728\u4E0B\u8F7D\u624B\u52BF\u6A21\u578B")+" \xB7 "+V+"%"),Xr<100&&tl(Xr,!1);let w=await Jv();if(f!==i)return;m="model",l("\u542F\u52A8\u4E2D","\u624B\u52BF\u6587\u4EF6\u5DF2\u5C31\u7EEA\uFF0C\u6B63\u5728\u542F\u52A8\u8BC6\u522B\u2026"),r=setTimeout(()=>{Qc=null,d("\u8BC6\u522B\u5F15\u64CE\u542F\u52A8\u8D85\u65F6\uFF0C\u8BF7\u7528\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00")},25e3),Qc||(Qc=rE(w).catch(V=>{throw Qc=null,V}));let y=await Qc;if(f!==i)return;clearTimeout(r),l("\u5BFB\u627E\u624B\u638C","\u4E00\u6307\u770B\u6811\uFF0C\u4E24\u6307\u7231\u5FC3\uFF0C\u634F\u5408\u770B\u7167\u7247");let A=!1,E="",_=0,b="",U=performance.now(),I=0,N=0,z=!1,H=[],C=0;B()}catch(S){if(f!==i)return;console.warn(m,S.name),d(m==="download"?"\u4E0B\u8F7D\u4E2D\u65AD\uFF0C\u70B9\u300C\u5F00\u542F\u624B\u52BF\u300D\u7EE7\u7EED\u4E0B\u8F7D":m==="model"?"\u8BC6\u522B\u5F15\u64CE\u672A\u542F\u52A8\uFF0C\u8BF7\u7528\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00":S.name==="NotAllowedError"?"\u8BF7\u5728\u7CFB\u7EDF\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u6444\u50CF\u5934\u540E\u91CD\u8BD5":"\u6444\u50CF\u5934\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7528\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00")}}$e("start").onclick=u,$e("stop").onclick=()=>d(),$e("switch").onclick=()=>{o=o==="user"?"environment":"user",d(),u()},$e("hide-camera").onclick=()=>h(!0),$e("preview").onclick=()=>h(!1),window.addEventListener("pagehide",()=>{a&&d()})}var Gt=e=>document.getElementById(e),ar=document.body,cE={note:'<path d="M9 18V6l12-3v12M9 9l12-3"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="18" cy="15" rx="3" ry="2.5"/>',star:'<path d="M12 1Q13 11 23 12Q13 13 12 23Q11 13 1 12Q11 11 12 1Z"/>',again:'<path d="M3 11a9 9 0 1 1 2.3 7.2M3 4v7h7"/>',grid:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',trash:'<path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',spark:'<path d="M10 21C-9 9 5 3 10 9c6-6 18 0 0 12Z"/><path fill="currentColor" stroke="none" d="M18 0q1 5 6 6-5 1-6 6-1-5-6-6 5-1 6-6ZM5 0l1 3 3 1-3 1-1 3-1-3-3-1 3-1Z"/>'};for(let e of document.querySelectorAll("[data-icon]")){let t=e.dataset.icon;e.outerHTML='<svg aria-hidden="true" viewBox="0 0 24 24">'+(cE[t]||'<use href="../vendor/tabler/icons.svg#'+t+'"></use>')+"</svg>"}function iy(){let e="\u5723\u8BDE\u6765\u4FE1",t="\u5723\u8BDE\u559C\u4E50\u{1F384}\u613F\u4F60\u5C81\u5C81\u5E73\u5B89\uFF0C\u4E07\u4E8B\u8212\u6717\u3002";if(location.hash.length>1)try{let i=Uint8Array.from(atob(location.hash.slice(1).replaceAll("-","+").replaceAll("_","/")),o=>o.charCodeAt(0)),[s,r]=new TextDecoder().decode(i).split("|");s&&r&&(e=s+"\u4E13\u5C5E",t=r)}catch{}Gt("who").textContent=e,Gt("wishes").replaceChildren();let n=t.replace(/🎄|。|回响，|安然，/gu,i=>i+`
`).split(`
`).filter(Boolean);for(let[i,s]of n.entries()){let r=document.createElement("span");r.textContent=s,r.style.setProperty("--wait",.33+i*.39+"s"),Gt("wishes").append(r)}}iy();addEventListener("hashchange",iy);function sy(){let e=ar.classList.toggle("focus");Gt("zoom").setAttribute("aria-pressed",String(e)),Gt("zoom").title=Gt("zoom").ariaLabel=e?"\u9000\u51FA\u6C89\u6D78":"\u6C89\u6D78\u6A21\u5F0F"}Gt("zoom").onclick=sy;Gt("skip").onclick=Tu;Gt("restart").onclick=Gt("gift").onclick=()=>S_();Gt("help").onclick=()=>Gt("guide").showModal();Gt("close").onclick=Gt("ok").onclick=()=>Gt("guide").close();var Ni;Gt("world").onpointerdown=e=>{e.isPrimary&&(e.currentTarget.setPointerCapture(e.pointerId),Ni={id:e.pointerId,x:e.clientX,y:e.clientY,d:0})};Gt("world").onpointermove=e=>{if(Ni?.id!==e.pointerId)return;let t=e.clientX-Ni.x,n=e.clientY-Ni.y;Ni.d+=Math.hypot(t,n),Ni.x=e.clientX,Ni.y=e.clientY,ar.classList.contains("opening")||M_(t,n)};Gt("world").onpointerup=e=>{Ni?.id===e.pointerId&&Ni.d<9&&!ar.classList.contains("opening")&&w_(),Ni=null};Gt("world").onpointercancel=()=>{Ni=null};var nl=Gt("album"),il=Gt("picker"),Ke=[],or=0,ty,fa;function _d(e){Gt("toast").textContent=e,clearTimeout(ty),ty=setTimeout(()=>Gt("toast").textContent="",3500)}var lE=new Promise((e,t)=>{let n=indexedDB.open("glow-album-"+ar.dataset.sky,1);n.onupgradeneeded=()=>n.result.createObjectStore("pictures",{keyPath:"id",autoIncrement:!0}),n.onsuccess=()=>e(n.result),n.onerror=n.onblocked=()=>t()}).catch(()=>null);async function Um(e,t){let n=await lE;if(!n)throw Error("storage unavailable");return new Promise((i,s)=>{let r=n.transaction("pictures",e==="getAll"?"readonly":"readwrite"),a=r.objectStore("pictures")[e](t);r.oncomplete=()=>i(a.result),r.onabort=r.onerror=()=>s()})}function Fm(){Gt("choose").querySelector("span").textContent=Ke.length?"\u6211\u7684\u7167\u7247":"\u6DFB\u52A0\u7167\u7247",Ke.some(e=>!e.id)?Gt("privacy").textContent="\u672C\u673A\u5B58\u50A8\u4E0D\u53EF\u7528\uFF0C\u90E8\u5206\u7167\u7247\u4EC5\u672C\u6B21\u6253\u5F00\u53EF\u89C1\u3002":Gt("privacy").textContent="\u7167\u7247\u53EA\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\uFF0C\u4E0D\u4F1A\u968F\u94FE\u63A5\u5206\u4EAB\u3002"}var hE=Um("getAll").then(e=>{for(let t of e)Ke.push({id:t.id,url:URL.createObjectURL(t.blob)});Fm()}).catch(()=>{});async function uE(e){let t=new Image,n=URL.createObjectURL(e);try{t.src=n,await t.decode();let i=Math.min(1,1600/Math.max(t.naturalWidth,t.naturalHeight)),s=document.createElement("canvas");s.width=Math.max(1,Math.round(t.naturalWidth*i)),s.height=Math.max(1,Math.round(t.naturalHeight*i));let r=s.getContext("2d");return r.fillStyle="#fff3f5",r.fillRect(0,0,s.width,s.height),r.drawImage(t,0,0,s.width,s.height),await new Promise((o,a)=>s.toBlob(c=>c?o(c):a(),"image/jpeg",.9))}finally{URL.revokeObjectURL(n)}}function Rs(e,t=or,n=1){Ke.length||(e="scene");let i=e==="scene",s=e==="all";if(nl.hidden=i,ar.dataset.mode=e,Gt("photos").hidden=!s,Gt("single").hidden=s||i,Gt("remove").hidden=Gt("all").hidden=s,Gt("photos").replaceChildren(),i){Gt("picture").removeAttribute("src");return}if(or=(t+Ke.length)%Ke.length,Gt("albumTitle").textContent=s?"\u6211\u7684\u76F8\u518C":or+1+" / "+Ke.length,s){Ke.forEach((o,a)=>{let c=document.createElement("button"),l=new Image;l.alt="\u7167\u7247 "+(a+1),l.loading="lazy",l.src=o.url,c.append(l),c.onclick=()=>Rs("one",a),Gt("photos").append(c)});return}Gt("prev").hidden=Gt("next").hidden=Ke.length===1;let r=Gt("picture");r.src=Ke[or].url,matchMedia("(prefers-reduced-motion:reduce)").matches||r.animate([{opacity:0,transform:"translateX("+n*45+"px) rotate("+n*4+"deg) scale(.84)"},{opacity:1,transform:"none"}],{duration:400,easing:"cubic-bezier(.14,.86,.27,1)"})}function sl(e){if(ar.classList.contains("opening"))return;if(e==="scene"){Rs("scene"),Eu(!1);return}if(!Ke.length){_d("\u5148\u70B9\u300C\u6DFB\u52A0\u7167\u7247\u300D\u9009\u62E9\u559C\u6B22\u7684\u7167\u7247");return}if(e==="all")return Rs("all");let t=e==="prev"?-1:e==="pick"&&nl.hidden?0:1;Rs("one",or+t,t||1)}Gt("choose").onclick=()=>Ke.length?Rs("one"):il.click();Gt("more").onclick=()=>il.click();il.onchange=async()=>{let e=Array.from(il.files);if(il.value="",!e.length)return;Gt("choose").disabled=Gt("more").disabled=!0,await hE;let t=Ke.length;for(let n of e)try{let i=await uE(n),s=await Um("add",{blob:i}).catch(()=>null);Ke.push({id:s,url:URL.createObjectURL(i)})}catch{}Gt("choose").disabled=Gt("more").disabled=!1,Fm(),Ke.length>t&&Rs("one",t),Ke.length-t!==e.length&&_d("\u6709\u56FE\u7247\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u53EF\u8BD5\u8BD5 JPG \u6216 PNG")};Gt("remove").onclick=async()=>{let e=Ke[or];if(!(!e||!confirm("\u4ECE\u6B64\u76F8\u518C\u79FB\u9664\u8FD9\u5F20\u7167\u7247\uFF1F\u8BBE\u5907\u91CC\u7684\u539F\u56FE\u4F1A\u4FDD\u7559\u3002"))){if(e.id)try{await Um("delete",e.id)}catch{return _d("\u672A\u80FD\u79FB\u9664\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5")}URL.revokeObjectURL(e.url),Ke.splice(Ke.indexOf(e),1),or=Math.max(0,Math.min(or,Ke.length-1)),Fm(),Rs("one")}};Gt("back").onclick=()=>Rs("scene");for(let e of["next","prev","all"])Gt(e).onclick=()=>sl(e);Gt("single").onpointerdown=e=>{!e.isPrimary||e.target.closest("button")||(e.currentTarget.setPointerCapture(e.pointerId),fa={x:e.clientX,y:e.clientY})};Gt("single").onpointerup=e=>{if(!fa)return;let t=e.clientX-fa.x,n=e.clientY-fa.y;Math.abs(t)>Math.max(38,Math.abs(n)*1.2)&&sl(t<0?"next":"prev"),fa=null};Gt("single").onpointercancel=()=>{fa=null};addEventListener("keydown",e=>{Gt("guide").open||(e.key==="Escape"?nl.hidden?ar.classList.contains("focus")?sy():Tu():Rs("scene"):e.key==="ArrowLeft"&&!nl.hidden?sl("prev"):e.key==="ArrowRight"&&!nl.hidden&&sl("next"))});Qv({act:sl,moveHand:b_,chooseByHand:e=>{!ar.classList.contains("opening")&&e<2&&Eu(e===1)}});var qr,ey,ny=[76,79,83,86,88,83,79,0,74,78,81,83,86,81,78,0,72,76,79,83,84,83,79,76,71,74,78,81,79,78,74,0];Gt("music").onclick=async()=>{let e=Gt("music").getAttribute("aria-pressed")==="false";if(e){let n=function(){let i=ny[t++%ny.length],s=qr.currentTime;if(i)for(let[r,o]of[[1,.085],[2.01,.022],[3.98,.007]]){let a=qr.createOscillator(),c=qr.createGain();a.frequency.value=440*2**((i-69)/12)*r,c.gain.setValueAtTime(1e-4,s),c.gain.exponentialRampToValueAtTime(o,s+.022),c.gain.exponentialRampToValueAtTime(1e-4,s+2.9/r),a.connect(c).connect(qr.destination),a.start(s),a.stop(s+3)}};try{qr=new(window.AudioContext||window.webkitAudioContext),await qr.resume()}catch{return _d("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u64AD\u653E\u97F3\u4E50")}let t=0;n(),ey=setInterval(n,425)}else clearInterval(ey),qr.close();Gt("music").setAttribute("aria-pressed",String(e)),Gt("music").title=Gt("music").ariaLabel=e?"\u5173\u95ED\u97F3\u4E50":"\u5F00\u542F\u97F3\u4E50"};
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
