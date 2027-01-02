"use strict";(()=>{var Qm=Object.defineProperty;var jm=(s,t,e)=>t in s?Qm(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var x=(s,t,e)=>jm(s,typeof t!="symbol"?t+"":t,e);var rr=globalThis.process?.env??{},wn={maker:"friend",room:"forest",guest:"old"};rr.MAKER&&(wn.maker=rr.MAKER);rr.ROOM&&(wn.room=rr.ROOM);rr.GUEST&&(wn.guest=rr.GUEST);var lf=0,Ic=1,cf=2;var Ea=1,uf=2,Pr=3,Nn=0,si=1,_i=2,Gs=0,Ir=1,Lc=2,Dc=3,Nc=4,mn=5;var Jn=100,df=101,ff=102,pf=103,mf=104,gf=200,Mi=201,xf=202,vf=203,Fc=204,bs=205,yf=206,_f=207,Mf=208,bf=209,Sf=210,wf=211,Tf=212,Ef=213,Af=214,Qo=0,jo=1,th=2,_r=3,eh=4,ih=5,nh=6,sh=7,kc=0,Rf=1,Cf=2,Ji=0,Uc=1,Oc=2,Bc=3,zc=4,Vc=5,Hc=6,Gc=7;var Wc=300,Qn=301,Ss=302,Aa=303,Ra=304,Mr=1e3,An=1001,rh=1002,Ie=1003,Rh=1004;var qc=1005;var ke=1006,Pf=1007;var jn=1008;var Di=1009,$c=1010,Xc=1011,Lr=1012,Ch=1013,Ni=1014,Qi=1015,Je=1016,Ph=1017,Ih=1018,Ws=1020,Yc=35902,Zc=35899,Kc=1021,Jc=1022,Fi=1023,Pn=1026,Fn=1027,Dr=1028,Lh=1029,ws=1030,Dh=1031;var Nh=1033,Ca=33776,Pa=33777,Ia=33778,La=33779,Fh=35840,kh=35841,Uh=35842,Oh=35843,Bh=36196,zh=37492,Vh=37496,Hh=37488,Gh=37489,Da=37490,Wh=37491,qh=37808,$h=37809,Xh=37810,Yh=37811,Zh=37812,Kh=37813,Jh=37814,Qh=37815,jh=37816,tl=37817,el=37818,il=37819,nl=37820,sl=37821,rl=36492,al=36494,ol=36495,hl=36283,ll=36284,Na=36285,cl=36286;var aa=2300,ah=2301,Ko=2302,wc=2303,Tc=2400,Ec=2401,Ac=2402;var If=3200;var Qc=0,Lf=1,gn="",Pi="srgb",zs="srgb-linear",oa="linear",pe="srgb";var Jo=7680;var Df=519,Nf=512,Ff=513,kf=514,Fa=515,Uf=516,Of=517,jc=518,tu=519,Bf=35044,eu=35048;var ki="300 es",Zi=2e3,ha=2001;function t0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var e0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(e0.Float16Array=Float16Array);function i0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function la(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function zf(){let s=la("canvas");return s.style.display="block",s}var kd={},br=null;function iu(...s){let t="THREE."+s.shift();br?br("log",t,...s):console.log(t,...s)}function Vf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Bt(...s){s=Vf(s);let t="THREE."+s.shift();if(br)br("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ut(...s){s=Vf(s);let t="THREE."+s.shift();if(br)br("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Rn(...s){let t=s.join(" ");t in kd||(kd[t]=!0,Bt(...s))}function Hf(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Gf={[Qo]:Qo,[th]:nh,[eh]:eh,[_r]:ih,[jo]:jo,[nh]:th,[sh]:sh,[ih]:_r},In=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ec=Math.PI/180,oh=180/Math.PI;function ka(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ci[s&255]+ci[s>>8&255]+ci[s>>16&255]+ci[s>>24&255]+"-"+ci[t&255]+ci[t>>8&255]+"-"+ci[t>>16&15|64]+ci[t>>24&255]+"-"+ci[e&63|128]+ci[e>>8&255]+"-"+ci[e>>16&255]+ci[e>>24&255]+ci[i&255]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]).toLowerCase()}function ee(s,t,e){return Math.max(t,Math.min(e,s))}function n0(s,t){return(s%t+t)%t}function ic(s,t,e){return(1-e)*s+e*t}function ul(s){return Math.pow(2,Math.floor(Math.log2(s)))}function nu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function s0(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=nu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function r0(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=nu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var hu=class hu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hu.prototype.isVector2=!0;var Nt=hu,Ki=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let h=i[n+0],l=i[n+1],c=i[n+2],u=i[n+3],f=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||h!==f||l!==m||c!==g){let p=h*f+l*m+c*g+u*v;p<0&&(f=-f,m=-m,g=-g,v=-v,p=-p);let d=1-o;if(p<.9995){let y=Math.acos(p),M=Math.sin(y);d=Math.sin(d*y)/M,o=Math.sin(o*y)/M,h=h*d+f*o,l=l*d+m*o,c=c*d+g*o,u=u*d+v*o}else{h=h*d+f*o,l=l*d+m*o,c=c*d+g*o,u=u*d+v*o;let y=1/Math.sqrt(h*h+l*l+c*c+u*u);h*=y,l*=y,c*=y,u*=y}}t[e]=h,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],h=i[n+1],l=i[n+2],c=i[n+3],u=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+c*u+h*m-l*f,t[e+1]=h*g+c*f+l*u-o*m,t[e+2]=l*g+c*m+o*f-h*u,t[e+3]=c*g-o*u-h*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,h=Math.sin,l=o(i/2),c=o(n/2),u=o(r/2),f=h(i/2),m=h(n/2),g=h(r/2);switch(a){case"XYZ":this._x=f*c*u+l*m*g,this._y=l*m*u-f*c*g,this._z=l*c*g+f*m*u,this._w=l*c*u-f*m*g;break;case"YXZ":this._x=f*c*u+l*m*g,this._y=l*m*u-f*c*g,this._z=l*c*g-f*m*u,this._w=l*c*u+f*m*g;break;case"ZXY":this._x=f*c*u-l*m*g,this._y=l*m*u+f*c*g,this._z=l*c*g+f*m*u,this._w=l*c*u-f*m*g;break;case"ZYX":this._x=f*c*u-l*m*g,this._y=l*m*u+f*c*g,this._z=l*c*g-f*m*u,this._w=l*c*u+f*m*g;break;case"YZX":this._x=f*c*u+l*m*g,this._y=l*m*u+f*c*g,this._z=l*c*g-f*m*u,this._w=l*c*u-f*m*g;break;case"XZY":this._x=f*c*u-l*m*g,this._y=l*m*u-f*c*g,this._z=l*c*g+f*m*u,this._w=l*c*u+f*m*g;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],h=e[9],l=e[2],c=e[6],u=e[10],f=i+o+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(c-h)*m,this._y=(r-l)*m,this._z=(a-n)*m}else if(i>o&&i>u){let m=2*Math.sqrt(1+i-o-u);this._w=(c-h)/m,this._x=.25*m,this._y=(n+a)/m,this._z=(r+l)/m}else if(o>u){let m=2*Math.sqrt(1+o-i-u);this._w=(r-l)/m,this._x=(n+a)/m,this._y=.25*m,this._z=(h+c)/m}else{let m=2*Math.sqrt(1+u-i-o);this._w=(a-n)/m,this._x=(r+l)/m,this._y=(h+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,h=e._y,l=e._z,c=e._w;return this._x=i*c+a*o+n*l-r*h,this._y=n*c+a*h+r*o-i*l,this._z=r*c+a*l+i*h-n*o,this._w=a*c-i*o-n*h-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let h=1-e;if(o<.9995){let l=Math.acos(o),c=Math.sin(l);h=Math.sin(h*l)/c,e=Math.sin(e*l)/c,this._x=this._x*h+i*e,this._y=this._y*h+n*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+i*e,this._y=this._y*h+n*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lu=class lu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ud.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ud.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,h=t.w,l=2*(a*n-o*i),c=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+h*l+a*u-o*c,this.y=i+h*c+o*l-r*u,this.z=n+h*u+r*c-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,h=e.z;return this.x=n*h-r*o,this.y=r*a-i*h,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nc.copy(this).projectOnVector(t),this.sub(nc)}reflect(t){return this.sub(nc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lu.prototype.isVector3=!0;var F=lu,nc=new F,Ud=new Ki,cu=class cu{constructor(t,e,i,n,r,a,o,h,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,h,l)}set(t,e,i,n,r,a,o,h,l){let c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=r,c[5]=h,c[6]=i,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],h=i[6],l=i[1],c=i[4],u=i[7],f=i[2],m=i[5],g=i[8],v=n[0],p=n[3],d=n[6],y=n[1],M=n[4],b=n[7],E=n[2],w=n[5],_=n[8];return r[0]=a*v+o*y+h*E,r[3]=a*p+o*M+h*w,r[6]=a*d+o*b+h*_,r[1]=l*v+c*y+u*E,r[4]=l*p+c*M+u*w,r[7]=l*d+c*b+u*_,r[2]=f*v+m*y+g*E,r[5]=f*p+m*M+g*w,r[8]=f*d+m*b+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],h=t[6],l=t[7],c=t[8];return e*a*c-e*o*l-i*r*c+i*o*h+n*r*l-n*a*h}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],h=t[6],l=t[7],c=t[8],u=c*a-o*l,f=o*h-c*r,m=l*r-a*h,g=e*u+i*f+n*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(n*l-c*i)*v,t[2]=(o*i-n*a)*v,t[3]=f*v,t[4]=(c*e-n*h)*v,t[5]=(n*r-o*e)*v,t[6]=m*v,t[7]=(i*h-l*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let h=Math.cos(r),l=Math.sin(r);return this.set(i*h,i*l,-i*(h*a+l*o)+a+t,-n*l,n*h,-n*(-l*a+h*o)+o+e,0,0,1),this}scale(t,e){return Rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sc.makeScale(t,e)),this}rotate(t){return Rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sc.makeRotation(-t)),this}translate(t,e){return Rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};cu.prototype.isMatrix3=!0;var zt=cu,sc=new zt,Od=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bd=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function a0(){let s={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(n.r=Zn(n.r),n.g=Zn(n.g),n.b=Zn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(n.r=yr(n.r),n.g=yr(n.g),n.b=yr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===gn?oa:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[zs]:{primaries:t,whitePoint:i,transfer:oa,toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pi},outputColorSpaceConfig:{drawingBufferColorSpace:Pi}},[Pi]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pi}}}),s}var te=a0();function Zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function yr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ar,hh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ar===void 0&&(ar=la("canvas")),ar.width=t.width,ar.height=t.height;let n=ar.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ar}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=la("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zn(e[i]/255)*255):e[i]=Zn(e[i]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},o0=0,Sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=ka(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(rc(n[a].image)):r.push(rc(n[a]))}else r=rc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function rc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?hh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var h0=0,ac=new F,xi=class s extends In{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=An,n=An,r=ke,a=jn,o=Fi,h=Di,l=s.DEFAULT_ANISOTROPY,c=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=ka(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ac).x}get height(){return this.source.getSize(ac).y}get depth(){return this.source.getSize(ac).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mr:t.x=t.x-Math.floor(t.x);break;case An:t.x=t.x<0?0:1;break;case rh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mr:t.y=t.y-Math.floor(t.y);break;case An:t.y=t.y<0?0:1;break;case rh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xi.DEFAULT_IMAGE=null;xi.DEFAULT_MAPPING=Wc;xi.DEFAULT_ANISOTROPY=1;var uu=class uu{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,h=t.elements,l=h[0],c=h[4],u=h[8],f=h[1],m=h[5],g=h[9],v=h[2],p=h[6],d=h[10];if(Math.abs(c-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,b=(m+1)/2,E=(d+1)/2,w=(c+f)/4,_=(u+v)/4,S=(g+p)/4;return M>b&&M>E?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=w/i,r=_/i):b>E?b<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(b),i=w/n,r=S/n):E<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(E),i=_/r,n=S/r),this.set(i,n,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-c)*(f-c));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-v)/y,this.z=(f-c)/y,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};uu.prototype.isVector4=!0;var Jt=uu,lh=class extends In{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Jt(0,0,t,e),this.scissorTest=!1,this.viewport=new Jt(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new xi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],h=o.images?o.images[0]:o.image;h.width=t,h.height=e,h.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=h.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Sr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ce=class extends lh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ca=class extends xi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gs=class extends xi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ah=class Ah{constructor(t,e,i,n,r,a,o,h,l,c,u,f,m,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,h,l,c,u,f,m,g,v,p)}set(t,e,i,n,r,a,o,h,l,c,u,f,m,g,v,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=n,d[1]=r,d[5]=a,d[9]=o,d[13]=h,d[2]=l,d[6]=c,d[10]=u,d[14]=f,d[3]=m,d[7]=g,d[11]=v,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ah().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),a=1/or.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),h=Math.cos(n),l=Math.sin(n),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*c,m=a*u,g=o*c,v=o*u;e[0]=h*c,e[4]=-h*u,e[8]=l,e[1]=m+g*l,e[5]=f-v*l,e[9]=-o*h,e[2]=v-f*l,e[6]=g+m*l,e[10]=a*h}else if(t.order==="YXZ"){let f=h*c,m=h*u,g=l*c,v=l*u;e[0]=f+v*o,e[4]=g*o-m,e[8]=a*l,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=m*o-g,e[6]=v+f*o,e[10]=a*h}else if(t.order==="ZXY"){let f=h*c,m=h*u,g=l*c,v=l*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*c,e[9]=v-f*o,e[2]=-a*l,e[6]=o,e[10]=a*h}else if(t.order==="ZYX"){let f=a*c,m=a*u,g=o*c,v=o*u;e[0]=h*c,e[4]=g*l-m,e[8]=f*l+v,e[1]=h*u,e[5]=v*l+f,e[9]=m*l-g,e[2]=-l,e[6]=o*h,e[10]=a*h}else if(t.order==="YZX"){let f=a*h,m=a*l,g=o*h,v=o*l;e[0]=h*c,e[4]=v-f*u,e[8]=g*u+m,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-l*c,e[6]=m*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*h,m=a*l,g=o*h,v=o*l;e[0]=h*c,e[4]=-u,e[8]=l*c,e[1]=f*u+v,e[5]=a*c,e[9]=m*u-g,e[2]=g*u-m,e[6]=o*c,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(l0,t,c0)}lookAt(t,e,i){let n=this.elements;return Ri.subVectors(t,e),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),ds.crossVectors(i,Ri),ds.lengthSq()===0&&(Math.abs(i.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),ds.crossVectors(i,Ri)),ds.normalize(),So.crossVectors(Ri,ds),n[0]=ds.x,n[4]=So.x,n[8]=Ri.x,n[1]=ds.y,n[5]=So.y,n[9]=Ri.y,n[2]=ds.z,n[6]=So.z,n[10]=Ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],h=i[8],l=i[12],c=i[1],u=i[5],f=i[9],m=i[13],g=i[2],v=i[6],p=i[10],d=i[14],y=i[3],M=i[7],b=i[11],E=i[15],w=n[0],_=n[4],S=n[8],C=n[12],R=n[1],I=n[5],U=n[9],D=n[13],O=n[2],B=n[6],X=n[10],H=n[14],Q=n[3],Y=n[7],tt=n[11],rt=n[15];return r[0]=a*w+o*R+h*O+l*Q,r[4]=a*_+o*I+h*B+l*Y,r[8]=a*S+o*U+h*X+l*tt,r[12]=a*C+o*D+h*H+l*rt,r[1]=c*w+u*R+f*O+m*Q,r[5]=c*_+u*I+f*B+m*Y,r[9]=c*S+u*U+f*X+m*tt,r[13]=c*C+u*D+f*H+m*rt,r[2]=g*w+v*R+p*O+d*Q,r[6]=g*_+v*I+p*B+d*Y,r[10]=g*S+v*U+p*X+d*tt,r[14]=g*C+v*D+p*H+d*rt,r[3]=y*w+M*R+b*O+E*Q,r[7]=y*_+M*I+b*B+E*Y,r[11]=y*S+M*U+b*X+E*tt,r[15]=y*C+M*D+b*H+E*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],h=t[9],l=t[13],c=t[2],u=t[6],f=t[10],m=t[14],g=t[3],v=t[7],p=t[11],d=t[15],y=h*m-l*f,M=o*m-l*u,b=o*f-h*u,E=a*m-l*c,w=a*f-h*c,_=a*u-o*c;return e*(v*y-p*M+d*b)-i*(g*y-p*E+d*w)+n*(g*M-v*E+d*_)-r*(g*b-v*w+p*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],h=t[2],l=t[6],c=t[10];return e*(a*c-o*l)-i*(r*c-o*h)+n*(r*l-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],h=t[6],l=t[7],c=t[8],u=t[9],f=t[10],m=t[11],g=t[12],v=t[13],p=t[14],d=t[15],y=e*o-i*a,M=e*h-n*a,b=e*l-r*a,E=i*h-n*o,w=i*l-r*o,_=n*l-r*h,S=c*v-u*g,C=c*p-f*g,R=c*d-m*g,I=u*p-f*v,U=u*d-m*v,D=f*d-m*p,O=y*D-M*U+b*I+E*R-w*C+_*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/O;return t[0]=(o*D-h*U+l*I)*B,t[1]=(n*U-i*D-r*I)*B,t[2]=(v*_-p*w+d*E)*B,t[3]=(f*w-u*_-m*E)*B,t[4]=(h*R-a*D-l*C)*B,t[5]=(e*D-n*R+r*C)*B,t[6]=(p*b-g*_-d*M)*B,t[7]=(c*_-f*b+m*M)*B,t[8]=(a*U-o*R+l*S)*B,t[9]=(i*R-e*U-r*S)*B,t[10]=(g*w-v*b+d*y)*B,t[11]=(u*b-c*w-m*y)*B,t[12]=(o*C-a*I-h*S)*B,t[13]=(e*I-i*C+n*S)*B,t[14]=(v*M-g*E-p*y)*B,t[15]=(c*E-u*M+f*y)*B,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,h=t.z,l=r*a,c=r*o;return this.set(l*a+i,l*o-n*h,l*h+n*o,0,l*o+n*h,c*o+i,c*h-n*a,0,l*h-n*o,c*h+n*a,r*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,h=e._w,l=r+r,c=a+a,u=o+o,f=r*l,m=r*c,g=r*u,v=a*c,p=a*u,d=o*u,y=h*l,M=h*c,b=h*u,E=i.x,w=i.y,_=i.z;return n[0]=(1-(v+d))*E,n[1]=(m+b)*E,n[2]=(g-M)*E,n[3]=0,n[4]=(m-b)*w,n[5]=(1-(f+d))*w,n[6]=(p+y)*w,n[7]=0,n[8]=(g+M)*_,n[9]=(p-y)*_,n[10]=(1-(f+v))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=or.set(n[0],n[1],n[2]).length(),o=or.set(n[4],n[5],n[6]).length(),h=or.set(n[8],n[9],n[10]).length();r<0&&(a=-a),hn.copy(this);let l=1/a,c=1/o,u=1/h;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=c,hn.elements[5]*=c,hn.elements[6]*=c,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),i.x=a,i.y=o,i.z=h,this}makePerspective(t,e,i,n,r,a,o=Zi,h=!1){let l=this.elements,c=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),m=(i+n)/(i-n),g,v;if(h)g=r/(a-r),v=a*r/(a-r);else if(o===Zi)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ha)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Zi,h=!1){let l=this.elements,c=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),m=-(i+n)/(i-n),g,v;if(h)g=1/(a-r),v=a/(a-r);else if(o===Zi)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===ha)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ah.prototype.isMatrix4=!0;var xe=Ah,or=new F,hn=new xe,l0=new F(0,0,0),c0=new F(1,1,1),ds=new F,So=new F,Ri=new F,zd=new xe,Vd=new Ki,Ln=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],h=n[1],l=n[5],c=n[9],u=n[2],f=n[6],m=n[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,m),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vd.setFromEuler(this),this.setFromQuaternion(Vd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},u0=0,Hd=new F,hr=new Ki,Wn=new xe,wo=new F,ia=new F,d0=new F,f0=new Ki,Gd=new F(1,0,0),Wd=new F(0,1,0),qd=new F(0,0,1),$d={type:"added"},p0={type:"removed"},lr={type:"childadded",child:null},oc={type:"childremoved",child:null},hc=!0,lc=!0,fn=class s extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=ka(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new F,e=new Ln,i=new Ki,n=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new xe},normalMatrix:{value:new zt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=hc,this.matrixWorldAutoUpdate=lc,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(Gd,t)}rotateY(t){return this.rotateOnAxis(Wd,t)}rotateZ(t){return this.rotateOnAxis(qd,t)}translateOnAxis(t,e){return Hd.copy(t).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gd,t)}translateY(t){return this.translateOnAxis(Wd,t)}translateZ(t){return this.translateOnAxis(qd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wo.copy(t):wo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(ia,wo,this.up):Wn.lookAt(wo,ia,this.up),this.quaternion.setFromRotationMatrix(Wn),n&&(Wn.extractRotation(n.matrixWorld),hr.setFromRotationMatrix(Wn),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($d),lr.child=t,this.dispatchEvent(lr),lr.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(p0),oc.child=t,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($d),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,t,d0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,f0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){let u=h[l];r(t.shapes,u)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(r(t.materials,this.material[h]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];n.animations.push(r(t.animations,h))}}if(e){let o=a(t.geometries),h=a(t.materials),l=a(t.textures),c=a(t.images),u=a(t.shapes),f=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),h.length>0&&(i.materials=h),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let h=[];for(let l in o){let c=o[l];delete c.metadata,h.push(c)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lc=t}};fn.DEFAULT_UP=new F(0,1,0);var Cn=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},m0={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,h=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,i),d=this._getHandJoint(l,v);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=c.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(m0)))}return o!==null&&(o.visible=n!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Cn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ln={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function cc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Kt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=te.workingColorSpace){if(t=n0(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=cc(a,r,t+1/3),this.g=cc(a,r,t),this.b=cc(a,r,t-1/3)}return te.colorSpaceToWorking(this,n),this}setStyle(t,e=Pi){function i(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pi){let i=Wf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pi){return te.workingToColorSpace(ui.copy(this),t),Math.round(ee(ui.r*255,0,255))*65536+Math.round(ee(ui.g*255,0,255))*256+Math.round(ee(ui.b*255,0,255))}getHexString(t=Pi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(ui.copy(this),e);let i=ui.r,n=ui.g,r=ui.b,a=Math.max(i,n,r),o=Math.min(i,n,r),h,l,c=(o+a)/2;if(o===a)h=0,l=0;else{let u=a-o;switch(l=c<=.5?u/(a+o):u/(2-a-o),a){case i:h=(n-r)/u+(n<r?6:0);break;case n:h=(r-i)/u+2;break;case r:h=(i-n)/u+4;break}h/=6}return t.h=h,t.s=l,t.l=c,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(ui.copy(this),e),t.r=ui.r,t.g=ui.g,t.b=ui.b,t}getStyle(t=Pi){te.workingToColorSpace(ui.copy(this),t);let e=ui.r,i=ui.g,n=ui.b;return t!==Pi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ln),this.setHSL(ln.h+t,ln.s+e,ln.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ln),t.getHSL(Fs),ln.s===0&&(ln.h=Fs.h),Fs.s===0&&(Fs.h=ln.h);let i=ic(ln.h,Fs.h,e),n=ic(ln.s,Fs.s,e),r=ic(ln.l,Fs.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ui=new Kt;Kt.NAMES=Wf;var Dn=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},cn=new F,qn=new F,uc=new F,$n=new F,cr=new F,ur=new F,Xd=new F,dc=new F,fc=new F,pc=new F,mc=new Jt,gc=new Jt,xc=new Jt,da=class s{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),cn.subVectors(t,e),n.cross(cn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){cn.subVectors(n,e),qn.subVectors(i,e),uc.subVectors(t,e);let a=cn.dot(cn),o=cn.dot(qn),h=cn.dot(uc),l=qn.dot(qn),c=qn.dot(uc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(l*h-o*c)*f,g=(a*c-o*h)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,i,n,r,a,o,h){return this.getBarycoord(t,e,i,n,$n)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,$n.x),h.addScaledVector(a,$n.y),h.addScaledVector(o,$n.z),h)}static getInterpolatedAttribute(t,e,i,n,r,a){return mc.setScalar(0),gc.setScalar(0),xc.setScalar(0),mc.fromBufferAttribute(t,e),gc.fromBufferAttribute(t,i),xc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(mc,r.x),a.addScaledVector(gc,r.y),a.addScaledVector(xc,r.z),a}static isFrontFacing(t,e,i,n){return cn.subVectors(i,e),qn.subVectors(t,e),cn.cross(qn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),cn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;cr.subVectors(n,i),ur.subVectors(r,i),dc.subVectors(t,i);let h=cr.dot(dc),l=ur.dot(dc);if(h<=0&&l<=0)return e.copy(i);fc.subVectors(t,n);let c=cr.dot(fc),u=ur.dot(fc);if(c>=0&&u<=c)return e.copy(n);let f=h*u-c*l;if(f<=0&&h>=0&&c<=0&&h-c>0)return a=h/(h-c),e.copy(i).addScaledVector(cr,a);pc.subVectors(t,r);let m=cr.dot(pc),g=ur.dot(pc);if(g>=0&&m<=g)return e.copy(r);let v=m*l-h*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(ur,o);let p=c*g-m*u;if(p<=0&&u-c>=0&&m-g>=0)return Xd.subVectors(r,n),o=(u-c)/(u-c+(m-g)),e.copy(n).addScaledVector(Xd,o);let d=1/(p+v+f);return a=v*d,o=f*d,e.copy(i).addScaledVector(cr,a).addScaledVector(ur,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xs=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),To.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),To.copy(i.boundingBox)),To.applyMatrix4(t.matrixWorld),this.union(To)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(na),Eo.subVectors(this.max,na),dr.subVectors(t.a,na),fr.subVectors(t.b,na),pr.subVectors(t.c,na),!vc(g0,dr,fr,pr,Eo)))return!1;fs.subVectors(fr,dr),ps.subVectors(pr,fr),ks.subVectors(dr,pr);let e=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-ks.z,ks.y,fs.z,0,-fs.x,ps.z,0,-ps.x,ks.z,0,-ks.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-ks.y,ks.x,0];return vc(e,dr,fr,pr,Eo)?(Ao.crossVectors(fs,ps),e=[Ao.x,Ao.y,Ao.z],vc(e,dr,fr,pr,Eo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xn=[new F,new F,new F,new F,new F,new F,new F,new F],un=new F,To=new xs,dr=new F,fr=new F,pr=new F,fs=new F,ps=new F,ks=new F,na=new F,Eo=new F,Ao=new F,Us=new F,g0=[1,0,0,0,1,0,0,0,1];function vc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Us.fromArray(s,r);let o=n.x*Math.abs(Us.x)+n.y*Math.abs(Us.y)+n.z*Math.abs(Us.z),h=t.dot(Us),l=e.dot(Us),c=i.dot(Us);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>o)return!1}return!0}var ze=new F,Ro=new Nt,x0=0,_e=class extends In{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bf,this.updateRanges=[],this.gpuType=Qi,this.version=0,this._normalizationScale=t!==void 0?nu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ro.fromBufferAttribute(this,e),Ro.applyMatrix3(t),this.setXY(e,Ro.x,Ro.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):s0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):r0(t,this.array)}};var fa=class extends _e{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var pa=class extends _e{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Re=class extends _e{constructor(t,e,i){super(new Float32Array(t),e,i)}},v0=new xs,sa=new F,yc=new F,Kn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):v0.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sa.subVectors(t,this.center);let e=sa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(sa,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sa.copy(t.center).add(yc)),this.expandByPoint(sa.copy(t.center).sub(yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},y0=0,Yi=new xe,_c=new fn,mr=new F,Ci=new xs,ra=new xs,Tn=new F,Co=new F,Po=new F,$e=class s extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=ka(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(t0(t)?pa:fa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yi.makeRotationFromQuaternion(t),this.applyMatrix4(Yi),this}rotateX(t){return Yi.makeRotationX(t),this.applyMatrix4(Yi),this}rotateY(t){return Yi.makeRotationY(t),this.applyMatrix4(Yi),this}rotateZ(t){return Yi.makeRotationZ(t),this.applyMatrix4(Yi),this}translate(t,e,i){return Yi.makeTranslation(t,e,i),this.applyMatrix4(Yi),this}scale(t,e,i){return Yi.makeScale(t,e,i),this.applyMatrix4(Yi),this}lookAt(t){return _c.lookAt(t),_c.updateMatrix(),this.applyMatrix4(_c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Co.addVectors(this.boundingBox.min,Ci.min),Po.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Co),this.boundingBox.expandByPoint(Po)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Ci.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ra.setFromBufferAttribute(o),this.morphTargetsRelative?(Co.addVectors(Ci.min,ra.min),Po.addVectors(Ci.max,ra.max),Ci.expandByPoint(Co),Ci.expandByPoint(Po)):(Ci.expandByPoint(ra.min),Ci.expandByPoint(ra.max))}Ci.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Tn.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Tn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],h=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Tn.fromBufferAttribute(o,l),h&&(mr.fromBufferAttribute(t,l),Tn.add(mr)),n=Math.max(n,i.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new _e(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],h=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new F,h[C]=new F;let c=new F,u=new F,f=new F,m=new Nt,g=new Nt,v=new Nt,p=new F,d=new F;function y(C,R,I){l[C]=l[R]=l[I]=1,c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,I),m.fromBufferAttribute(r,C),g.fromBufferAttribute(r,R),v.fromBufferAttribute(r,I),u.sub(c),f.sub(c),g.sub(m),v.sub(m);let U=1/(g.x*v.y-v.x*g.y);isFinite(U)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(U),d.copy(f).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(U),o[C].add(p),o[R].add(p),o[I].add(p),h[C].add(d),h[R].add(d),h[I].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,R=M.length;C<R;++C){let I=M[C],U=I.start,D=I.count;for(let O=U,B=Math.min(t.count,U+D);O<B;O+=3)y(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let b=new F,E=new F,w=new F,_=new F;function S(C){w.fromBufferAttribute(n,C),_.copy(w);let R=o[C];b.copy(R),b.sub(w.multiplyScalar(w.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),E.crossVectors(_,R);let U=E.dot(h[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,U)}for(let C=0,R=i.count;C<R;++C)l[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let n=new F,r=new F,a=new F,o=new F,h=new F,l=new F,c=new F,u=new F;if(t)for(let f=0,m=t.count;f<m;f+=3){let g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),o.fromBufferAttribute(i,g),h.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),o.add(c),h.add(c),l.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,h.x,h.y,h.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(o,h){let l=o.array,c=o.itemSize,u=o.normalized,f=new l.constructor(h.length*c),m=0,g=0;for(let v=0,p=h.length;v<p;v++){o.isInterleavedBufferAttribute?m=h[v]*o.data.stride+o.offset:m=h[v]*c;for(let d=0;d<c;d++)f[g++]=l[m++]}return new _e(f,c,u)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let h=n[o],l=t(h,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let h=[],l=r[o];for(let c=0,u=l.length;c<u;c++){let f=l[c],m=t(f,i);h.push(m)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(t[l]=h[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let l=i[h];t.data.attributes[h]=l.toJSON(t.data)}let n={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],c=[];for(let u=0,f=l.length;u<f;u++){let m=l[u];c.push(m.toJSON(t.data))}c.length>0&&(n[h]=c,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let c=n[l];this.setAttribute(l,c.clone(e))}let r=t.morphAttributes;for(let l in r){let c=[],u=r[l];for(let f=0,m=u.length;f<m;f++)c.push(u[f].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,c=a.length;l<c;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mc=new F,_0=new F,M0=new zt,dn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Mc.subVectors(i,e).cross(_0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Mc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||M0.getNormalMatrix(t),n=this.coplanarPoint(Mc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},b0=0,vs=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=ka(),this.name="",this.type="Material",this.blending=Ir,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fc,this.blendDst=bs,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jo,this.stencilZFail=Jo,this.stencilZPass=Jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new dn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Nt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Yn=new F,bc=new F,Io=new F,Lo=new F,ma=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){bc.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),Lo.copy(this.origin).sub(bc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Io),o=Lo.dot(this.direction),h=-Lo.dot(Io),l=Lo.lengthSq(),c=Math.abs(1-a*a),u,f,m,g;if(c>0)if(u=a*h-o,f=a*o-h,g=r*c,u>=0)if(f>=-g)if(f<=g){let v=1/c;u*=v,f*=v,m=u*(u+a*f+2*o)+f*(a*u+f+2*h)+l}else f=r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*h)+l;else f=-r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*h)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-h),r),m=-u*u+f*(f+2*h)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-h),r),m=f*(f+2*h)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-h),r),m=-u*u+f*(f+2*h)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*h)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(bc).addScaledVector(Io,f),m}intersectSphere(t,e){if(t.radius<0)return null;Yn.subVectors(t.center,this.origin);let i=Yn.dot(this.direction),n=Yn.dot(Yn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,h=i+a;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,h,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,n=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,n=(t.min.x-f.x)*l),c>=0?(r=(t.min.y-f.y)*c,a=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,a=(t.min.y-f.y)*c),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-f.z)*u,h=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,h=(t.min.z-f.z)*u),i>h||o>n)||((o>i||i!==i)&&(i=o),(h<n||n!==n)&&(n=h),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,h=o.x,l=o.y,c=o.z,u=t.x-a.x,f=t.y-a.y,m=t.z-a.z,g=e.x-a.x,v=e.y-a.y,p=e.z-a.z,d=i.x-a.x,y=i.y-a.y,M=i.z-a.z,b=Math.abs(h),E=Math.abs(l),w=Math.abs(c),_,S,C,R,I,U,D,O,B,X,H,Q;if(b>=E&&b>=w?(C=h,U=u,B=g,Q=d,h>=0?(_=l,S=c,R=f,I=m,D=v,O=p,X=y,H=M):(_=c,S=l,R=m,I=f,D=p,O=v,X=M,H=y)):E>=w?(C=l,U=f,B=v,Q=y,l>=0?(_=c,S=h,R=m,I=u,D=p,O=g,X=M,H=d):(_=h,S=c,R=u,I=m,D=g,O=p,X=d,H=M)):(C=c,U=m,B=p,Q=M,c>=0?(_=h,S=l,R=u,I=f,D=g,O=v,X=d,H=y):(_=l,S=h,R=f,I=u,D=v,O=g,X=y,H=d)),C===0)return null;let Y=_/C,tt=S/C,rt=1/C,yt=R-Y*U,Ct=I-tt*U,q=D-Y*B,ft=O-tt*B,Mt=X-Y*Q,At=H-tt*Q,pt=Mt*ft-At*q,Gt=yt*At-Ct*Mt,Pe=q*Ct-ft*yt;if(n){if(pt<0||Gt<0||Pe<0)return null}else if((pt<0||Gt<0||Pe<0)&&(pt>0||Gt>0||Pe>0))return null;let Lt=pt+Gt+Pe;if(Lt===0)return null;let ae=rt*(pt*U+Gt*B+Pe*Q);return(Lt>0?ae<0:ae>0)?null:this.at(ae/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tr=class extends vs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yd=new xe,Os=new ma,Do=new Kn,Zd=new F,No=new F,Fo=new F,ko=new F,Kd=new F,Jd=new F,Qd=new F,Uo=new Nt,Oo=new Nt,Bo=new Nt,Sc=new Jt,zo=new Jt,jd=new F,Vo=new F,le=class extends fn{constructor(t=new $e,e=new Tr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let h=this.morphTargetInfluences;if(a&&h){zo.setScalar(0);for(let l=0,c=a.length;l<c;l++){let u=h[l];u!==0&&(Sc.fromBufferAttribute(a[l],e),o?zo.addScaledVector(Sc,u):zo.addScaledVector(Sc.sub(i),u))}i.add(zo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(Do.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Do,Zd)===null||Os.origin.distanceToSquared(Zd)>(t.far-t.near)**2))&&(Yd.copy(r).invert(),Os.copy(t.ray).applyMatrix4(Yd),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],d=a[p.materialIndex],y=Math.max(p.start,m.start),M=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let b=y,E=M;b<E;b+=3){let w=o.getX(b),_=o.getX(b+1),S=o.getX(b+2);n=Ho(this,d,t,i,l,c,u,w,_,S),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){let y=o.getX(p),M=o.getX(p+1),b=o.getX(p+2);n=Ho(this,a,t,i,l,c,u,y,M,b),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(h!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],d=a[p.materialIndex],y=Math.max(p.start,m.start),M=Math.min(h.count,Math.min(p.start+p.count,m.start+m.count));for(let b=y,E=M;b<E;b+=3){let w=b,_=b+1,S=b+2;n=Ho(this,d,t,i,l,c,u,w,_,S),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,m.start),v=Math.min(h.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){let y=p,M=p+1,b=p+2;n=Ho(this,a,t,i,l,c,u,y,M,b),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function S0(s,t,e,i,n,r,a,o){let h;if(t.side===si?h=i.intersectTriangle(a,r,n,!0,o):h=i.intersectTriangle(n,r,a,t.side===Nn,o),h===null)return null;Vo.copy(o),Vo.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Vo);return l<e.near||l>e.far?null:{distance:l,point:Vo.clone(),object:s}}function Ho(s,t,e,i,n,r,a,o,h,l){s.getVertexAttribute("position",o,No),s.getVertexAttribute("position",h,Fo),s.getVertexAttribute("position",l,ko);let c=S0(s,t,e,i,No,Fo,ko,jd);if(c){let u=new F;da.getBarycoord(jd,No,Fo,ko,u),n&&(s.getVertexAttribute("uv",o,Uo),s.getVertexAttribute("uv",h,Oo),s.getVertexAttribute("uv",l,Bo),c.uv=new Nt().addScaledVector(Uo,u.x).addScaledVector(Oo,u.y).addScaledVector(Bo,u.z)),r&&(s.getVertexAttribute("uv1",o,Uo),s.getVertexAttribute("uv1",h,Oo),s.getVertexAttribute("uv1",l,Bo),c.uv1=new Nt().addScaledVector(Uo,u.x).addScaledVector(Oo,u.y).addScaledVector(Bo,u.z)),a&&(s.getVertexAttribute("normal",o,Kd),s.getVertexAttribute("normal",h,Jd),s.getVertexAttribute("normal",l,Qd),c.normal=new F().addScaledVector(Kd,u.x).addScaledVector(Jd,u.y).addScaledVector(Qd,u.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:h,c:l,normal:new F,materialIndex:0};da.getNormal(No,Fo,ko,f.normal),c.face=f,c.barycoord=u}return c}var Er=class extends xi{constructor(t=null,e=1,i=1,n,r,a,o,h,l=Ie,c=Ie,u,f){super(null,a,o,h,l,c,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bs=new Kn,w0=new Nt(.5,.5),Go=new F,Vs=class{constructor(t=new dn,e=new dn,i=new dn,n=new dn,r=new dn,a=new dn){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Zi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],h=r[2],l=r[3],c=r[4],u=r[5],f=r[6],m=r[7],g=r[8],v=r[9],p=r[10],d=r[11],y=r[12],M=r[13],b=r[14],E=r[15];if(n[0].setComponents(l-a,m-c,d-g,E-y).normalize(),n[1].setComponents(l+a,m+c,d+g,E+y).normalize(),n[2].setComponents(l+o,m+u,d+v,E+M).normalize(),n[3].setComponents(l-o,m-u,d-v,E-M).normalize(),i)n[4].setComponents(h,f,p,b).normalize(),n[5].setComponents(l-h,m-f,d-p,E-b).normalize();else if(n[4].setComponents(l-h,m-f,d-p,E-b).normalize(),e===Zi)n[5].setComponents(l+h,m+f,d+p,E+b).normalize();else if(e===ha)n[5].setComponents(h,f,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);let e=w0.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Go.x=n.normal.x>0?t.max.x:t.min.x,Go.y=n.normal.y>0?t.max.y:t.min.y,Go.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tf=new xe,ch=class s{constructor(){this.coordinateSystem=Zi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];tf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Vs),i[n].setFromProjectionMatrix(tf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Vs),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var uh=class extends vs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ef=new xe,Rc=new ma,Wo=new Kn,qo=new F,ga=class extends fn{constructor(t=new $e,e=new uh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wo.copy(i.boundingSphere),Wo.applyMatrix4(n),Wo.radius+=r,t.ray.intersectsSphere(Wo)===!1)return;ef.copy(n).invert(),Rc.copy(t.ray).applyMatrix4(ef);let o=r/n.getMaxScaleOnAxis(),h=o*o,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let g=f,v=m;g<v;g++){let p=l.getX(g);qo.fromBufferAttribute(u,p),nf(qo,p,h,n,t,e,this)}}else{let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=f,v=m;g<v;g++)qo.fromBufferAttribute(u,g),nf(qo,g,h,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nf(s,t,e,i,n,r,a){let o=Rc.distanceSqToPoint(s);if(o<e){let h=new F;Rc.closestPointToPoint(s,h),h.applyMatrix4(i);let l=n.ray.origin.distanceTo(h);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var xa=class extends xi{constructor(t=[],e=Qn,i,n,r,a,o,h,l,c){super(t,e,i,n,r,a,o,h,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},va=class extends xi{constructor(t,e,i,n,r,a,o,h,l){super(t,e,i,n,r,a,o,h,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pn=class extends xi{constructor(t,e,i=Ni,n,r,a,o=Ie,h=Ie,l,c=Pn,u=1){if(c!==Pn&&c!==Fn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,a,o,h,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ya=class extends pn{constructor(t,e=Ni,i=Qn,n,r,a=Ie,o=Ie,h,l=Pn){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,i,n,r,a,o,h,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_a=class extends xi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ar=class s extends $e{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let h=[],l=[],c=[],u=[],f=0,m=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(h),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(u,2));function g(v,p,d,y,M,b,E,w,_,S,C){let R=b/_,I=E/S,U=b/2,D=E/2,O=w/2,B=_+1,X=S+1,H=0,Q=0,Y=new F;for(let tt=0;tt<X;tt++){let rt=tt*I-D;for(let yt=0;yt<B;yt++){let Ct=yt*R-U;Y[v]=Ct*y,Y[p]=rt*M,Y[d]=O,l.push(Y.x,Y.y,Y.z),Y[v]=0,Y[p]=0,Y[d]=w>0?1:-1,c.push(Y.x,Y.y,Y.z),u.push(yt/_),u.push(1-tt/S),H+=1}}for(let tt=0;tt<S;tt++)for(let rt=0;rt<_;rt++){let yt=f+rt+B*tt,Ct=f+rt+B*(tt+1),q=f+(rt+1)+B*(tt+1),ft=f+(rt+1)+B*tt;h.push(yt,Ct,ft),h.push(Ct,q,ft),Q+=6}o.addGroup(m,Q,C),m+=Q,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ma=class s extends $e{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],h=[],l=new F,c=new Nt;a.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let m=i+u/e*n;l.x=t*Math.cos(m),l.y=t*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(a[f]/t+1)/2,c.y=(a[f+1]/t+1)/2,h.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var dh=class s extends $e{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),l(i),c(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new F,b=new F,E=new F;for(let w=0;w<e.length;w+=3)m(e[w+0],M),m(e[w+1],b),m(e[w+2],E),h(M,b,E,y)}function h(y,M,b,E){let w=E+1,_=[];for(let S=0;S<=w;S++){_[S]=[];let C=y.clone().lerp(b,S/w),R=M.clone().lerp(b,S/w),I=w-S;for(let U=0;U<=I;U++)U===0&&S===w?_[S][U]=C:_[S][U]=C.clone().lerp(R,U/I)}for(let S=0;S<w;S++)for(let C=0;C<2*(w-S)-1;C++){let R=Math.floor(C/2);C%2===0?(f(_[S][R+1]),f(_[S+1][R]),f(_[S][R])):(f(_[S][R+1]),f(_[S+1][R+1]),f(_[S+1][R]))}}function l(y){let M=new F;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(y),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function c(){let y=new F;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let b=p(y)/2/Math.PI+.5,E=d(y)/Math.PI+.5;a.push(b,1-E)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let M=a[y+0],b=a[y+2],E=a[y+4],w=Math.max(M,b,E),_=Math.min(M,b,E);w>.9&&_<.1&&(M<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function m(y,M){let b=y*3;M.x=t[b+0],M.y=t[b+1],M.z=t[b+2]}function g(){let y=new F,M=new F,b=new F,E=new F,w=new Nt,_=new Nt,S=new Nt;for(let C=0,R=0;C<r.length;C+=9,R+=6){y.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),b.set(r[C+6],r[C+7],r[C+8]),w.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),E.copy(y).add(M).add(b).divideScalar(3);let I=p(E);v(w,R+0,y,I),v(_,R+2,M,I),v(S,R+4,b,I)}}function v(y,M,b,E){E<0&&y.x===1&&(a[M]=y.x-1),b.x===0&&b.z===0&&(a[M]=E/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var ba=class s extends dh{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Ii=class s extends $e{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),h=Math.floor(n),l=o+1,c=h+1,u=t/o,f=e/h,m=[],g=[],v=[],p=[];for(let d=0;d<c;d++){let y=d*f-a;for(let M=0;M<l;M++){let b=M*u-r;g.push(b,-y,0),v.push(0,0,1),p.push(M/o),p.push(1-d/h)}}for(let d=0;d<h;d++)for(let y=0;y<o;y++){let M=y+l*d,b=y+l*(d+1),E=y+1+l*(d+1),w=y+1+l*d;m.push(M,b,w),m.push(b,E,w)}this.setIndex(m),this.setAttribute("position",new Re(g,3)),this.setAttribute("normal",new Re(v,3)),this.setAttribute("uv",new Re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Sa=class s extends $e{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],h=[],l=[],c=[],u=t,f=(e-t)/n,m=new F,g=new Nt;for(let v=0;v<=n;v++){for(let p=0;p<=i;p++){let d=r+p/i*a;m.x=u*Math.cos(d),m.y=u*Math.sin(d),h.push(m.x,m.y,m.z),l.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,c.push(g.x,g.y)}u+=f}for(let v=0;v<n;v++){let p=v*(i+1);for(let d=0;d<i;d++){let y=d+p,M=y,b=y+i+1,E=y+i+2,w=y+1;o.push(M,b,w),o.push(b,E,w)}}this.setIndex(o),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var wa=class s extends $e{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(a+o,Math.PI),l=0,c=[],u=new F,f=new F,m=[],g=[],v=[],p=[];for(let d=0;d<=i;d++){let y=[],M=d/i,b=a+M*o,E=t*Math.cos(b),w=Math.sqrt(t*t-E*E),_=0;d===0&&a===0?_=.5/e:d===i&&h===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let C=S/e,R=n+C*r;u.x=-w*Math.cos(R),u.y=E,u.z=w*Math.sin(R),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(C+_,1-M),y.push(l++)}c.push(y)}for(let d=0;d<i;d++)for(let y=0;y<e;y++){let M=c[d][y+1],b=c[d][y],E=c[d+1][y],w=c[d+1][y+1];(d!==0||a>0)&&m.push(M,b,w),(d!==i-1||h<Math.PI)&&m.push(b,E,w)}this.setIndex(m),this.setAttribute("position",new Re(g,3)),this.setAttribute("normal",new Re(v,3)),this.setAttribute("uv",new Re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function qs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(sf(n))n.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(sf(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function di(s){let t={};for(let e=0;e<s.length;e++){let i=qs(s[e]);for(let n in i)t[n]=i[n]}return t}function sf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function T0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function su(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var qf={clone:qs,merge:di},E0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fe=class extends vs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E0,this.fragmentShader=A0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=T0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Kt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Nt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new F().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Jt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new zt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new xe().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fh=class extends fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ph=class extends vs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mh=class extends vs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function $o(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ys=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gh=class extends ys{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tc,endingEnd:Tc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],h=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ec:r=t,o=2*e-i;break;case Ac:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(h===void 0)switch(this.getSettings_().endingEnd){case Ec:a=t,h=2*i-e;break;case Ac:a=1,h=i+n[1]-n[0];break;default:a=t-1,h=e}let l=(i-e)*.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(h-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(i-e)/(n-e),v=g*g,p=v*g,d=-f*p+2*f*v-f*g,y=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,M=(-1-m)*p+(1.5+m)*v+.5*g,b=m*p-m*v;for(let E=0;E!==o;++E)r[E]=d*a[c+E]+y*a[l+E]+M*a[h+E]+b*a[u+E];return r}},xh=class extends ys{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=(i-e)/(n-e),u=1-c;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[h+f]*c;return r}},vh=class extends ys{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},yh=class extends ys{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let g=(i-e)/(n-e),v=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*v+a[h+p]*g;return r}let f=o*2,m=t-1;for(let g=0;g!==o;++g){let v=a[l+g],p=a[h+g],d=m*f+g*2,y=u[d],M=u[d+1],b=t*f+g*2,E=c[b],w=c[b+1],_=C0(i,e,y,E,n);r[g]=$f(_,v,M,w,p)}return r}};function $f(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function R0(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function C0(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=$f(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let h=R0(r,t,e,i,n);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-o/h))}return r}var Li=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gr(e,this.TimeBufferType),this.values=gr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:gr(t.times,Array),values:gr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),$o(t.settings)&&(i.settings={inTangents:gr(t.settings.inTangents,Array),outTangents:gr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new vh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case aa:e=this.InterpolantFactoryMethodDiscrete;break;case ah:e=this.InterpolantFactoryMethodLinear;break;case Ko:e=this.InterpolantFactoryMethodSmooth;break;case wc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Bt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return ah;case this.InterpolantFactoryMethodSmooth:return Ko;case this.InterpolantFactoryMethodBezier:return wc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;$o(this.settings)&&(rf(this.settings.inTangents,t),rf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;$o(this.settings)&&(af(this.settings.inTangents,t),af(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let h=i[o];if(typeof h=="number"&&isNaN(h)){Ut("KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(a!==null&&a>h){Ut("KeyframeTrack: Out of order keys.",this,o,h,a),t=!1;break}a=h}if(n!==void 0&&i0(n))for(let o=0,h=n.length;o!==h;++o){let l=n[o];if(isNaN(l)){Ut("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ko,r=t.length-1,a=1;for(let o=1;o<r;++o){let h=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(n)h=!0;else{let u=o*i,f=u-i,m=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[m+g]){h=!0;break}}}if(h){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let m=0;m!==i;++m)e[f+m]=e[u+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,h=a*i,l=0;l!==i;++l)e[h+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,$o(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function rf(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function af(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=ah;var _s=class extends Li{constructor(t,e,i){super(t,e,i)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=aa;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var _h=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}};_h.prototype.ValueTypeName="color";var Mh=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}};Mh.prototype.ValueTypeName="number";var bh=class extends ys{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(i-e)/(n-e),l=t*o;for(let c=l+o;l!==c;l+=4)Ki.slerpFlat(r,0,a,l-o,a,l,h);return r}},Ta=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new bh(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Li{constructor(t,e,i){super(t,e,i)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=aa;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Sh=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}};Sh.prototype.ValueTypeName="vector";var wh=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,h,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,r===!1&&n.onStart!==void 0&&n.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,n.onProgress!==void 0&&n.onProgress(c,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=l.length;u<f;u+=2){let m=l[u],g=l[u+1];if(m.global&&(m.lastIndex=0),m.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xf=new wh,Th=class{constructor(t){this.manager=t!==void 0?t:Xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Th.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xo=new F,Yo=new Ki,En=new F,Hs=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xo,Yo,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,Yo,En.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Xo,Yo,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,Yo,En.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},ms=new F,of=new Nt,hf=new Nt,ni=class extends Hs{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=oh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ec*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oh*2*Math.atan(Math.tan(ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,e){return this.getViewBounds(t,of,hf),e.subVectors(hf,of)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ec*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/h,e-=a.offsetY*i/l,n*=a.width/h,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Rr=class extends Hs{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,h=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=c*this.view.offsetY,h=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var xr=-90,vr=1,Cr=class extends fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ni(xr,vr,t,e);n.layers=this.layers,this.add(n);let r=new ni(xr,vr,t,e);r.layers=this.layers,this.add(r);let a=new ni(xr,vr,t,e);a.layers=this.layers,this.add(a);let o=new ni(xr,vr,t,e);o.layers=this.layers,this.add(o);let h=new ni(xr,vr,t,e);h.layers=this.layers,this.add(h);let l=new ni(xr,vr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,h]=e;for(let l of e)this.remove(l);if(t===Zi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===ha)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,h,l,c]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,f,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Eh=class extends ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ru="\\[\\]\\.:\\/",P0=new RegExp("["+ru+"]","g"),au="[^"+ru+"]",I0="[^"+ru.replace("\\.","")+"]",L0=/((?:WC+[\/:])*)/.source.replace("WC",au),D0=/(WCOD+)?/.source.replace("WCOD",I0),N0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),F0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),k0=new RegExp("^"+L0+D0+N0+F0+"$"),U0=["material","materials","bones","map"],Zo=["__proto__","constructor","prototype"],Cc=class{constructor(t,e,i){let n=i||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},be=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(P0,"")}static parseTrackName(t){let e=k0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);U0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let h=i(o.children);if(h)return h}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zo.includes(i)||Zo.includes(e.objectIndex)||Zo.includes(n)||Zo.includes(r)){Ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[n];if(a===void 0){let l=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=Cc;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var C_=new Float32Array(1);var du=class du{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};du.prototype.isMatrix2=!0;var Pc=du;function ou(s,t,e,i){let n=O0(i);switch(e){case Kc:return s*t;case Dr:return s*t/n.components*n.byteLength;case Lh:return s*t/n.components*n.byteLength;case ws:return s*t*2/n.components*n.byteLength;case Dh:return s*t*2/n.components*n.byteLength;case Jc:return s*t*3/n.components*n.byteLength;case Fi:return s*t*4/n.components*n.byteLength;case Nh:return s*t*4/n.components*n.byteLength;case Ca:case Pa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ia:case La:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case kh:case Oh:return Math.max(s,16)*Math.max(t,8)/4;case Fh:case Uh:return Math.max(s,8)*Math.max(t,8)/2;case Bh:case zh:case Hh:case Gh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Vh:case Da:case Wh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case qh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $h:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Xh:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Yh:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Zh:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Kh:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Jh:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Qh:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case jh:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case tl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case el:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case il:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case nl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case sl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case rl:case al:case ol:return Math.ceil(s/4)*Math.ceil(t/4)*16;case hl:case ll:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Na:case cl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function O0(s){switch(s){case Di:case $c:return{byteLength:1,components:1};case Lr:case Xc:case Je:return{byteLength:2,components:1};case Ph:case Ih:return{byteLength:2,components:4};case Ni:case Ch:case Qi:return{byteLength:4,components:1};case Yc:case Zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function mp(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function z0(s){let t=new WeakMap;function e(h,l){let c=h.array,u=h.usage,f=c.byteLength,m=s.createBuffer();s.bindBuffer(l,m),s.bufferData(l,c,u),h.onUploadCallback();let g;if(c instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=s.HALF_FLOAT;else if(c instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=s.SHORT;else if(c instanceof Uint32Array)g=s.UNSIGNED_INT;else if(c instanceof Int32Array)g=s.INT;else if(c instanceof Int8Array)g=s.BYTE;else if(c instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:h.version,size:f}}function i(h,l,c){let u=l.array,f=l.updateRanges;if(s.bindBuffer(c,h),f.length===0)s.bufferSubData(c,0,u);else{f.sort(n);let m=0;for(let g=1;g<f.length;g++){let v=f[m],p=f[g];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++m,f[m]=p)}f.length=m+1;for(let g=0,v=f.length;g<v;g++){let p=f[g];s.bufferSubData(c,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(h,l){return h.start-l.start}function r(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let l=t.get(h);l&&(s.deleteBuffer(l.buffer),t.delete(h))}function o(h,l){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let u=t.get(h);(!u||u.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let c=t.get(h);if(c===void 0)t.set(h,e(h,l));else if(c.version<h.version){if(c.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,h,l),c.version=h.version}}return{get:r,remove:a,update:o}}var V0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H0=`#ifdef USE_ALPHAHASH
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
#endif`,G0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z0=`#ifdef USE_BATCHING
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
#endif`,K0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tg=`#ifdef USE_IRIDESCENCE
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
#endif`,eg=`#ifdef USE_BUMPMAP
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cg=`#define PI 3.141592653589793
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
} // validated`,ug=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ag=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ig=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Lg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ug=`PhysicalMaterial material;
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
#endif`,Og=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Bg=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kg=`#if defined( USE_POINTS_UV )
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
#endif`,Jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t1=`#if defined( USE_MORPHCOLORS )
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
#endif`,e1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`#ifdef USE_MORPHTARGETS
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
#endif`,n1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l1=`#ifdef USE_NORMALMAP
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
#endif`,c1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,S1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T1=`float getShadowMask() {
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
}`,E1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A1=`#ifdef USE_SKINNING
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
#endif`,R1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C1=`#ifdef USE_SKINNING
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
#endif`,P1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N1=`#ifdef USE_TRANSMISSION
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
#endif`,F1=`#ifdef USE_TRANSMISSION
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V1=`uniform sampler2D t2D;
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$1=`#include <common>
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
}`,X1=`#if DEPTH_PACKING == 3200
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
}`,Y1=`#define DISTANCE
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
}`,Z1=`#define DISTANCE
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`uniform float scale;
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
}`,j1=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,ex=`uniform vec3 diffuse;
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
}`,ix=`#define LAMBERT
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
}`,nx=`#define LAMBERT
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
}`,sx=`#define MATCAP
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
}`,rx=`#define MATCAP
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
}`,ax=`#define NORMAL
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
}`,ox=`#define NORMAL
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
}`,hx=`#define PHONG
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
}`,lx=`#define PHONG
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
}`,cx=`#define STANDARD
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
}`,ux=`#define STANDARD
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
}`,dx=`#define TOON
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
}`,fx=`#define TOON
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
}`,px=`uniform float size;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,xx=`uniform vec3 color;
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
}`,vx=`uniform float rotation;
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
}`,yx=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:V0,alphahash_pars_fragment:H0,alphamap_fragment:G0,alphamap_pars_fragment:W0,alphatest_fragment:q0,alphatest_pars_fragment:$0,aomap_fragment:X0,aomap_pars_fragment:Y0,batching_pars_vertex:Z0,batching_vertex:K0,begin_vertex:J0,beginnormal_vertex:Q0,bsdfs:j0,iridescence_fragment:tg,bumpmap_pars_fragment:eg,clipping_planes_fragment:ig,clipping_planes_pars_fragment:ng,clipping_planes_pars_vertex:sg,clipping_planes_vertex:rg,color_fragment:ag,color_pars_fragment:og,color_pars_vertex:hg,color_vertex:lg,common:cg,defaultnormal_vertex:ug,displacementmap_pars_vertex:dg,displacementmap_vertex:fg,emissivemap_fragment:pg,emissivemap_pars_fragment:mg,colorspace_fragment:gg,colorspace_pars_fragment:xg,envmap_fragment:vg,envmap_common_pars_fragment:yg,envmap_pars_fragment:_g,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:Lg,envmap_vertex:bg,fog_vertex:Sg,fog_pars_vertex:wg,fog_fragment:Tg,fog_pars_fragment:Eg,gradientmap_pars_fragment:Ag,lightmap_pars_fragment:Rg,lights_lambert_fragment:Cg,lights_lambert_pars_fragment:Pg,lights_pars_begin:Ig,lights_toon_fragment:Dg,lights_toon_pars_fragment:Ng,lights_phong_fragment:Fg,lights_phong_pars_fragment:kg,lights_physical_fragment:Ug,lights_physical_pars_fragment:Og,lights_fragment_begin:Bg,lights_fragment_maps:zg,lights_fragment_end:Vg,lightprobes_pars_fragment:Hg,logdepthbuf_fragment:Gg,logdepthbuf_pars_fragment:Wg,logdepthbuf_pars_vertex:qg,logdepthbuf_vertex:$g,map_fragment:Xg,map_pars_fragment:Yg,map_particle_fragment:Zg,map_particle_pars_fragment:Kg,metalnessmap_fragment:Jg,metalnessmap_pars_fragment:Qg,morphinstance_vertex:jg,morphcolor_vertex:t1,morphnormal_vertex:e1,morphtarget_pars_vertex:i1,morphtarget_vertex:n1,normal_fragment_begin:s1,normal_fragment_maps:r1,normal_pars_fragment:a1,normal_pars_vertex:o1,normal_vertex:h1,normalmap_pars_fragment:l1,clearcoat_normal_fragment_begin:c1,clearcoat_normal_fragment_maps:u1,clearcoat_pars_fragment:d1,iridescence_pars_fragment:f1,opaque_fragment:p1,packing:m1,premultiplied_alpha_fragment:g1,project_vertex:x1,dithering_fragment:v1,dithering_pars_fragment:y1,roughnessmap_fragment:_1,roughnessmap_pars_fragment:M1,shadowmap_pars_fragment:b1,shadowmap_pars_vertex:S1,shadowmap_vertex:w1,shadowmask_pars_fragment:T1,skinbase_vertex:E1,skinning_pars_vertex:A1,skinning_vertex:R1,skinnormal_vertex:C1,specularmap_fragment:P1,specularmap_pars_fragment:I1,tonemapping_fragment:L1,tonemapping_pars_fragment:D1,transmission_fragment:N1,transmission_pars_fragment:F1,uv_pars_fragment:k1,uv_pars_vertex:U1,uv_vertex:O1,worldpos_vertex:B1,background_vert:z1,background_frag:V1,backgroundCube_vert:H1,backgroundCube_frag:G1,cube_vert:W1,cube_frag:q1,depth_vert:$1,depth_frag:X1,distance_vert:Y1,distance_frag:Z1,equirect_vert:K1,equirect_frag:J1,linedashed_vert:Q1,linedashed_frag:j1,meshbasic_vert:tx,meshbasic_frag:ex,meshlambert_vert:ix,meshlambert_frag:nx,meshmatcap_vert:sx,meshmatcap_frag:rx,meshnormal_vert:ax,meshnormal_frag:ox,meshphong_vert:hx,meshphong_frag:lx,meshphysical_vert:cx,meshphysical_frag:ux,meshtoon_vert:dx,meshtoon_frag:fx,points_vert:px,points_frag:mx,shadow_vert:gx,shadow_frag:xx,sprite_vert:vx,sprite_frag:yx},Ba=class extends Ce{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new xa(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ar(5,5,5),r=new fe({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:Gs});r.uniforms.tEquirect.value=e;let a=new le(n,r),o=e.minFilter;return e.minFilter===jn&&(e.minFilter=ke),new Cr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},pl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new le(new Ar(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Qn||t.mapping===Ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ml(s,t,e){return new Ba(s,{minFilter:jn,generateMipmaps:t,type:Je,colorSpace:zs,depthBuffer:e})}function Fr(s,t,e){return new fe({name:s,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:si,blending:Gs,depthTest:!1,depthWrite:!1})}function Yf(s){return Fr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zf(s){return Fr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _x=256,Kf=256,Mx=512,mu=class{constructor(t){this._cubeMapGenerator=new pl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(ul(6/r),16),_x),o=Math.min(2*a,Kf),h=2/o,l=2/a,c=Math.max(Math.sqrt(Math.max(r*r-l*l/3-h*h/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ml(a,!1,!1),i.texture.minFilter=ke);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=bx());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(c*c),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*c/h):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Qn||t.mapping===Ss?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ul(n),Kf),Mx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ml(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function bx(){return Fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var xt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Un={basic:{uniforms:di([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:di([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:di([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:di([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:di([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:di([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:di([xt.points,xt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:di([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:di([xt.common,xt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:di([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:di([xt.sprite,xt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:di([xt.common,xt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:di([xt.lights,xt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Un.physical={uniforms:di([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var dl={r:0,b:0,g:0},Sx=new xe,gp=new zt;gp.set(-1,0,0,0,1,0,0,0,1);function wx(s,t,e,i,n,r){let a=new Kt(0),o=n===!0?0:1,h,l,c=null,u=0,f=null,m=new WeakMap,g=null;function v(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let _=w.mapping;(_===Qn||_===Ss||_===Aa||_===Ra)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(E):w=t.get(w)}return w}function p(E){let w=E.background,_=m.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},m.set(E,_));let S=E.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==S){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new mu(s)),_.renderTarget=g.fromTexture(w,S,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function d(E){let w=!1,_=v(E);_===null?M(a,o):_&&_.isColor&&(M(_,1),w=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(E,w){let _=v(w);_&&_.isCubeTexture?(l===void 0&&(l=new le(new Ar(1,1,1),new fe({name:"BackgroundCubeMaterial",uniforms:qs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gp),l.material.toneMapped=te.getTransfer(_.colorSpace)!==pe,(c!==_||u!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,c=_,u=_.version,f=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new le(new Ii(2,2),new fe({name:"BackgroundMaterial",uniforms:qs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.toneMapped=te.getTransfer(_.colorSpace)!==pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||u!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,c=_,u=_.version,f=s.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null))}function M(E,w){E.getRGB(dl,su(s)),e.buffers.color.setClear(dl.r,dl.g,dl.b,w,r)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),o=w,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,M(a,o)},render:d,addToRenderList:y,dispose:b}}function Tx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,a=!1;function o(I,U,D,O,B){let X=!1,H=u(I,O,D,U);r!==H&&(r=H,l(r.object)),X=m(I,O,D,B),X&&g(I,O,D,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,b(I,U,D,O),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function h(){return s.createVertexArray()}function l(I){return s.bindVertexArray(I)}function c(I){return s.deleteVertexArray(I)}function u(I,U,D,O){let B=O.wireframe===!0,X=i[U.id];X===void 0&&(X={},i[U.id]=X);let H=I.isInstancedMesh===!0?I.id:0,Q=X[H];Q===void 0&&(Q={},X[H]=Q);let Y=Q[D.id];Y===void 0&&(Y={},Q[D.id]=Y);let tt=Y[B];return tt===void 0&&(tt=f(h()),Y[B]=tt),tt}function f(I){let U=[],D=[],O=[];for(let B=0;B<e;B++)U[B]=0,D[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:O,object:I,attributes:{},index:null}}function m(I,U,D,O){let B=r.attributes,X=U.attributes,H=0,Q=D.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let rt=B[Y],yt=X[Y];if(yt===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(yt=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(yt=I.instanceColor)),rt===void 0||rt.attribute!==yt||yt&&rt.data!==yt.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function g(I,U,D,O){let B={},X=U.attributes,H=0,Q=D.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let rt=X[Y];rt===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(rt=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(rt=I.instanceColor));let yt={};yt.attribute=rt,rt&&rt.data&&(yt.data=rt.data),B[Y]=yt,H++}r.attributes=B,r.attributesNum=H,r.index=O}function v(){let I=r.newAttributes;for(let U=0,D=I.length;U<D;U++)I[U]=0}function p(I){d(I,0)}function d(I,U){let D=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;D[I]=1,O[I]===0&&(s.enableVertexAttribArray(I),O[I]=1),B[I]!==U&&(s.vertexAttribDivisor(I,U),B[I]=U)}function y(){let I=r.newAttributes,U=r.enabledAttributes;for(let D=0,O=U.length;D<O;D++)U[D]!==I[D]&&(s.disableVertexAttribArray(D),U[D]=0)}function M(I,U,D,O,B,X,H){H===!0?s.vertexAttribIPointer(I,U,D,B,X):s.vertexAttribPointer(I,U,D,O,B,X)}function b(I,U,D,O){v();let B=O.attributes,X=D.getAttributes(),H=U.defaultAttributeValues;for(let Q in X){let Y=X[Q];if(Y.location>=0){let tt=B[Q];if(tt===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor)),tt!==void 0){let rt=tt.normalized,yt=tt.itemSize,Ct=t.get(tt);if(Ct===void 0)continue;let q=Ct.buffer,ft=Ct.type,Mt=Ct.bytesPerElement,At=ft===s.INT||ft===s.UNSIGNED_INT||tt.gpuType===Ch;if(tt.isInterleavedBufferAttribute){let pt=tt.data,Gt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,Pe=tt.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Lt=0;Lt<Y.locationSize;Lt++)d(Y.location+Lt,pt.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Lt=0;Lt<Y.locationSize;Lt++)p(Y.location+Lt);s.bindBuffer(s.ARRAY_BUFFER,q);for(let Lt=0;Lt<Y.locationSize;Lt++)M(Y.location+Lt,yt/Y.locationSize,ft,rt,Gt*Mt,(Pe+yt/Y.locationSize*Lt)*Mt,At)}else{if(tt.isInstancedBufferAttribute){for(let pt=0;pt<Y.locationSize;pt++)d(Y.location+pt,tt.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let pt=0;pt<Y.locationSize;pt++)p(Y.location+pt);s.bindBuffer(s.ARRAY_BUFFER,q);for(let pt=0;pt<Y.locationSize;pt++)M(Y.location+pt,yt/Y.locationSize,ft,rt,yt*Mt,yt/Y.locationSize*pt*Mt,At)}}else if(H!==void 0){let rt=H[Q];if(rt!==void 0)switch(rt.length){case 2:s.vertexAttrib2fv(Y.location,rt);break;case 3:s.vertexAttrib3fv(Y.location,rt);break;case 4:s.vertexAttrib4fv(Y.location,rt);break;default:s.vertexAttrib1fv(Y.location,rt)}}}}y()}function E(){C();for(let I in i){let U=i[I];for(let D in U){let O=U[D];for(let B in O){let X=O[B];for(let H in X)c(X[H].object),delete X[H];delete O[B]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;let U=i[I.id];for(let D in U){let O=U[D];for(let B in O){let X=O[B];for(let H in X)c(X[H].object),delete X[H];delete O[B]}}delete i[I.id]}function _(I){for(let U in i){let D=i[U];for(let O in D){let B=D[O];if(B[I.id]===void 0)continue;let X=B[I.id];for(let H in X)c(X[H].object),delete X[H];delete B[I.id]}}}function S(I){for(let U in i){let D=i[U],O=I.isInstancedMesh===!0?I.id:0,B=D[O];if(B!==void 0){for(let X in B){let H=B[X];for(let Q in H)c(H[Q].object),delete H[Q];delete B[X]}delete D[O],Object.keys(D).length===0&&delete i[U]}}}function C(){R(),a=!0,r!==n&&(r=n,l(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function Ex(s,t,e){let i;function n(h){i=h}function r(h,l){s.drawArrays(i,h,l),e.update(l,i,1)}function a(h,l,c){c!==0&&(s.drawArraysInstanced(i,h,l,c),e.update(l,i,c))}function o(h,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,l,0,c);let f=0;for(let m=0;m<c;m++)f+=l[m];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ax(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(_){return!(_!==Fi&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===Je&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Di&&_!==Qi&&!S&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function h(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",c=h(l);c!==l&&(Bt("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:b,maxSamples:E,samples:w}}function Rx(s){let t=this,e=null,i=0,n=!1,r=!1,a=new dn,o=new zt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||i!==0||n;return n=f,i=u.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=c(u,f,0)},this.setState=function(u,f,m){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,d=s.get(u);if(!n||g===null||g.length===0||r&&!p)r?c(null):l();else{let y=r?0:i,M=y*4,b=d.clippingState||null;h.value=b,b=c(g,f,M,m);for(let E=0;E!==M;++E)b[E]=e[E];d.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,f,m,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=h.value,g!==!0||p===null){let d=m+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<d)&&(p=new Float32Array(d));for(let M=0,b=m;M!==v;++M,b+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(p,b),p[b+3]=a.constant}h.value=p,h.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var Jf=256,Cx=3,Px=20,xp=256,vp=16,Ix=3,Lx=new F,Dx=new Kt,gl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Lx}=r,h=this._renderer;this._setSize(a);let l=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=h.autoClear,f=h.autoClearColor,m=h.autoClearDepth,g=h.autoClearStencil,v=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,v===null&&(t.background=h.getClearColor(Dx));let p=new Cr(i,n,c);return p.position.copy(o),p.update(h,t),h.autoClear=u,h.autoClearColor=f,h.autoClearDepth=m,h.autoClearStencil=g,t.background=v,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Jf,ul(t))}_fromTexture(t,e){t.mapping===Qn||t.mapping===Ss?this._setSize(t.image.length===0?Jf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ml(t,!1,!1),i=Math.log2(t)-Cx;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ml(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Nx(),this._integrationMaterial=Fx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/vp);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Ix)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let h=o>0?Math.log2(e)+.5*Math.log2(6/(xp*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=h,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=kx());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Nx(){return Fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xp}u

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
	`)}function Fx(){return Fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vp}},`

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
	`)}function kx(){return Fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Px}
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
	`)}function Ux(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===Aa||m===Ra)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new Ba(g.height);return v.fromEquirectangularTexture(s,f),t.set(f,v),f.addEventListener("dispose",l),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,g=m===Aa||m===Ra,v=m===Qn||m===Ss;if(g||v){let p=e.get(f),d=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new gl(s)),p=g?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return g&&y&&y.height>0||v&&y&&h(y)?(i===null&&(i=new gl(s)),p=g?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",c),p.texture):null}}}return f}function o(f,m){return m===Aa?f.mapping=Qn:m===Ra&&(f.mapping=Ss),f}function h(f){let m=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&m++;return m===g}function l(f){let m=f.target;m.removeEventListener("dispose",l);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function c(f){let m=f.target;m.removeEventListener("dispose",c);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Ox(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Rn("WebGLRenderer: "+i+" extension not supported."),n}}}function Bx(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){h(g.target)}function h(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function c(g){let v=g.attributes;for(let p in v)t.update(v[p],s.ARRAY_BUFFER)}function u(g){let v=g.index,p=g.attributes.position,d=0;if(p===void 0)return;let y=v!==null?v.count:p.count-1,M=p.count>=65535?pa:fa,b=new M(Math.ceil(y/3)*6,1),E=b.array;if(v!==null){let _=v.array;d=v.version;for(let S=0,C=0;S<y;S+=3){let R=_[S+0],I=_[S+1],U=_[S+2];E[C++]=R,E[C++]=I,E[C++]=I,E[C++]=U,E[C++]=U,E[C++]=R}}else{d=p.version;for(let _=0,S=0;_<y;_+=3){let C=_+0,R=_+1,I=_+2;E[S++]=C,E[S++]=R,E[S++]=R,E[S++]=I,E[S++]=I,E[S++]=C}}b.version=d;let w=r.get(g);w&&t.remove(w),r.set(g,b)}function f(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&u(g)}else u(g);return r.get(g)}function m(){for(let g in n){let v=n[g].deref();v!==void 0&&h(v)}}return{get:l,update:c,getWireframeAttribute:f,dispose:m}}function zx(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function h(u,f){s.drawElements(i,f,r,u*a),e.update(f,i,1)}function l(u,f,m){m!==0&&(s.drawElementsInstanced(i,f,r,u*a,m),e.update(f,i,m))}function c(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,m);let v=0;for(let p=0;p<m;p++)v+=f[p];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=h,this.renderInstances=l,this.renderMultiDraw=c}function Vx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Ut("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Hx(s,t,e){let i=new WeakMap,n=new Jt;function r(a,o,h){let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,f=i.get(o);if(f===void 0||f.count!==u){let C=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;m===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let b=o.attributes.position.count*M,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*E*4*u),_=new ca(w,b,E,u);_.type=Qi,_.needsUpdate=!0;let S=M*4;for(let R=0;R<u;R++){let I=p[R],U=d[R],D=y[R],O=b*E*4*R;for(let B=0;B<I.count;B++){let X=B*S;m===!0&&(n.fromBufferAttribute(I,B),w[O+X+0]=n.x,w[O+X+1]=n.y,w[O+X+2]=n.z,w[O+X+3]=0),g===!0&&(n.fromBufferAttribute(U,B),w[O+X+4]=n.x,w[O+X+5]=n.y,w[O+X+6]=n.z,w[O+X+7]=0),v===!0&&(n.fromBufferAttribute(D,B),w[O+X+8]=n.x,w[O+X+9]=n.y,w[O+X+10]=n.z,w[O+X+11]=D.itemSize===4?n.w:1)}}f={count:u,texture:_,size:new Nt(b,E)},i.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];let g=o.morphTargetsRelative?1:1-m;h.getUniforms().setValue(s,"morphTargetBaseInfluence",g),h.getUniforms().setValue(s,"morphTargetInfluences",l)}h.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),h.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Gx(s,t,e,i,n){let r=new WeakMap;function a(l){let c=n.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",h)===!1&&l.addEventListener("dispose",h),r.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==c&&(m.update(),r.set(m,c))}return f}function o(){r=new WeakMap}function h(l){let c=l.target;c.removeEventListener("dispose",h),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var Wx={[Uc]:"LINEAR_TONE_MAPPING",[Oc]:"REINHARD_TONE_MAPPING",[Bc]:"CINEON_TONE_MAPPING",[zc]:"ACES_FILMIC_TONE_MAPPING",[Hc]:"AGX_TONE_MAPPING",[Gc]:"NEUTRAL_TONE_MAPPING",[Vc]:"CUSTOM_TONE_MAPPING"};function qx(s,t,e,i,n,r){let a=new Ce(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,h=null,l=null,c=new $e;c.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Re([0,2,0,0,2,0],2));let u=new fh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new le(c,u),m=new Rr(-1,1,1,-1,0,1),g=null,v=null,p=!1,d,y=null,M=[],b=!1,E=performance.now();this.setSize=function(w,_){a.setSize(w,_),o!==null&&o.setSize(w,_),h!==null&&h.setSize(w,_);for(let S=0;S<M.length;S++){let C=M[S];C.setSize&&C.setSize(w,_)}},this.setEffects=function(w){M=w,b=M.length>0&&M[0].isRenderPass===!0;let _=a.width,S=a.height;M.length>0&&o===null&&(o=new Ce(_,S,{type:Je,depthBuffer:!1,stencilBuffer:!1}),h=new Ce(_,S,{type:Je,depthBuffer:!1,stencilBuffer:!1}));let C=n===!0&&M.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new pn(_,S),r===!0&&(l.format=Fn,l.type=Ws)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<M.length;R++){let I=M[R];I.setSize&&I.setSize(_,S),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(w,_){if(p||w.toneMapping===Ji&&M.length===0)return!1;if(y=_,_!==null){let S=_.width,C=_.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return b===!1&&w.setRenderTarget(a),d=w.toneMapping,w.toneMapping=Ji,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=d,p=!0;let _=performance.now(),S=(_-E)/1e3;E=_;let C=a,R=o;for(let I=0;I<M.length;I++){let U=M[I];U.enabled!==!1&&(U.render(w,R,C,S),U.needsSwap!==!1&&(C=R,R=R===o?h:o))}if(g!==w.outputColorSpace||v!==w.toneMapping){g=w.outputColorSpace,v=w.toneMapping,u.defines={},te.getTransfer(g)===pe&&(u.defines.SRGB_TRANSFER="");let I=Wx[v];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(y),w.render(f,m),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var yp=new xi,_p=new pn(1,1),Mp=new ya(1),bp=new ca,Sp=new gs,wp=new xa,Qf=[],jf=[],tp=new Float32Array(16),ep=new Float32Array(9),ip=new Float32Array(4);function kr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Qf[n];if(r===void 0&&(r=new Float32Array(n),Qf[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Xe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ye(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function vl(s,t){let e=jf[t];e===void 0&&(e=new Int32Array(t),jf[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function $x(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Xx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2fv(this.addr,t),Ye(e,t)}}function Yx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;s.uniform3fv(this.addr,t),Ye(e,t)}}function Zx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4fv(this.addr,t),Ye(e,t)}}function Kx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,i))return;ip.set(i),s.uniformMatrix2fv(this.addr,!1,ip),Ye(e,i)}}function Jx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,i))return;ep.set(i),s.uniformMatrix3fv(this.addr,!1,ep),Ye(e,i)}}function Qx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,i))return;tp.set(i),s.uniformMatrix4fv(this.addr,!1,tp),Ye(e,i)}}function jx(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function tv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2iv(this.addr,t),Ye(e,t)}}function ev(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3iv(this.addr,t),Ye(e,t)}}function iv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4iv(this.addr,t),Ye(e,t)}}function nv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function sv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2uiv(this.addr,t),Ye(e,t)}}function rv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3uiv(this.addr,t),Ye(e,t)}}function av(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4uiv(this.addr,t),Ye(e,t)}}function yl(s){return s.version===0&&(s.compareFunction=tu,s.needsUpdate=!0),s}function ov(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=yl(_p):r=yp,e.setTexture2D(t||r,n)}function hv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Sp,n)}function lv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=yl(Mp):r=wp,e.setTextureCube(t||r,n)}function cv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||bp,n)}function uv(s){switch(s){case 5126:return $x;case 35664:return Xx;case 35665:return Yx;case 35666:return Zx;case 35674:return Kx;case 35675:return Jx;case 35676:return Qx;case 5124:case 35670:return jx;case 35667:case 35671:return tv;case 35668:case 35672:return ev;case 35669:case 35673:return iv;case 5125:return nv;case 36294:return sv;case 36295:return rv;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return cv}}function dv(s,t){s.uniform1fv(this.addr,t)}function fv(s,t){let e=kr(t,this.size,2);s.uniform2fv(this.addr,e)}function pv(s,t){let e=kr(t,this.size,3);s.uniform3fv(this.addr,e)}function mv(s,t){let e=kr(t,this.size,4);s.uniform4fv(this.addr,e)}function gv(s,t){let e=kr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function xv(s,t){let e=kr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function vv(s,t){let e=kr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function yv(s,t){s.uniform1iv(this.addr,t)}function _v(s,t){s.uniform2iv(this.addr,t)}function Mv(s,t){s.uniform3iv(this.addr,t)}function bv(s,t){s.uniform4iv(this.addr,t)}function Sv(s,t){s.uniform1uiv(this.addr,t)}function wv(s,t){s.uniform2uiv(this.addr,t)}function Tv(s,t){s.uniform3uiv(this.addr,t)}function Ev(s,t){s.uniform4uiv(this.addr,t)}function Av(s,t,e){let i=this.cache,n=t.length,r=vl(e,n);Xe(i,r)||(s.uniform1iv(this.addr,r),Ye(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=yl(_p):a=yp;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Rv(s,t,e){let i=this.cache,n=t.length,r=vl(e,n);Xe(i,r)||(s.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Sp,r[a])}function Cv(s,t,e){let i=this.cache,n=t.length,r=vl(e,n);Xe(i,r)||(s.uniform1iv(this.addr,r),Ye(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=yl(Mp):a=wp;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Pv(s,t,e){let i=this.cache,n=t.length,r=vl(e,n);Xe(i,r)||(s.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||bp,r[a])}function Iv(s){switch(s){case 5126:return dv;case 35664:return fv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return xv;case 35676:return vv;case 5124:case 35670:return yv;case 35667:case 35671:return _v;case 35668:case 35672:return Mv;case 35669:case 35673:return bv;case 5125:return Sv;case 36294:return wv;case 36295:return Tv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Pv}}var gu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=uv(e.type)}},xu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Iv(e.type)}},vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},fu=/(\w+)(\])?(\[|\.)?/g;function np(s,t){s.seq.push(t),s.map[t.id]=t}function Lv(s,t,e){let i=s.name,n=i.length;for(fu.lastIndex=0;;){let r=fu.exec(i),a=fu.lastIndex,o=r[1],h=r[2]==="]",l=r[3];if(h&&(o=o|0),l===void 0||l==="["&&a+2===n){np(e,l===void 0?new gu(o,s,t):new xu(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new vu(o),np(e,u)),e=u}}}var Nr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),h=t.getUniformLocation(e,o.name);Lv(o,h,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],h=i[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function sp(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Dv=37297,Nv=0;function Fv(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var rp=new zt;function kv(s){te._getMatrix(rp,te.workingColorSpace,s);let t=`mat3( ${rp.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case oa:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ap(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Fv(s.getShaderSource(t),o)}else return r}function Uv(s,t){let e=kv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ov={[Uc]:"Linear",[Oc]:"Reinhard",[Bc]:"Cineon",[zc]:"ACESFilmic",[Hc]:"AgX",[Gc]:"Neutral",[Vc]:"Custom"};function Bv(s,t){let e=Ov[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fl=new F;function zv(){te.getLuminanceCoefficients(fl);let s=fl.x.toFixed(4),t=fl.y.toFixed(4),e=fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function Hv(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Gv(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Oa(s){return s!==""}function op(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(s){return s.replace(Wv,qv)}function qv(s,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yu(e)}var $v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(s){return s.replace($v,Xv)}function Xv(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function cp(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Yv={[Ea]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function Zv(s){return Yv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Kv={[Ss]:"ENVMAP_MODE_REFRACTION"};function Jv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Kv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qv={[kc]:"ENVMAP_BLENDING_MULTIPLY",[Rf]:"ENVMAP_BLENDING_MIX",[Cf]:"ENVMAP_BLENDING_ADD"};function jv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Qv[s.combine]||"ENVMAP_BLENDING_NONE"}function ty(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,h=Zv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Jv(e),u=jv(e),f=Vv(e),m=Hv(r),g=n.createProgram(),v,p,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Oa).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Oa).join(`
`),p.length>0&&(p+=`
`)):(v=[cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),p=[cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ji?"#define TONE_MAPPING":"",e.toneMapping!==Ji?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Ji?Bv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Uv("linearToOutputTexel",e.outputColorSpace),zv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oa).join(`
`)),a=yu(a),a=op(a,e),a=hp(a,e),o=yu(o),o=op(o,e),o=hp(o,e),a=lp(a),o=lp(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===ki?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ki?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=d+v+a,M=d+p+o,b=sp(n,n.VERTEX_SHADER,y),E=sp(n,n.FRAGMENT_SHADER,M);n.attachShader(g,b),n.attachShader(g,E),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function w(R){if(s.debug.checkShaderErrors){let I=n.getProgramInfoLog(g)||"",U=n.getShaderInfoLog(b)||"",D=n.getShaderInfoLog(E)||"",O=I.trim(),B=U.trim(),X=D.trim(),H=!0,Q=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,b,E);else{let Y=ap(n,b,"vertex"),tt=ap(n,E,"fragment");Ut("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+Y+`
`+tt)}else O!==""?Bt("WebGLProgram: Program Info Log:",O):(B===""||X==="")&&(Q=!1);Q&&(R.diagnostics={runnable:H,programLog:O,vertexShader:{log:B,prefix:v},fragmentShader:{log:X,prefix:p}})}n.deleteShader(b),n.deleteShader(E),_=new Nr(n,g),S=Gv(n,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(g,Dv)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=E,this}var ey=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Mu(t),e.set(t,i)),i}},Mu=class{constructor(t){this.id=ey++,this.code=t,this.usedTimes=0}};function iy(s){return s===ws||s===Da||s===Na}function ny(s,t,e,i,n,r){let a=new ua,o=new _u,h=new Set,l=[],c=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return h.add(_),_===0?"uv":`uv${_}`}function g(_,S,C,R,I,U){let D=R.fog,O=I.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=t.get(_.envMap||B,X),Q=f[_.type],Y=i.precision;_.precision!==null&&(Y=i.getMaxPrecision(_.precision),Y!==_.precision&&Bt("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));let tt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,rt=tt!==void 0?tt.length:0,yt=0;O.morphAttributes.position!==void 0&&(yt=1),O.morphAttributes.normal!==void 0&&(yt=2),O.morphAttributes.color!==void 0&&(yt=3);let Ct,q,ft,Mt;if(Q){let gt=Un[Q];Ct=gt.vertexShader,q=gt.fragmentShader}else{Ct=_.vertexShader,q=_.fragmentShader;let gt=o.getVertexShaderStage(_),$t=o.getFragmentShaderStage(_);o.update(_,gt,$t),ft=gt.id,Mt=$t.id}let At=s.getRenderTarget(),pt=s.state.buffers.depth.getReversed(),Gt=I.isInstancedMesh===!0,Pe=I.isBatchedMesh===!0,Lt=!!_.map,ae=!!_.matcap,we=!!H,Qt=we&&H.isPMREMTexture===!0,ei=!!_.aoMap,De=!!_.lightMap,Wi=!!_.bumpMap&&_.wireframe===!1,Te=!!_.normalMap,rn=!!_.displacementMap,ii=!!_.emissiveMap,Ai=!!_.metalnessMap,qi=!!_.roughnessMap,$i=_.anisotropy>0,k=_.clearcoat>0,Xi=_.diffuseRoughness>0,Ee=_.dispersion>0,Ae=_.retroreflectivity>0,ht=_.iridescence>0,We=_.sheen>0,Ft=_.transmission>0,Wt=$i&&!!_.anisotropyMap,P=k&&!!_.clearcoatMap,T=k&&!!_.clearcoatNormalMap,z=k&&!!_.clearcoatRoughnessMap,et=Xi&&!!_.diffuseRoughnessMap,j=ht&&!!_.iridescenceMap,at=ht&&!!_.iridescenceThicknessMap,lt=We&&!!_.sheenColorMap,K=We&&!!_.sheenRoughnessMap,J=!!_.specularMap,ot=!!_.specularColorMap,bt=!!_.specularIntensityMap,L=Ft&&!!_.transmissionMap,Z=Ft&&!!_.thicknessMap,it=!!_.gradientMap,st=!!_.alphaMap,dt=_.alphaTest>0,mt=!!_.alphaHash,kt=!!_.extensions,nt=Ji;_.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(nt=s.toneMapping);let qt=Qt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Rt={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:Ct,fragmentShader:q,defines:_.defines,customVertexShaderID:ft,customFragmentShaderID:Mt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:Pe,batchingColor:Pe&&I._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&I.instanceColor!==null,instancingMorph:Gt&&I.morphTexture!==null,outputColorSpace:At===null?s.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Lt,matcap:ae,envMap:we,envMapMode:we&&H.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?qt.length-1:null,envMapSize:Qt?qt[0].width:null,aoMap:ei,lightMap:De,bumpMap:Wi,normalMap:Te,displacementMap:rn,emissiveMap:ii,normalMapObjectSpace:Te&&_.normalMapType===Lf,normalMapTangentSpace:Te&&_.normalMapType===Qc,packedNormalMap:Te&&_.normalMapType===Qc&&iy(_.normalMap.format),metalnessMap:Ai,roughnessMap:qi,anisotropy:$i,anisotropyMap:Wt,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:z,diffuseRoughness:Xi,diffuseRoughnessMap:et,dispersion:Ee,retroreflection:Ae,iridescence:ht,iridescenceMap:j,iridescenceThicknessMap:at,sheen:We,sheenColorMap:lt,sheenRoughnessMap:K,specularMap:J,specularColorMap:ot,specularIntensityMap:bt,transmission:Ft,transmissionMap:L,thicknessMap:Z,gradientMap:it,opaque:_.transparent===!1&&_.blending===Ir&&_.alphaToCoverage===!1,alphaMap:st,alphaTest:dt,alphaHash:mt,combine:_.combine,mapUv:Lt&&m(_.map.channel),aoMapUv:ei&&m(_.aoMap.channel),lightMapUv:De&&m(_.lightMap.channel),bumpMapUv:Wi&&m(_.bumpMap.channel),normalMapUv:Te&&m(_.normalMap.channel),displacementMapUv:rn&&m(_.displacementMap.channel),emissiveMapUv:ii&&m(_.emissiveMap.channel),metalnessMapUv:Ai&&m(_.metalnessMap.channel),roughnessMapUv:qi&&m(_.roughnessMap.channel),anisotropyMapUv:Wt&&m(_.anisotropyMap.channel),clearcoatMapUv:P&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:at&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&m(_.sheenRoughnessMap.channel),specularMapUv:J&&m(_.specularMap.channel),specularColorMapUv:ot&&m(_.specularColorMap.channel),specularIntensityMapUv:bt&&m(_.specularIntensityMap.channel),transmissionMapUv:L&&m(_.transmissionMap.channel),thicknessMapUv:Z&&m(_.thicknessMap.channel),alphaMapUv:st&&m(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Te||$i),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(Lt||st),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&Te===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:yt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:nt,decodeVideoTexture:Lt&&_.map.isVideoTexture===!0&&te.getTransfer(_.map.colorSpace)===pe,decodeVideoTextureEmissive:ii&&_.emissiveMap.isVideoTexture===!0&&te.getTransfer(_.emissiveMap.colorSpace)===pe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===_i,flipSided:_.side===si,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:kt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&_.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Rt.vertexUv1s=h.has(1),Rt.vertexUv2s=h.has(2),Rt.vertexUv3s=h.has(3),h.clear(),Rt}function v(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)S.push(C),S.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(p(S,_),d(S,_)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function d(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let S=f[_.type],C;if(S){let R=Un[S];C=qf.clone(R.uniforms)}else C=_.uniforms;return C}function M(_,S){let C=c.get(S);return C!==void 0?++C.usedTimes:(C=new ty(s,S,_,n),l.push(C),c.set(S,C)),C}function b(_){if(--_.usedTimes===0){let S=l.indexOf(_);l[S]=l[l.length-1],l.pop(),c.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:E,programs:l,dispose:w}}function sy(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,h){s.get(a)[o]=h}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function ry(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function up(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function dp(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,g,v,p,d){let y=s[t];return y===void 0?(y={id:f.id,object:f,geometry:m,material:g,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:d},s[t]=y):(y.id=f.id,y.object=f,y.geometry=m,y.material=g,y.materialVariant=a(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=p,y.group=d),t++,y}function h(f,m,g,v,p,d,y){y.reversedDepth===!0&&(p=-p);let M=o(f,m,g,v,p,d);g.transmission>0?i.push(M):g.transparent===!0?n.push(M):e.push(M)}function l(f,m,g,v,p,d){let y=o(f,m,g,v,p,d);g.transmission>0?i.unshift(y):g.transparent===!0?n.unshift(y):e.unshift(y)}function c(f,m){e.length>1&&e.sort(f||ry),i.length>1&&i.sort(m||up),n.length>1&&n.sort(m||up)}function u(){for(let f=t,m=s.length;f<m;f++){let g=s[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:h,unshift:l,finish:u,sort:c}}function ay(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new dp,s.set(i,[a])):n>=r.length?(a=new dp,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function oy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Kt};break;case"SpotLight":e={position:new F,direction:new F,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new F,halfWidth:new F,halfHeight:new F};break}return s[t.id]=e,e}}}function hy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ly=0;function cy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function uy(s){let t=new oy,e=hy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new F,r=new xe,a=new xe;function o(l){let c=0,u=0,f=0,m=0,g=0,v=0,p=0,d=0,y=0,M=0,b=0,E=0,w=0,_=0,S=0,C=0;l.sort(cy);for(let I=0,U=l.length;I<U;I++){let D=l[I],O=D.color,B=D.intensity,X=D.distance,H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ws?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)c+=O.r*B,u+=O.g*B,f+=O.b*B;else if(D.isSunLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Y=D.shadow,tt=e.get(D);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[g]=tt,i.sunShadowMap[g]=H;let rt=Y.getViewportCount();for(let yt=0;yt<rt;yt++)i.sunShadowMatrix[v+yt]=Y.getMatrix(yt),i.sunShadowCascade[v+yt]=Y._cascadeData[yt];v+=rt,g++}i.sun[m]=Q,m++}else if(D.isDirectionalLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Y=D.shadow,tt=e.get(D);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,i.directionalShadow[p]=tt,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=D.shadow.matrix,E++}i.directional[p]=Q,p++}else if(D.isSpotLight){let Q=t.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(O).multiplyScalar(B),Q.distance=X,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,i.spot[y]=Q;let Y=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,Y.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[y]=Y.matrix,D.castShadow){let tt=e.get(D);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,i.spotShadow[y]=tt,i.spotShadowMap[y]=H,_++}y++}else if(D.isRectAreaLight){let Q=t.get(D);Q.color.copy(O).multiplyScalar(B),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),i.rectArea[M]=Q,M++}else if(D.isPointLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let Y=D.shadow,tt=e.get(D);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,tt.shadowCameraNear=Y.camera.near,tt.shadowCameraFar=Y.camera.far,i.pointShadow[d]=tt,i.pointShadowMap[d]=H,i.pointShadowMatrix[d]=D.shadow.matrix,w++}i.point[d]=Q,d++}else if(D.isHemisphereLight){let Q=t.get(D);Q.skyColor.copy(D.color).multiplyScalar(B),Q.groundColor.copy(D.groundColor).multiplyScalar(B),i.hemi[b]=Q,b++}}M>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.sunLength!==m||R.directionalLength!==p||R.pointLength!==d||R.spotLength!==y||R.rectAreaLength!==M||R.hemiLength!==b||R.numSunShadows!==g||R.numDirectionalShadows!==E||R.numPointShadows!==w||R.numSpotShadows!==_||R.numSpotMaps!==S)&&(i.sun.length=m,i.directional.length=p,i.spot.length=y,i.rectArea.length=M,i.point.length=d,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,R.sunLength=m,R.directionalLength=p,R.pointLength=d,R.spotLength=y,R.rectAreaLength=M,R.hemiLength=b,R.numSunShadows=g,R.numDirectionalShadows=E,R.numPointShadows=w,R.numSpotShadows=_,R.numSpotMaps=S,i.version=ly++)}function h(l,c){let u=0,f=0,m=0,g=0,v=0,p=0,d=c.matrixWorldInverse;for(let y=0,M=l.length;y<M;y++){let b=l[y];if(b.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(d),u++}else if(b.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(d),f++}else if(b.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(d),g++}else if(b.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(d),a.identity(),r.copy(b.matrixWorld),r.premultiply(d),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let E=i.point[m];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(d),m++}else if(b.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(d),p++}}}return{setup:o,setupView:h,state:i}}function fp(s){let t=new uy(s),e=[],i=[],n=[];function r(u){c.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function h(){t.setup(e),n.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:h,setupLightsView:l,pushLight:a,pushShadow:o}}function dy(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new fp(s),t.set(n,[o])):r>=a.length?(o=new fp(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,py=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,my=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],gy=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],pp=new xe,Ua=new F,pu=new F;function xy(s,t,e){let i=new Vs,n=new Nt,r=new Nt,a=new Jt,o=new ph,h=new mh,l={},c=e.maxTextureSize,u={[Nn]:si,[si]:Nn,[_i]:_i},f=new fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:fy,fragmentShader:py}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new le(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ea;let d=this.type;this.render=function(w,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===uf&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ea);let C=s.getRenderTarget(),R=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Gs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=d!==this.type;D&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(B=>B.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,B=w.length;O<B;O++){let X=w[O],H=X.shadow;if(H===void 0){Bt("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);let Q=H.getFrameExtents();n.multiply(Q),r.copy(H.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(r.x=Math.floor(c/Q.x),n.x=r.x*Q.x,H.mapSize.x=r.x),n.y>c&&(r.y=Math.floor(c/Q.y),n.y=r.y*Q.y,H.mapSize.y=r.y));let Y=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Pr){if(X.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Ce(n.x,n.y,{format:ws,type:Je,minFilter:ke,magFilter:ke,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new pn(n.x,n.y,Qi),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=Pn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ie,H.map.depthTexture.magFilter=Ie}else X.isPointLight?(H.map=new Ba(n.x),H.map.depthTexture=new ya(n.x,Ni)):(H.map=new Ce(n.x,n.y),H.map.depthTexture=new pn(n.x,n.y,Ni)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=Pn,this.type===Ea?(H.map.depthTexture.compareFunction=Y?jc:Fa,H.map.depthTexture.minFilter=ke,H.map.depthTexture.magFilter=ke):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ie,H.map.depthTexture.magFilter=Ie);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==n.x||H.map.height!==n.y)&&H.map.setSize(n.x,n.y);let tt=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,S);let rt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let yt=0;yt<tt;yt++){let Ct=H.getCamera(yt);if(X.isPointLight){let q=H.camera,ft=H.matrix,Mt=X.distance||q.far;Mt!==q.far&&(q.far=Mt,q.updateProjectionMatrix()),Ua.setFromMatrixPosition(X.matrixWorld),q.position.copy(Ua),pu.copy(q.position),pu.add(my[yt]),q.up.copy(gy[yt]),q.lookAt(pu),q.updateMatrixWorld(),ft.makeTranslation(-Ua.x,-Ua.y,-Ua.z),pp.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),H._frustum.setFromProjectionMatrix(pp,q.coordinateSystem,q.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,yt),s.clear();else{yt===0&&(s.setRenderTarget(H.map),s.clear());let q=H.getViewport(yt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),U.viewport(a)}i=H.getFrustum(yt),b(_,S,Ct,X,rt,this.type)}H.isPointLightShadow!==!0&&this.type===Pr&&y(H,S),H.needsUpdate=!1}d=this.type,p.needsUpdate=!1,s.setRenderTarget(C,R,I)};function y(w,_){let S=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ce(n.x,n.y,{format:ws,type:Je}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(_,null,S,f,v,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(_,null,S,m,v,null)}function M(w,_,S,C){let R=null,I=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)R=I;else if(R=S.isPointLight===!0?h:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=R.uuid,D=_.uuid,O=l[U];O===void 0&&(O={},l[U]=O);let B=O[D];B===void 0&&(B=R.clone(),O[D]=B,_.addEventListener("dispose",E)),R=B}if(R.visible=_.visible,R.wireframe=_.wireframe,C===Pr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=s.properties.get(R);U.light=S}return R}function b(w,_,S,C,R,I){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Pr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let O=t.update(w),B=w.material;if(Array.isArray(B)){let X=O.groups;for(let H=0,Q=X.length;H<Q;H++){let Y=X[H],tt=B[Y.materialIndex];if(tt&&tt.visible){let rt=M(w,tt,C,I);w.onBeforeShadow(s,w,_,S,O,rt,Y),s.renderBufferDirect(S,null,O,rt,w,Y),w.onAfterShadow(s,w,_,S,O,rt,Y)}}}else if(B.visible){let X=M(w,B,C,I);w.onBeforeShadow(s,w,_,S,O,X,null),s.renderBufferDirect(S,null,O,X,w,null),w.onAfterShadow(s,w,_,S,O,X,null)}}let D=w.children;for(let O=0,B=D.length;O<B;O++)b(D[O],_,S,C,R,I)}function E(w){w.target.removeEventListener("dispose",E);for(let S in l){let C=l[S],R=w.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function vy(s,t){function e(){let L=!1,Z=new Jt,it=null,st=new Jt(0,0,0,0);return{setMask:function(dt){it!==dt&&!L&&(s.colorMask(dt,dt,dt,dt),it=dt)},setLocked:function(dt){L=dt},setClear:function(dt,mt,kt,nt,qt){qt===!0&&(dt*=nt,mt*=nt,kt*=nt),Z.set(dt,mt,kt,nt),st.equals(Z)===!1&&(s.clearColor(dt,mt,kt,nt),st.copy(Z))},reset:function(){L=!1,it=null,st.set(-1,0,0,0)}}}function i(){let L=!1,Z=!1,it=null,st=null,dt=null;return{setReversed:function(mt){if(Z!==mt){let kt=t.get("EXT_clip_control");mt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),Z=mt;let nt=dt;dt=null,this.setClear(nt)}},getReversed:function(){return Z},setTest:function(mt){mt?pt(s.DEPTH_TEST):Gt(s.DEPTH_TEST)},setMask:function(mt){it!==mt&&!L&&(s.depthMask(mt),it=mt)},setFunc:function(mt){if(Z&&(mt=Gf[mt]),st!==mt){switch(mt){case Qo:s.depthFunc(s.NEVER);break;case jo:s.depthFunc(s.ALWAYS);break;case th:s.depthFunc(s.LESS);break;case _r:s.depthFunc(s.LEQUAL);break;case eh:s.depthFunc(s.EQUAL);break;case ih:s.depthFunc(s.GEQUAL);break;case nh:s.depthFunc(s.GREATER);break;case sh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}st=mt}},setLocked:function(mt){L=mt},setClear:function(mt){dt!==mt&&(dt=mt,Z&&(mt=1-mt),s.clearDepth(mt))},reset:function(){L=!1,it=null,st=null,dt=null,Z=!1}}}function n(){let L=!1,Z=null,it=null,st=null,dt=null,mt=null,kt=null,nt=null,qt=null;return{setTest:function(Rt){L||(Rt?pt(s.STENCIL_TEST):Gt(s.STENCIL_TEST))},setMask:function(Rt){Z!==Rt&&!L&&(s.stencilMask(Rt),Z=Rt)},setFunc:function(Rt,gt,$t){(it!==Rt||st!==gt||dt!==$t)&&(s.stencilFunc(Rt,gt,$t),it=Rt,st=gt,dt=$t)},setOp:function(Rt,gt,$t){(mt!==Rt||kt!==gt||nt!==$t)&&(s.stencilOp(Rt,gt,$t),mt=Rt,kt=gt,nt=$t)},setLocked:function(Rt){L=Rt},setClear:function(Rt){qt!==Rt&&(s.clearStencil(Rt),qt=Rt)},reset:function(){L=!1,Z=null,it=null,st=null,dt=null,mt=null,kt=null,nt=null,qt=null}}}let r=new e,a=new i,o=new n,h={},l=new WeakMap,c={},u={},f={},m=new WeakMap,g=[],v=null,p=!1,d=null,y=null,M=null,b=null,E=null,w=null,_=null,S=new Kt(0,0,0),C=0,R=!1,I=null,U=null,D=null,O=null,B=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=Q>=1):Y.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=Q>=2);let tt=null,rt={},yt=s.getParameter(s.SCISSOR_BOX),Ct=s.getParameter(s.VIEWPORT),q=new Jt().fromArray(yt),ft=new Jt().fromArray(Ct);function Mt(L,Z,it,st){let dt=new Uint8Array(4),mt=s.createTexture();s.bindTexture(L,mt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let kt=0;kt<it;kt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(Z,0,s.RGBA,1,1,st,0,s.RGBA,s.UNSIGNED_BYTE,dt):s.texImage2D(Z+kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,dt);return mt}let At={};At[s.TEXTURE_2D]=Mt(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=Mt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[s.TEXTURE_2D_ARRAY]=Mt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=Mt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(s.DEPTH_TEST),a.setFunc(_r),Te(!1),rn(Ic),pt(s.CULL_FACE),De(Gs);function pt(L){c[L]!==!0&&(s.enable(L),c[L]=!0)}function Gt(L){c[L]!==!1&&(s.disable(L),c[L]=!1)}function Pe(L,Z){return L===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===Z&&f[s.READ_FRAMEBUFFER]===Z?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Z),f[s.DRAW_FRAMEBUFFER]=Z,f[s.READ_FRAMEBUFFER]=Z,!0):f[L]===Z?!1:(s.bindFramebuffer(L,Z),f[L]=Z,!0)}function Lt(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),f[L]||null}function ae(L,Z){let it=g,st=!1;if(L){it=m.get(Z),it===void 0&&(it=[],m.set(Z,it));let dt=L.textures;if(it.length!==dt.length||it[0]!==s.COLOR_ATTACHMENT0){for(let mt=0,kt=dt.length;mt<kt;mt++)it[mt]=s.COLOR_ATTACHMENT0+mt;it.length=dt.length,st=!0}}else it[0]!==s.BACK&&(it[0]=s.BACK,st=!0);st&&s.drawBuffers(it)}function we(L){return v!==L?(s.useProgram(L),v=L,!0):!1}let Qt={[Jn]:s.FUNC_ADD,[df]:s.FUNC_SUBTRACT,[ff]:s.FUNC_REVERSE_SUBTRACT};Qt[pf]=s.MIN,Qt[mf]=s.MAX;let ei={[gf]:s.ZERO,[Mi]:s.ONE,[xf]:s.SRC_COLOR,[Fc]:s.SRC_ALPHA,[Sf]:s.SRC_ALPHA_SATURATE,[Mf]:s.DST_COLOR,[yf]:s.DST_ALPHA,[vf]:s.ONE_MINUS_SRC_COLOR,[bs]:s.ONE_MINUS_SRC_ALPHA,[bf]:s.ONE_MINUS_DST_COLOR,[_f]:s.ONE_MINUS_DST_ALPHA,[wf]:s.CONSTANT_COLOR,[Tf]:s.ONE_MINUS_CONSTANT_COLOR,[Ef]:s.CONSTANT_ALPHA,[Af]:s.ONE_MINUS_CONSTANT_ALPHA};function De(L,Z,it,st,dt,mt,kt,nt,qt,Rt){if(L===Gs){p===!0&&(Gt(s.BLEND),p=!1);return}if(p===!1&&(pt(s.BLEND),p=!0),L!==mn){if(L!==d||Rt!==R){if((y!==Jn||E!==Jn)&&(s.blendEquation(s.FUNC_ADD),y=Jn,E=Jn),Rt)switch(L){case Ir:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lc:s.blendFunc(s.ONE,s.ONE);break;case Dc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Nc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ut("WebGLState: Invalid blending: ",L);break}else switch(L){case Ir:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Dc:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",L);break}M=null,b=null,w=null,_=null,S.set(0,0,0),C=0,d=L,R=Rt}return}dt=dt||Z,mt=mt||it,kt=kt||st,(Z!==y||dt!==E)&&(s.blendEquationSeparate(Qt[Z],Qt[dt]),y=Z,E=dt),(it!==M||st!==b||mt!==w||kt!==_)&&(s.blendFuncSeparate(ei[it],ei[st],ei[mt],ei[kt]),M=it,b=st,w=mt,_=kt),(nt.equals(S)===!1||qt!==C)&&(s.blendColor(nt.r,nt.g,nt.b,qt),S.copy(nt),C=qt),d=L,R=!1}function Wi(L,Z){L.side===_i?Gt(s.CULL_FACE):pt(s.CULL_FACE);let it=L.side===si;Z&&(it=!it),Te(it),L.blending===Ir&&L.transparent===!1?De(Gs):De(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let st=L.stencilWrite;o.setTest(st),st&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ai(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?pt(s.SAMPLE_ALPHA_TO_COVERAGE):Gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Te(L){I!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),I=L)}function rn(L){L!==lf?(pt(s.CULL_FACE),L!==U&&(L===Ic?s.cullFace(s.BACK):L===cf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Gt(s.CULL_FACE),U=L}function ii(L){L!==D&&(H&&s.lineWidth(L),D=L)}function Ai(L,Z,it){L?(pt(s.POLYGON_OFFSET_FILL),(O!==Z||B!==it)&&(O=Z,B=it,a.getReversed()&&(Z=-Z,it=-it),s.polygonOffset(Z,it))):Gt(s.POLYGON_OFFSET_FILL)}function qi(L){L?pt(s.SCISSOR_TEST):Gt(s.SCISSOR_TEST)}function $i(L){L===void 0&&(L=s.TEXTURE0+X-1),tt!==L&&(s.activeTexture(L),tt=L)}function k(L,Z,it){it===void 0&&(tt===null?it=s.TEXTURE0+X-1:it=tt);let st=rt[it];st===void 0&&(st={type:void 0,texture:void 0},rt[it]=st),(st.type!==L||st.texture!==Z)&&(tt!==it&&(s.activeTexture(it),tt=it),s.bindTexture(L,Z||At[L]),st.type=L,st.texture=Z)}function Xi(){let L=rt[tt];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ee(){try{s.compressedTexImage2D(...arguments)}catch(L){Ut("WebGLState:",L)}}function Ae(){try{s.compressedTexImage3D(...arguments)}catch(L){Ut("WebGLState:",L)}}function ht(){try{s.texSubImage2D(...arguments)}catch(L){Ut("WebGLState:",L)}}function We(){try{s.texSubImage3D(...arguments)}catch(L){Ut("WebGLState:",L)}}function Ft(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Ut("WebGLState:",L)}}function Wt(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Ut("WebGLState:",L)}}function P(){try{s.texStorage2D(...arguments)}catch(L){Ut("WebGLState:",L)}}function T(){try{s.texStorage3D(...arguments)}catch(L){Ut("WebGLState:",L)}}function z(){try{s.texImage2D(...arguments)}catch(L){Ut("WebGLState:",L)}}function et(){try{s.texImage3D(...arguments)}catch(L){Ut("WebGLState:",L)}}function j(L){return u[L]!==void 0?u[L]:s.getParameter(L)}function at(L,Z){u[L]!==Z&&(s.pixelStorei(L,Z),u[L]=Z)}function lt(L){q.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),q.copy(L))}function K(L){ft.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),ft.copy(L))}function J(L,Z){let it=l.get(Z);it===void 0&&(it=new WeakMap,l.set(Z,it));let st=it.get(L);st===void 0&&(st=s.getUniformBlockIndex(Z,L.name),s.uniformBlockBinding(Z,st,st),it.set(L,st))}function ot(L,Z,it){let dt=l.get(Z).get(L);h[dt]!==it&&(s.bindBufferBase(s.UNIFORM_BUFFER,dt,it),h[dt]=it)}function bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),c={},u={},tt=null,rt={},f={},h={},m=new WeakMap,g=[],v=null,p=!1,d=null,y=null,M=null,b=null,E=null,w=null,_=null,S=new Kt(0,0,0),C=0,R=!1,I=null,U=null,D=null,O=null,B=null,q.set(0,0,s.canvas.width,s.canvas.height),ft.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Gt,bindFramebuffer:Pe,getBoundFramebuffer:Lt,drawBuffers:ae,useProgram:we,setBlending:De,setMaterial:Wi,setFlipSided:Te,setCullFace:rn,setLineWidth:ii,setPolygonOffset:Ai,setScissorTest:qi,activeTexture:$i,bindTexture:k,unbindTexture:Xi,compressedTexImage2D:Ee,compressedTexImage3D:Ae,texImage2D:z,texImage3D:et,pixelStorei:at,getParameter:j,updateUBOMapping:J,uniformBlockBinding:ot,texStorage2D:P,texStorage3D:T,texSubImage2D:ht,texSubImage3D:We,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Wt,scissor:lt,viewport:K,reset:bt}}function yy(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Nt,c=new WeakMap,u=new Set,f,m=new WeakMap,g=new Set,v=new FinalizationRegistry(P=>g.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,T){return p?new OffscreenCanvas(P,T):la("canvas")}function y(P,T,z){let et=1,j=Wt(P);if((j.width>z||j.height>z)&&(et=z/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let at=Math.floor(et*j.width),lt=Math.floor(et*j.height);f===void 0&&(f=d(at,lt));let K=T?d(at,lt):f;return K.width=at,K.height=lt,K.getContext("2d").drawImage(P,0,0,at,lt),Bt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+at+"x"+lt+")."),K}else return"data"in P&&Bt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),P;return P}function M(P){return P.type===Qi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function b(P){s.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(P,T,z,et,j,at=!1){if(P!==null){if(s[P]!==void 0)return s[P];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let lt;et&&(lt=t.get("EXT_texture_norm16"),lt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=T;if(T===s.RED&&(z===s.FLOAT&&(K=s.R32F),z===s.HALF_FLOAT&&(K=s.R16F),z===s.UNSIGNED_BYTE&&(K=s.R8),z===s.UNSIGNED_SHORT&&lt&&(K=lt.R16_EXT),z===s.SHORT&&lt&&(K=lt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.R8UI),z===s.UNSIGNED_SHORT&&(K=s.R16UI),z===s.UNSIGNED_INT&&(K=s.R32UI),z===s.BYTE&&(K=s.R8I),z===s.SHORT&&(K=s.R16I),z===s.INT&&(K=s.R32I)),T===s.RG&&(z===s.FLOAT&&(K=s.RG32F),z===s.HALF_FLOAT&&(K=s.RG16F),z===s.UNSIGNED_BYTE&&(K=s.RG8),z===s.UNSIGNED_SHORT&&lt&&(K=lt.RG16_EXT),z===s.SHORT&&lt&&(K=lt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.RG8UI),z===s.UNSIGNED_SHORT&&(K=s.RG16UI),z===s.UNSIGNED_INT&&(K=s.RG32UI),z===s.BYTE&&(K=s.RG8I),z===s.SHORT&&(K=s.RG16I),z===s.INT&&(K=s.RG32I)),T===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.RGB8UI),z===s.UNSIGNED_SHORT&&(K=s.RGB16UI),z===s.UNSIGNED_INT&&(K=s.RGB32UI),z===s.BYTE&&(K=s.RGB8I),z===s.SHORT&&(K=s.RGB16I),z===s.INT&&(K=s.RGB32I)),T===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),z===s.UNSIGNED_INT&&(K=s.RGBA32UI),z===s.BYTE&&(K=s.RGBA8I),z===s.SHORT&&(K=s.RGBA16I),z===s.INT&&(K=s.RGBA32I)),T===s.RGB&&(z===s.UNSIGNED_SHORT&&lt&&(K=lt.RGB16_EXT),z===s.SHORT&&lt&&(K=lt.RGB16_SNORM_EXT),z===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),T===s.RGBA){let J=at?oa:te.getTransfer(j);z===s.FLOAT&&(K=s.RGBA32F),z===s.HALF_FLOAT&&(K=s.RGBA16F),z===s.UNSIGNED_BYTE&&(K=J===pe?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT&&lt&&(K=lt.RGBA16_EXT),z===s.SHORT&&lt&&(K=lt.RGBA16_SNORM_EXT),z===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(P,T){let z;return P?T===null||T===Ni||T===Ws?z=s.DEPTH24_STENCIL8:T===Qi?z=s.DEPTH32F_STENCIL8:T===Lr&&(z=s.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ni||T===Ws?z=s.DEPTH_COMPONENT24:T===Qi?z=s.DEPTH_COMPONENT32F:T===Lr&&(z=s.DEPTH_COMPONENT16),z}function S(P,T){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ie&&P.minFilter!==ke?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){let T=new WeakRef(P);i.get(P).__ref=T,g.add(T),v.register(P,T,T)}function R(P){let T=i.get(P).__ref;T!==void 0&&(g.delete(T),v.unregister(T))}function I(P){D(P.target)}function U(P){O(P.target)}function D(P){P.removeEventListener("dispose",I),R(P),X(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&u.delete(P)}function O(P){P.removeEventListener("dispose",U),R(P),Q(P)}function B(){for(let P of g){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):D(T))}g.clear(),u.clear()}function X(P){let T=i.get(P);if(T.__webglInit===void 0)return;let z=P.source,et=m.get(z);if(et){let j=et[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&H(P),Object.keys(et).length===0&&m.delete(z)}i.remove(P)}function H(P){let T=i.get(P);s.deleteTexture(T.__webglTexture);let z=P.source,et=m.get(z);delete et[T.__cacheKey],a.memory.textures--}function Q(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let z=P.depthTexture;if(z&&z.renderTarget===P&&D(z),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let at=0;at<T.__webglFramebuffer[j].length;at++)s.deleteFramebuffer(T.__webglFramebuffer[j][at]);else s.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)s.deleteFramebuffer(T.__webglFramebuffer[j]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let et=P.textures;for(let j=0,at=et.length;j<at;j++){let lt=i.get(et[j]);lt.__webglTexture&&(s.deleteTexture(lt.__webglTexture),a.memory.textures--),i.remove(et[j])}i.remove(P)}let Y=0;function tt(){Y=0}function rt(){return Y}function yt(P){Y=P}function Ct(){let P=Y;return P>=n.maxTextures&&Bt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),Y+=1,P}function q(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ft(P,T){let z=i.get(P);if(P.isVideoTexture&&We(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&z.__version!==P.version){let et=P.image;if(et===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{De(z,P,T);return}}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+T)}function Mt(P,T){let z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){De(z,P,T);return}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+T)}function At(P,T){let z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){De(z,P,T);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+T)}function pt(P,T){let z=i.get(P);if(P.version>0&&z.__version!==P.version){Wi(z,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+T)}let Gt={[Mr]:s.REPEAT,[An]:s.CLAMP_TO_EDGE,[rh]:s.MIRRORED_REPEAT},Pe={[Ie]:s.NEAREST,[Rh]:s.NEAREST_MIPMAP_NEAREST,[qc]:s.NEAREST_MIPMAP_LINEAR,[ke]:s.LINEAR,[Pf]:s.LINEAR_MIPMAP_NEAREST,[jn]:s.LINEAR_MIPMAP_LINEAR},Lt={[Nf]:s.NEVER,[tu]:s.ALWAYS,[Ff]:s.LESS,[Fa]:s.LEQUAL,[kf]:s.EQUAL,[jc]:s.GEQUAL,[Uf]:s.GREATER,[Of]:s.NOTEQUAL};function ae(P,T){let z=T.magFilter,et=T.minFilter;if(T.type===Qi&&T.format!==Pn&&T.format!==Fn&&t.has("OES_texture_float_linear")===!1&&((z!==Ie||et!==Ie&&et!==Rh)&&Rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Ie,et=et!==Ie&&et!==ke&&T.mipmaps.length>0?Rh:Ie),s.texParameteri(P,s.TEXTURE_WRAP_S,Gt[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Gt[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Gt[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Pe[z]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Pe[et]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Lt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ie||T.minFilter!==qc&&T.minFilter!==jn||T.type===Qi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function we(P,T){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),C(T));let et=T.source,j=m.get(et);j===void 0&&(j={},m.set(et,j));let at=q(T);if(at!==P.__cacheKey){j[at]===void 0&&(j[at]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[at].usedTimes++;let lt=j[P.__cacheKey];lt!==void 0&&(j[P.__cacheKey].usedTimes--,lt.usedTimes===0&&H(T)),P.__cacheKey=at,P.__webglTexture=j[at].texture}return z}function Qt(P,T,z){return Math.floor(Math.floor(P/z)/T)}function ei(P,T,z,et){let at=P.updateRanges;if(at.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,z,et,T.data);else{at.sort((bt,L)=>bt.start-L.start);let lt=0;for(let bt=1;bt<at.length;bt++){let L=at[lt],Z=at[bt],it=L.start+L.count,st=Qt(Z.start,T.width,4),dt=Qt(L.start,T.width,4);Z.start<=it+1&&st===dt&&Qt(Z.start+Z.count-1,T.width,4)===st?L.count=Math.max(L.count,Z.start+Z.count-L.start):(++lt,at[lt]=Z)}at.length=lt+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),J=e.getParameter(s.UNPACK_SKIP_PIXELS),ot=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let bt=0,L=at.length;bt<L;bt++){let Z=at[bt],it=Math.floor(Z.start/4),st=Math.ceil(Z.count/4),dt=it%T.width,mt=Math.floor(it/T.width),kt=st,nt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(s.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(s.TEXTURE_2D,0,dt,mt,kt,nt,z,et,T.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,ot)}}function De(P,T,z){let et=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(et=s.TEXTURE_3D);let j=we(P,T),at=T.source;e.bindTexture(et,P.__webglTexture,s.TEXTURE0+z);let lt=i.get(at);if(at.version!==lt.__version||j===!0){if(e.activeTexture(s.TEXTURE0+z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let nt=te.getPrimaries(te.workingColorSpace),qt=T.colorSpace===gn?null:te.getPrimaries(T.colorSpace),Rt=T.colorSpace===gn||nt===qt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let J=y(T.image,!1,n.maxTextureSize);J=Ft(T,J);let ot=r.convert(T.format,T.colorSpace),bt=r.convert(T.type),L=w(T.internalFormat,ot,bt,T.normalized,T.colorSpace,T.isVideoTexture);ae(et,T);let Z,it=T.mipmaps,st=T.isVideoTexture!==!0,dt=lt.__version===void 0||j===!0,mt=at.dataReady,kt=S(T,J);if(T.isDepthTexture)L=_(T.format===Fn,T.type),dt&&(st?e.texStorage2D(s.TEXTURE_2D,1,L,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,L,J.width,J.height,0,ot,bt,null));else if(T.isDataTexture)if(it.length>0){st&&dt&&e.texStorage2D(s.TEXTURE_2D,kt,L,it[0].width,it[0].height);for(let nt=0,qt=it.length;nt<qt;nt++)Z=it[nt],st?mt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,Z.width,Z.height,ot,bt,Z.data):e.texImage2D(s.TEXTURE_2D,nt,L,Z.width,Z.height,0,ot,bt,Z.data);T.generateMipmaps=!1}else st?(dt&&e.texStorage2D(s.TEXTURE_2D,kt,L,J.width,J.height),mt&&ei(T,J,ot,bt)):e.texImage2D(s.TEXTURE_2D,0,L,J.width,J.height,0,ot,bt,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){st&&dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,L,it[0].width,it[0].height,J.depth);for(let nt=0,qt=it.length;nt<qt;nt++)if(Z=it[nt],T.format!==Fi)if(ot!==null)if(st){if(mt)if(T.layerUpdates.size>0){let Rt=ou(Z.width,Z.height,T.format,T.type);for(let gt of T.layerUpdates){let $t=Z.data.subarray(gt*Rt/Z.data.BYTES_PER_ELEMENT,(gt+1)*Rt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,gt,Z.width,Z.height,1,ot,$t)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,J.depth,ot,Z.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,nt,L,Z.width,Z.height,J.depth,0,Z.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?mt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,J.depth,ot,bt,Z.data):e.texImage3D(s.TEXTURE_2D_ARRAY,nt,L,Z.width,Z.height,J.depth,0,ot,bt,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{st&&dt&&e.texStorage2D(s.TEXTURE_2D,kt,L,it[0].width,it[0].height);for(let nt=0,qt=it.length;nt<qt;nt++)Z=it[nt],T.format!==Fi?ot!==null?st?mt&&e.compressedTexSubImage2D(s.TEXTURE_2D,nt,0,0,Z.width,Z.height,ot,Z.data):e.compressedTexImage2D(s.TEXTURE_2D,nt,L,Z.width,Z.height,0,Z.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?mt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,Z.width,Z.height,ot,bt,Z.data):e.texImage2D(s.TEXTURE_2D,nt,L,Z.width,Z.height,0,ot,bt,Z.data)}else if(T.isDataArrayTexture)if(st){if(dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,L,J.width,J.height,J.depth),mt)if(T.layerUpdates.size>0){let nt=ou(J.width,J.height,T.format,T.type);for(let qt of T.layerUpdates){let Rt=J.data.subarray(qt*nt/J.data.BYTES_PER_ELEMENT,(qt+1)*nt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,qt,J.width,J.height,1,ot,bt,Rt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ot,bt,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,L,J.width,J.height,J.depth,0,ot,bt,J.data);else if(T.isData3DTexture)st?(dt&&e.texStorage3D(s.TEXTURE_3D,kt,L,J.width,J.height,J.depth),mt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ot,bt,J.data)):e.texImage3D(s.TEXTURE_3D,0,L,J.width,J.height,J.depth,0,ot,bt,J.data);else if(T.isFramebufferTexture){if(dt)if(st)e.texStorage2D(s.TEXTURE_2D,kt,L,J.width,J.height);else{let nt=J.width,qt=J.height;for(let Rt=0;Rt<kt;Rt++)e.texImage2D(s.TEXTURE_2D,Rt,L,nt,qt,0,ot,bt,null),nt>>=1,qt>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let nt=s.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==nt){nt.appendChild(J),u.add(T),nt.onpaint=$t=>{let Be=$t.changedElements;for(let an of u)Be.includes(an.image)&&(an.needsUpdate=!0)},nt.requestPaint();return}let qt;try{qt=nt.getElementImageDefaultSize(J)}catch($t){if($t.name!=="InvalidStateError")throw $t;nt.requestPaint();return}let Rt=Math.ceil(qt.width),gt=Math.ceil(qt.height);if(Rt===0||gt===0)return;(dt||P.__width!==Rt||P.__height!==gt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Rt,gt,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=Rt,P.__height=gt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,J,{width:Rt,height:gt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(it.length>0){if(st&&dt){let nt=Wt(it[0]);e.texStorage2D(s.TEXTURE_2D,kt,L,nt.width,nt.height)}for(let nt=0,qt=it.length;nt<qt;nt++)Z=it[nt],st?mt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,ot,bt,Z):e.texImage2D(s.TEXTURE_2D,nt,L,ot,bt,Z);T.generateMipmaps=!1}else if(st){if(dt){let nt=Wt(J);e.texStorage2D(s.TEXTURE_2D,kt,L,nt.width,nt.height)}mt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot,bt,J)}else e.texImage2D(s.TEXTURE_2D,0,L,ot,bt,J);M(T)&&T.mipmapsAutoUpdate===!0&&b(et),lt.__version=at.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Wi(P,T,z){if(T.image.length!==6)return;let et=we(P,T),j=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+z);let at=i.get(j);if(j.version!==at.__version||et===!0){e.activeTexture(s.TEXTURE0+z);let lt=te.getPrimaries(te.workingColorSpace),K=T.colorSpace===gn?null:te.getPrimaries(T.colorSpace),J=T.colorSpace===gn||lt===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ot=T.isCompressedTexture||T.image[0].isCompressedTexture,bt=T.image[0]&&T.image[0].isDataTexture,L=[];for(let gt=0;gt<6;gt++)!ot&&!bt?L[gt]=y(T.image[gt],!0,n.maxCubemapSize):L[gt]=bt?T.image[gt].image:T.image[gt],L[gt]=Ft(T,L[gt]);let Z=L[0],it=r.convert(T.format,T.colorSpace),st=r.convert(T.type),dt=w(T.internalFormat,it,st,T.normalized,T.colorSpace),mt=T.isVideoTexture!==!0,kt=at.__version===void 0||et===!0,nt=j.dataReady,qt=S(T,Z);ae(s.TEXTURE_CUBE_MAP,T);let Rt;if(T.isDepthTexture){if(dt=_(T.format===Fn,T.type),kt)if(mt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,dt,Z.width,Z.height);else for(let gt=0;gt<6;gt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,Z.width,Z.height,0,it,st,null)}else if(ot){mt&&kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,qt,dt,Z.width,Z.height);for(let gt=0;gt<6;gt++){Rt=L[gt].mipmaps;for(let $t=0;$t<Rt.length;$t++){let Be=Rt[$t];T.format!==Fi?it!==null?mt?nt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,$t,0,0,Be.width,Be.height,it,Be.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,$t,dt,Be.width,Be.height,0,Be.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,$t,0,0,Be.width,Be.height,it,st,Be.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,$t,dt,Be.width,Be.height,0,it,st,Be.data)}}}else{if(Rt=T.mipmaps,mt&&kt){Rt.length>0&&qt++;let gt=Wt(L[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,qt,dt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(bt){mt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,L[gt].width,L[gt].height,it,st,L[gt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,L[gt].width,L[gt].height,0,it,st,L[gt].data);for(let $t=0;$t<Rt.length;$t++){let an=Rt[$t].image[gt].image;mt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,$t+1,0,0,an.width,an.height,it,st,an.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,$t+1,dt,an.width,an.height,0,it,st,an.data)}}else{mt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,it,st,L[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,it,st,L[gt]);for(let $t=0;$t<Rt.length;$t++){let Be=Rt[$t];mt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,$t+1,0,0,it,st,Be.image[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,$t+1,dt,it,st,Be.image[gt])}}}M(T)&&T.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),at.__version=j.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Te(P,T,z,et,j,at){let lt=r.convert(z.format,z.colorSpace),K=r.convert(z.type),J=w(z.internalFormat,lt,K,z.normalized,z.colorSpace),ot=i.get(T),bt=i.get(z);if(bt.__renderTarget=T,!ot.__hasExternalTextures){let L=Math.max(1,T.width>>at),Z=Math.max(1,T.height>>at);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,at,J,L,Z,T.depth,0,lt,K,null):e.texImage2D(j,at,J,L,Z,0,lt,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),ht(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,j,bt.__webglTexture,0,Ae(T)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,j,bt.__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function rn(P,T,z){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let et=T.depthTexture,j=et&&et.isDepthTexture?et.type:null,at=_(T.stencilBuffer,j),lt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ht(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae(T),at,T.width,T.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae(T),at,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,at,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,P)}else{let et=T.textures;for(let j=0;j<et.length;j++){let at=et[j],lt=r.convert(at.format,at.colorSpace),K=r.convert(at.type),J=w(at.internalFormat,lt,K,at.normalized,at.colorSpace);ht(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae(T),J,T.width,T.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae(T),J,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,J,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ii(P,T,z){let et=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(T.depthTexture);j.__renderTarget=T;let at=et?T.depthTexture.image[0]:T.depthTexture.image;(!j.__webglTexture||at.width!==T.width||at.height!==T.height)&&(at.width=T.width,at.height=T.height,T.depthTexture.needsUpdate=!0),et?pt(T.depthTexture,0):ft(T.depthTexture,0);let lt=j.__webglTexture,K=Ae(T),J=et?s.TEXTURE_CUBE_MAP_POSITIVE_X+z:s.TEXTURE_2D,ot=T.depthTexture.format===Fn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Pn)ht(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,J,lt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,ot,J,lt,0);else if(T.depthTexture.format===Fn)ht(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,J,lt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,ot,J,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ai(P){let T=i.get(P),z=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let et=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),et){let j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=et}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(z)for(let et=0;et<6;et++)ii(T.__webglFramebuffer[et],P,et);else P.texture.mipmaps.length>0?ii(T.__webglFramebuffer[0],P,0):ii(T.__webglFramebuffer,P,0);else if(z){T.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[et]),T.__webglDepthbuffer[et]===void 0)T.__webglDepthbuffer[et]=s.createRenderbuffer(),rn(T.__webglDepthbuffer[et],P,!1);else{let j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,at)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),rn(T.__webglDepthbuffer,P,!1);else{let j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,at)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function qi(P,T,z){let et=i.get(P);T!==void 0&&Te(et.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Ai(P)}function $i(P){let T=P.texture,z=i.get(P),et=i.get(T);P.addEventListener("dispose",U),C(P);let j=P.textures,at=P.isWebGLCubeRenderTarget===!0,lt=j.length>1;if(lt||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=T.version,a.memory.textures++),at){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let J=0;J<T.mipmaps.length;J++)z.__webglFramebuffer[K][J]=s.createFramebuffer()}else z.__webglFramebuffer[K]=s.createFramebuffer()}else{if(T.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)z.__webglFramebuffer[K]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(lt)for(let K=0,J=j.length;K<J;K++){let ot=i.get(j[K]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&ht(P)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let J=j[K];z.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[K]);let ot=r.convert(J.format,J.colorSpace),bt=r.convert(J.type),L=w(J.internalFormat,ot,bt,J.normalized,J.colorSpace,P.isXRRenderTarget===!0),Z=Ae(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,L,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,z.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),rn(z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(at){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),ae(s.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)Te(z.__webglFramebuffer[K][J],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else Te(z.__webglFramebuffer[K],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);M(T)?b(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let K=0,J=j.length;K<J;K++){let ot=j[K],bt=i.get(ot),L=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(L=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(L,bt.__webglTexture),ae(L,ot),Te(z.__webglFramebuffer,P,ot,s.COLOR_ATTACHMENT0+K,L,0),M(ot)&&b(L)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,et.__webglTexture),ae(K,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)Te(z.__webglFramebuffer[J],P,T,s.COLOR_ATTACHMENT0,K,J);else Te(z.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,K,0);M(T)?b(K):T.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Ai(P)}function k(P){let T=P.textures;for(let z=0,et=T.length;z<et;z++){let j=T[z];if(M(j)&&j.mipmapsAutoUpdate===!0){let at=E(P),lt=i.get(j).__webglTexture;e.bindTexture(at,lt),b(at),e.unbindTexture()}}}let Xi=[];function Ee(P){if(P.samples>0){if(ht(P)===!1){let T=P.textures,z=P.width,et=P.height,j=s.COLOR_BUFFER_BIT,at=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=i.get(P),K=T.length>1;if(K)for(let ot=0;ot<T.length;ot++)e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let ot=0;ot<T.length;ot++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,lt.__webglColorRenderbuffer[ot]);let bt=i.get(T[ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,bt,0)}s.blitFramebuffer(0,0,z,et,0,0,z,et,j,s.NEAREST),h===!0&&(Xi.length=0,Xi.push(s.COLOR_ATTACHMENT0+ot),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Xi.push(at),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Xi))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let ot=0;ot<T.length;ot++){e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,lt.__webglColorRenderbuffer[ot]);let bt=i.get(T[ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,bt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&h){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Ae(P){return Math.min(n.maxSamples,P.samples)}function ht(P){let T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function We(P){let T=a.render.frame;c.get(P)!==T&&(c.set(P,T),P.update())}function Ft(P,T){let z=P.colorSpace,et=P.format,j=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==zs&&z!==gn&&(te.getTransfer(z)===pe?(et!==Fi||j!==Di)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",z)),T}function Wt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Ct,this.resetTextureUnits=tt,this.getTextureUnits=rt,this.setTextureUnits=yt,this.setTexture2D=ft,this.setTexture2DArray=Mt,this.setTexture3D=At,this.setTextureCube=pt,this.rebindTextures=qi,this.setupRenderTarget=$i,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Ai,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=ht,this.dispose=B}function _y(s,t){function e(i,n=gn){let r,a=te.getTransfer(n);if(i===Di)return s.UNSIGNED_BYTE;if(i===Ph)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Ih)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Yc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Zc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===$c)return s.BYTE;if(i===Xc)return s.SHORT;if(i===Lr)return s.UNSIGNED_SHORT;if(i===Ch)return s.INT;if(i===Ni)return s.UNSIGNED_INT;if(i===Qi)return s.FLOAT;if(i===Je)return s.HALF_FLOAT;if(i===Kc)return s.ALPHA;if(i===Jc)return s.RGB;if(i===Fi)return s.RGBA;if(i===Pn)return s.DEPTH_COMPONENT;if(i===Fn)return s.DEPTH_STENCIL;if(i===Dr)return s.RED;if(i===Lh)return s.RED_INTEGER;if(i===ws)return s.RG;if(i===Dh)return s.RG_INTEGER;if(i===Nh)return s.RGBA_INTEGER;if(i===Ca||i===Pa||i===Ia||i===La)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fh||i===kh||i===Uh||i===Oh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bh||i===zh||i===Vh||i===Hh||i===Gh||i===Da||i===Wh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bh||i===zh)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vh)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hh)return r.COMPRESSED_R11_EAC;if(i===Gh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Da)return r.COMPRESSED_RG11_EAC;if(i===Wh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===qh||i===$h||i===Xh||i===Yh||i===Zh||i===Kh||i===Jh||i===Qh||i===jh||i===tl||i===el||i===il||i===nl||i===sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===qh)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$h)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xh)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yh)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zh)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kh)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jh)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qh)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jh)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===el)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===il)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rl||i===al||i===ol)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===rl)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hl||i===ll||i===Na||i===cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ws?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var My=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,by=`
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

}`,bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new _a(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new fe({vertexShader:My,fragmentShader:by,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends In{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",h=1,l=null,c=null,u=null,f=null,m=null,g=null,v=typeof XRWebGLBinding<"u",p=new bu,d={},y=e.getContextAttributes(),M=null,b=null,E=[],w=[],_=new Nt,S=null,C=null,R=new ni;R.viewport=new Jt;let I=new ni;I.viewport=new Jt;let U=[R,I],D=new Eh,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ft=E[q];return ft===void 0&&(ft=new wr,E[q]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(q){let ft=E[q];return ft===void 0&&(ft=new wr,E[q]=ft),ft.getGripSpace()},this.getHand=function(q){let ft=E[q];return ft===void 0&&(ft=new wr,E[q]=ft),ft.getHandSpace()};function X(q){let ft=w.indexOf(q.inputSource);if(ft===-1)return;let Mt=E[ft];Mt!==void 0&&(Mt.update(q.inputSource,q.frame,l||a),Mt.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){n.removeEventListener("select",X),n.removeEventListener("selectstart",X),n.removeEventListener("selectend",X),n.removeEventListener("squeeze",X),n.removeEventListener("squeezestart",X),n.removeEventListener("squeezeend",X),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",Q);for(let q=0;q<E.length;q++){let ft=w[q];ft!==null&&(w[q]=null,E[q].disconnect(ft))}O=null,B=null,p.reset();for(let q in d)delete d[q];if(t.setRenderTarget(M),m=null,f=null,u=null,n=null,b=null,Ct.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",X),n.addEventListener("selectstart",X),n.addEventListener("selectend",X),n.addEventListener("squeeze",X),n.addEventListener("squeezestart",X),n.addEventListener("squeezeend",X),n.addEventListener("end",H),n.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,At=null,pt=null;y.depth&&(pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=y.stencil?Fn:Pn,At=y.stencil?Ws:Ni);let Gt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Gt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Ce(f.textureWidth,f.textureHeight,{format:Fi,type:Di,depthTexture:new pn(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(n,e,Mt),n.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Ce(m.framebufferWidth,m.framebufferHeight,{format:Fi,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(h),l=null,a=await n.requestReferenceSpace(o),Ct.setContext(n),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(q){for(let ft=0;ft<q.removed.length;ft++){let Mt=q.removed[ft],At=w.indexOf(Mt);At>=0&&(w[At]=null,E[At].disconnect(Mt))}for(let ft=0;ft<q.added.length;ft++){let Mt=q.added[ft],At=w.indexOf(Mt);if(At===-1){for(let Gt=0;Gt<E.length;Gt++)if(Gt>=w.length){w.push(Mt),At=Gt;break}else if(w[Gt]===null){w[Gt]=Mt,At=Gt;break}if(At===-1)break}let pt=E[At];pt&&pt.connect(Mt)}}function Y(q,ft){ft===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ft.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let ft=q.near,Mt=q.far;p.texture!==null&&(p.depthNear>0&&(ft=p.depthNear),p.depthFar>0&&(Mt=p.depthFar)),D.near=I.near=R.near=ft,D.far=I.far=R.far=Mt,(O!==D.near||B!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,B=D.far),D.layers.mask=q.layers.mask|6,R.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let At=q.parent,pt=D.cameras;Y(D,At);for(let Gt=0;Gt<pt.length;Gt++)Y(pt[Gt],At);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),tt(q,D,At)};function tt(q,ft,Mt){Mt===null?q.matrix.copy(ft.matrixWorld):(q.matrix.copy(Mt.matrixWorld),q.matrix.invert(),q.matrix.multiply(ft.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ft.projectionMatrix),q.projectionMatrixInverse.copy(ft.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=oh*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&m===null))return h},this.setFoveation=function(q){h=q,f!==null&&(f.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(q){return d[q]};let rt=null;function yt(q,ft){if(c=ft.getViewerPose(l||a),g=ft,c!==null){let Mt=c.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let At=!1;Mt.length!==D.cameras.length&&(D.cameras.length=0,At=!0);for(let Lt=0;Lt<Mt.length;Lt++){let ae=Mt[Lt],we=null;if(m!==null)we=m.getViewport(ae);else{let ei=u.getViewSubImage(f,ae);we=ei.viewport,Lt===0&&(t.setRenderTargetTextures(b,ei.colorTexture,ei.depthStencilTexture),t.setRenderTarget(b))}let Qt=U[Lt];Qt===void 0&&(Qt=new ni,Qt.layers.enable(Lt),Qt.viewport=new Jt,U[Lt]=Qt),Qt.matrix.fromArray(ae.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(ae.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(we.x,we.y,we.width,we.height),Lt===0&&(D.matrix.copy(Qt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),At===!0&&D.cameras.push(Qt)}let pt=n.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Lt=u.getDepthInformation(Mt[0]);Lt&&Lt.isValid&&Lt.texture&&p.init(Lt,n.renderState)}if(pt&&pt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Lt=0;Lt<Mt.length;Lt++){let ae=Mt[Lt].camera;if(ae){let we=d[ae];we||(we=new _a,d[ae]=we);let Qt=u.getCameraImage(ae);we.sourceTexture=Qt}}}}for(let Mt=0;Mt<E.length;Mt++){let At=w[Mt],pt=E[Mt];At!==null&&pt!==void 0&&pt.update(At,ft,l||a)}rt&&rt(q,ft),ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ft}),g=null}let Ct=new mp;Ct.setAnimationLoop(yt),this.setAnimationLoop=function(q){rt=q},this.dispose=function(){}}},Sy=new xe,Tp=new zt;Tp.set(-1,0,0,0,1,0,0,0,1);function wy(s,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,su(s)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function n(p,d,y,M,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),c(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,b)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),v(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?h(p,d,y,M):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===si&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===si&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let y=t.get(d),M=y.envMap,b=y.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(Sy.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Tp),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function h(p,d,y,M){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*y,p.scale.value=M*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,y){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===si&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){let y=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Ty(s,t,e,i){let n={},r={};function a(y,M){let b=M.program;i.uniformBlockBinding(y,b,n[y.id])}function o(y,M){let b=n[y.id];b===void 0&&(g(y),b=h(y),n[y.id]=b,y.addEventListener("dispose",p));let E=M.program;i.updateUBOMapping(y,E);let w=t.render.frame;r[y.id]!==w&&(l(y),r[y.id]=w)}function h(y){let M=s.createBuffer(),b=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,b,E),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function l(y){let M=n[y.id],b=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let w=0,_=b.length;w<_;w++){let S=b[w];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)c(S[C],w,C,E);else c(S,w,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function c(y,M,b,E){if(f(y,M,b,E)===!0){let w=y.__offset,_=y.value;if(Array.isArray(_)){let S=0;for(let C=0;C<_.length;C++){let R=_[C],I=v(R,!0);u(R,y.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,y.__data)}}function u(y,M,b){typeof y=="number"||typeof y=="boolean"?M[b]=y:y.isMatrix3?(M[b]=y.elements[0],M[b+1]=y.elements[1],M[b+2]=y.elements[2],M[b+3]=0,M[b+4]=y.elements[3],M[b+5]=y.elements[4],M[b+6]=y.elements[5],M[b+7]=0,M[b+8]=y.elements[6],M[b+9]=y.elements[7],M[b+10]=y.elements[8],M[b+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-b),b):y.toArray(M,b)}function f(y,M,b,E){let w=y.value,_=M+"_"+b;if(Array.isArray(w)){E[_]===void 0&&(E[_]=[]);let S=E[_],C=!1;for(let R=0;R<w.length;R++)m(w[R],S,R)===!0&&(C=!0);return C}return m(w,E,_)}function m(y,M,b){if(M[b]===void 0)return typeof y=="number"||typeof y=="boolean"?M[b]=y:ArrayBuffer.isView(y)?M[b]=y.slice():M[b]=y.clone(),!0;{let E=M[b];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return M[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function g(y){let M=y.uniforms,b=0,E=16;for(let _=0,S=M.length;_<S;_++){let C=Array.isArray(M[_])?M[_]:[M[_]];for(let R=0,I=C.length;R<I;R++){let U=C[R],D=Array.isArray(U.value)?U.value:[U.value],O=Array.isArray(M[_])||Array.isArray(U.value),B=b;for(let H=0,Q=D.length;H<Q;H++){let Y=D[H],tt=v(Y,O),rt=b%E,yt=rt%tt.boundary,Ct=rt+yt;b+=yt,Ct!==0&&E-Ct<tt.storage&&(b+=E-Ct),H===0&&(B=b),b+=tt.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((b-B)/Float32Array.BYTES_PER_ELEMENT),U.__offset=B}}let w=b%E;return w>0&&(b+=E-w),y.__size=b,y.__cache={},this}function v(y,M){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(y){let M=y.target;M.removeEventListener("dispose",p),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function d(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:a,update:o,dispose:d}}var Ey=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),kn=null;function Ay(){return kn===null&&(kn=new Er(Ey,16,16,ws,Je),kn.name="DFG_LUT",kn.minFilter=ke,kn.magFilter=ke,kn.wrapS=An,kn.wrapT=An,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}var xl=class{constructor(t={}){let{canvas:e=zf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:m=Di}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let v=m,p=new Set([Nh,Dh,Lh]),d=new Set([Di,Ni,Lr,Ws,Ph,Ih]),y=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,_=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,U=null,D=null,O=null,B=null;this._outputColorSpace=Pi;let X=0,H=0,Q=null,Y=-1,tt=null,rt=new Jt,yt=new Jt,Ct=null,q=new Kt(0),ft=0,Mt=e.width,At=e.height,pt=1,Gt=null,Pe=null,Lt=new Jt(0,0,Mt,At),ae=new Jt(0,0,Mt,At),we=!1,Qt=new Vs,ei=new ch,De=!1,Wi=!1,Te=new xe,rn=new F,ii=new Jt,Ai={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qi=!1;function $i(){return Q===null?pt:1}let k=i;function Xi(A,N){return e.getContext(A,N)}let Ee,Ae,ht,We,Ft,Wt,P,T,z,et,j,at,lt,K,J,ot,bt,L,Z,it,st,dt,mt;try{let A={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),k===null){let N="webgl2";if(k=Xi(N,A),k===null)throw Xi(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(A){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ut("WebGLRenderer: "+A.message),A}function kt(){Ee=new Ox(k),Ee.init(),st=new _y(k,Ee),Ae=new Ax(k,Ee,t,st),ht=new vy(k,Ee),Ae.reversedDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),D=k.createFramebuffer(),O=k.createFramebuffer(),B=k.createFramebuffer(),We=new Vx(k),Ft=new sy,Wt=new yy(k,Ee,ht,Ft,Ae,st,We),P=new Ux(R),T=new z0(k),dt=new Tx(k,T),z=new Bx(k,T,We,dt),et=new Gx(k,z,T,dt,We),L=new Hx(k,Ae,Wt),J=new Rx(Ft),j=new ny(R,P,Ee,Ae,dt,J),at=new wy(R,Ft),lt=new ay,K=new dy(Ee),bt=new wx(R,P,ht,et,g,h),ot=new xy(R,et,Ae),mt=new Ty(k,We,Ae,ht),Z=new Ex(k,Ee,We),it=new zx(k,Ee,We),We.programs=j.programs,R.capabilities=Ae,R.extensions=Ee,R.properties=Ft,R.renderLists=lt,R.shadowMap=ot,R.state=ht,R.info=We}v!==Di&&(C=new qx(v,e.width,e.height,o,n,r));let nt=new Su(R,k);this.xr=nt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=Ee.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ee.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(A){A===void 0||A===pt||(pt=A,this.setSize(Mt,At,!1))},this.getSize=function(A){return A.set(Mt,At)},this.setSize=function(A,N,W=!0){if(nt.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=A,At=N,e.width=Math.floor(A*pt),e.height=Math.floor(N*pt),W===!0&&(e.style.width=A+"px",e.style.height=N+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,N)},this.getDrawingBufferSize=function(A){return A.set(Mt*pt,At*pt).floor()},this.setDrawingBufferSize=function(A,N,W){Mt=A,At=N,pt=W,e.width=Math.floor(A*W),e.height=Math.floor(N*W),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,N)},this.setEffects=function(A){if(v===Di){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let N=0;N<A.length;N++)if(A[N].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(rt)},this.getViewport=function(A){return A.copy(Lt)},this.setViewport=function(A,N,W,V){A.isVector4?Lt.set(A.x,A.y,A.z,A.w):Lt.set(A,N,W,V),ht.viewport(rt.copy(Lt).multiplyScalar($i()).round())},this.getScissor=function(A){return A.copy(ae)},this.setScissor=function(A,N,W,V){A.isVector4?ae.set(A.x,A.y,A.z,A.w):ae.set(A,N,W,V),ht.scissor(yt.copy(ae).multiplyScalar($i()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(A){ht.setScissorTest(we=A)},this.setOpaqueSort=function(A){Gt=A},this.setTransparentSort=function(A){Pe=A},this.getClearColor=function(A){return A.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(A=!0,N=!0,W=!0){let V=0;if(A){let G=!1;if(Q!==null){let ct=Q.texture.format;G=p.has(ct)}if(G){let ct=Q.texture.type,St=d.has(ct),ut=bt.getClearColor(),vt=bt.getClearAlpha(),It=ut.r,Ot=ut.g,jt=ut.b;St?(y[0]=It,y[1]=Ot,y[2]=jt,y[3]=vt,k.clearBufferuiv(k.COLOR,0,y)):(M[0]=It,M[1]=Ot,M[2]=jt,M[3]=vt,k.clearBufferiv(k.COLOR,0,M))}else V|=k.COLOR_BUFFER_BIT}N&&(V|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),C!==null&&C.dispose(),bt.dispose(),lt.dispose(),K.dispose(),Wt.dispose(),Ft.dispose(),P.dispose(),et.dispose(),z.dispose(),dt.dispose(),mt.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Ed),nt.removeEventListener("sessionend",Ad),Ls.stop()};function qt(A){A.preventDefault(),iu("WebGLRenderer: Context Lost."),I=!0}function Rt(){iu("WebGLRenderer: Context Restored."),I=!1;let A=We.autoReset,N=ot.enabled,W=ot.autoUpdate,V=ot.needsUpdate,G=ot.type;kt(),We.autoReset=A,ot.enabled=N,ot.autoUpdate=W,ot.needsUpdate=V,ot.type=G}function gt(A){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $t(A){let N=A.target;N.removeEventListener("dispose",$t),Be(N)}function Be(A){an(A),Ft.remove(A)}function an(A){let N=Ft.get(A).programs;N!==void 0&&(N.forEach(function(W){j.releaseProgram(W)}),(A.isShaderMaterial||A.isNodeMaterial)&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,N,W,V,G,ct){N===null&&(N=Ai);let St=G.isMesh&&G.matrixWorld.determinantAffine()<0,ut=Zm(A,N,W,V,G);ht.setMaterial(V,St);let vt=W.index,It=1;if(V.wireframe===!0){if(vt=z.getWireframeAttribute(W),vt===void 0)return;It=2}let Ot=W.drawRange,jt=W.attributes.position,Et=Ot.start*It,Zt=(Ot.start+Ot.count)*It;ct!==null&&(Et=Math.max(Et,ct.start*It),Zt=Math.min(Zt,(ct.start+ct.count)*It)),vt!==null?(Et=Math.max(Et,0),Zt=Math.min(Zt,vt.count)):jt!=null&&(Et=Math.max(Et,0),Zt=Math.min(Zt,jt.count));let Ne=Zt-Et;if(Ne<0||Ne===1/0)return;dt.setup(G,V,ut,W,vt);let ye,ge=Z;if(vt!==null&&(ye=T.get(vt),ge=it,ge.setIndex(ye)),G.isMesh)V.wireframe===!0?(ht.setLineWidth(V.wireframeLinewidth*$i()),ge.setMode(k.LINES)):ge.setMode(k.TRIANGLES);else if(G.isLine){let hi=V.linewidth;hi===void 0&&(hi=1),ht.setLineWidth(hi*$i()),G.isLineSegments?ge.setMode(k.LINES):G.isLineLoop?ge.setMode(k.LINE_LOOP):ge.setMode(k.LINE_STRIP)}else G.isPoints?ge.setMode(k.POINTS):G.isSprite&&ge.setMode(k.TRIANGLES);if(G.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))ge.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let hi=G._multiDrawStarts,wt=G._multiDrawCounts,gi=G._multiDrawCount,de=vt?T.get(vt).bytesPerElement:1,Ds=Ft.get(V).currentProgram.getUniforms();for(let li=0;li<gi;li++)Ds.setValue(k,"_gl_DrawID",li),ge.render(hi[li]/de,wt[li])}else if(G.isInstancedMesh)ge.renderInstances(Et,Ne,G.count);else if(W.isInstancedBufferGeometry){let hi=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,wt=Math.min(W.instanceCount,hi);ge.renderInstances(Et,Ne,wt)}else ge.render(Et,Ne)};function Td(A,N,W,V){U!==null&&A.isNodeMaterial&&U.setObject(V,A),De===!0&&J.setState(A,W,!1),A.transparent===!0&&A.side===_i&&A.forceSinglePass===!1?(A.side=si,A.needsUpdate=!0,ea(A,N,V),A.side=Nn,A.needsUpdate=!0,ea(A,N,V),A.side=_i):ea(A,N,V)}this.compile=function(A,N,W=null){W===null&&(W=A),U!==null&&U.renderStart(A,N,W),w=K.get(W),w.init(N),S.push(w),W.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),A!==W&&A.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),Wi=this.localClippingEnabled,De=J.init(this.clippingPlanes,Wi),De===!0&&J.setGlobalState(this.clippingPlanes,N),U!==null&&ot.render(w.state.shadowsArray,W,N);let V=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ct=G.material;if(ct)if(Array.isArray(ct))for(let St=0;St<ct.length;St++){let ut=ct[St];Td(ut,W,N,G),V.add(ut)}else Td(ct,W,N,G),V.add(ct)}),w=S.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(A,N,W=null){let V=this.compile(A,N,W);return new Promise(G=>{function ct(){if(V.forEach(function(St){let vt=Ft.get(St).currentProgram;(vt===void 0||vt.isReady())&&V.delete(St)}),V.size===0){G(A);return}setTimeout(ct,10)}Ee.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let jl=null;function Xm(A){jl&&jl(A)}function Ed(){Ls.stop()}function Ad(){Ls.start()}let Ls=new mp;Ls.setAnimationLoop(Xm),typeof self<"u"&&Ls.setContext(self),this.setAnimationLoop=function(A){jl=A,nt.setAnimationLoop(A),A===null?Ls.stop():Ls.start()},nt.addEventListener("sessionstart",Ed),nt.addEventListener("sessionend",Ad),this.render=function(A,N){if(N!==void 0&&N.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(A,N);let W=nt.enabled===!0&&nt.isPresenting===!0,V=C!==null&&(Q===null||W)&&C.begin(R,Q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(N),N=nt.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,N,Q),w=K.get(A,S.length),w.init(N),w.state.textureUnits=Wt.getTextureUnits(),S.push(w),Te.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ei.setFromArrayCamera(N):Qt.setFromProjectionMatrix(Te,Zi,N.reversedDepth),Wi=this.localClippingEnabled,De=J.init(this.clippingPlanes,Wi),E=lt.get(A,_.length),E.init(),_.push(E),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let St=R.xr.getDepthSensingMesh();St!==null&&tc(St,N,-1/0,R.sortObjects)}tc(A,N,0,R.sortObjects),E.finish(),U!==null&&U.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(Gt,Pe),qi=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,qi&&bt.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),De===!0&&J.beginShadows();let G=w.state.shadowsArray;if(ot.render(G,A,N),De===!0&&J.endShadows(),(V&&C.hasRenderPass())===!1){let St=E.opaque,ut=E.transmissive;if(w.setupLights(),N.isArrayCamera){let vt=N.cameras;if(ut.length>0)for(let It=0,Ot=vt.length;It<Ot;It++){let jt=vt[It];Cd(St,ut,A,jt)}qi&&bt.render(A);for(let It=0,Ot=vt.length;It<Ot;It++){let jt=vt[It];Rd(E,A,jt,jt.viewport)}}else ut.length>0&&Cd(St,ut,A,N),qi&&bt.render(A),Rd(E,A,N)}Q!==null&&H===0&&(Wt.updateMultisampleRenderTarget(Q),Wt.updateRenderTargetMipmap(Q)),V&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,N),dt.resetDefaultState(),Y=-1,tt=null,S.pop(),S.length>0?(w=S[S.length-1],Wt.setTextureUnits(w.state.textureUnits),De===!0&&J.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,U!==null&&U.renderEnd()};function tc(A,N,W,V){if(A.visible===!1)return;if(A.layers.test(N.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(N);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let St=N.isArrayCamera?ei:Qt;if(!A.frustumCulled||A.intersectsFrustum(St)){V&&ii.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Te);let ut=et.update(A),vt=A.material;vt.visible&&E.push(A,ut,vt,W,ii.z,null,N)}}else if(A.isMesh||A.isLine||A.isPoints){let St=N.isArrayCamera?ei:Qt;if(!A.frustumCulled||A.intersectsFrustum(St)){let ut=et.update(A),vt=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ii.copy(A.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),ii.copy(ut.boundingSphere.center)),ii.applyMatrix4(A.matrixWorld).applyMatrix4(Te)),Array.isArray(vt)){let It=ut.groups;for(let Ot=0,jt=It.length;Ot<jt;Ot++){let Et=It[Ot],Zt=vt[Et.materialIndex];Zt&&Zt.visible&&E.push(A,ut,Zt,W,ii.z,Et,N)}}else vt.visible&&E.push(A,ut,vt,W,ii.z,null,N)}}}let ct=A.children;for(let St=0,ut=ct.length;St<ut;St++)tc(ct[St],N,W,V)}function Rd(A,N,W,V){let{opaque:G,transmissive:ct,transparent:St}=A;w.setupLightsView(W),De===!0&&J.setGlobalState(R.clippingPlanes,W),V&&ht.viewport(rt.copy(V)),G.length>0&&Mo(G,N,W),ct.length>0&&Mo(ct,N,W),St.length>0&&Mo(St,N,W),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Cd(A,N,W,V){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let Et=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new Ce(1,1,{generateMipmaps:!0,type:Et?Je:Di,minFilter:jn,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let ct=w.state.transmissionRenderTarget[V.id],St=V.viewport||rt;ct.setSize(St.z*R.transmissionResolutionScale,St.w*R.transmissionResolutionScale);let ut=R.getRenderTarget(),vt=R.getActiveCubeFace(),It=R.getActiveMipmapLevel();R.setRenderTarget(ct),R.getClearColor(q),ft=R.getClearAlpha(),ft<1&&R.setClearColor(16777215,.5),R.clear(),qi&&bt.render(W);let Ot=R.toneMapping;R.toneMapping=Ji;let jt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),De===!0&&J.setGlobalState(R.clippingPlanes,V),Mo(A,W,V),Wt.updateMultisampleRenderTarget(ct),Wt.updateRenderTargetMipmap(ct),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Zt=0,Ne=N.length;Zt<Ne;Zt++){let ye=N[Zt],{object:ge,geometry:hi,material:wt,group:gi}=ye;if(wt.side===_i&&ge.layers.test(V.layers)){let de=wt.side;wt.side=si,wt.needsUpdate=!0,Pd(ge,W,V,hi,wt,gi),wt.side=de,wt.needsUpdate=!0,Et=!0}}Et===!0&&(Wt.updateMultisampleRenderTarget(ct),Wt.updateRenderTargetMipmap(ct))}R.setRenderTarget(ut,vt,It),R.setClearColor(q,ft),jt!==void 0&&(V.viewport=jt),R.toneMapping=Ot}function Mo(A,N,W){let V=N.isScene===!0?N.overrideMaterial:null;for(let G=0,ct=A.length;G<ct;G++){let St=A[G],{object:ut,geometry:vt,group:It}=St,Ot=St.material;Ot.allowOverride===!0&&V!==null&&(Ot=V),ut.layers.test(W.layers)&&Pd(ut,N,W,vt,Ot,It)}}function Pd(A,N,W,V,G,ct){U!==null&&G.isNodeMaterial&&U.setObject(A,G),A.onBeforeRender(R,N,W,V,G,ct),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(R,N,W,V,A,ct),G.transparent===!0&&G.side===_i&&G.forceSinglePass===!1?(G.side=si,G.needsUpdate=!0,R.renderBufferDirect(W,N,V,G,A,ct),G.side=Nn,G.needsUpdate=!0,R.renderBufferDirect(W,N,V,G,A,ct),G.side=_i):R.renderBufferDirect(W,N,V,G,A,ct),A.onAfterRender(R,N,W,V,G,ct)}function Id(A){let N=0;for(let W of A)W.texture!==null&&N++;return N}function ea(A,N,W){N.isScene!==!0&&(N=Ai);let V=Ft.get(A),G=w.state.lights,ct=w.state.shadowsArray,St=G.state.version,ut=j.getParameters(A,G.state,ct,N,W,w.state.lightProbeGridArray),vt=j.getProgramCacheKey(ut),It=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let Ot=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=P.get(A.envMap||V.environment,Ot),V.envMapRotation=V.environment!==null&&A.envMap===null?N.environmentRotation:A.envMapRotation,It===void 0&&(A.addEventListener("dispose",$t),It=new Map,V.programs=It,V.programVariants=new Map);let jt=It.get(vt);if(jt!==void 0){if(V.currentProgram===jt&&V.lightsStateVersion===St)return Dd(A,ut),jt}else ut.uniforms=j.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,W,ut),A.onBeforeCompile(ut,R),jt=j.acquireProgram(ut,vt),It.set(vt,jt),V.uniforms=ut.uniforms;let Et=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Et.clippingPlanes=J.uniform),Dd(A,ut),V.needsLights=Jm(A),V.lightsStateVersion=St,V.needsLights&&(Et.ambientLightColor.value=G.state.ambient,Et.sunLights.value=G.state.sun,Et.sunLightShadows.value=G.state.sunShadow,Et.directionalLights.value=G.state.directional,Et.directionalLightShadows.value=G.state.directionalShadow,Et.spotLights.value=G.state.spot,Et.spotLightShadows.value=G.state.spotShadow,Et.rectAreaLights.value=G.state.rectArea,Et.ltc_1.value=G.state.rectAreaLTC1,Et.ltc_2.value=G.state.rectAreaLTC2,Et.pointLights.value=G.state.point,Et.pointLightShadows.value=G.state.pointShadow,Et.hemisphereLights.value=G.state.hemi,Et.sunShadowMatrix.value=G.state.sunShadowMatrix,Et.sunShadowCascade.value=G.state.sunShadowCascade,Et.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Et.spotLightMatrix.value=G.state.spotLightMatrix,Et.spotLightMap.value=G.state.spotLightMap,Et.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=Id(w.state.lightProbeGridArray),V.currentProgram=jt,V.uniformsList=null,jt}function Ym(A,N,W,V,G){let ct=Ft.get(A),St=ct.currentProgram.id+","+V+","+G,ut=ct.programVariants.get(St);return ut===void 0?(ut=ea(A,N,W),ct.programVariants.set(St,ut)):(ct.currentProgram=ut,ct.uniformsList=null,ct.outputColorSpace=V,ct.toneMapping=G),ut}function Ld(A){if(A.uniformsList===null){let N=A.currentProgram.getUniforms();A.uniformsList=Nr.seqWithValue(N.seq,A.uniforms)}return A.uniformsList}function Dd(A,N){let W=Ft.get(A);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Zm(A,N,W,V,G){N.isScene!==!0&&(N=Ai),Wt.resetTextureUnits();let ct=N.fog,St=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,ut=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:te.workingColorSpace,vt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,It=P.get(V.envMap||St,vt),Ot=V.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,jt=!!W.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Et=!!W.morphAttributes.position,Zt=!!W.morphAttributes.normal,Ne=!!W.morphAttributes.color,ye=Ji;V.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ye=R.toneMapping);let ge=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,hi=ge!==void 0?ge.length:0,wt=Ft.get(V),gi=w.state.lights;if(De===!0&&(Wi===!0||A!==tt)){let Me=A===tt&&V.id===Y;J.setState(V,A,Me)}let de=!1,Ds=!1;V.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==gi.state.version||G.isBatchedMesh&&wt.batching===!1||!G.isBatchedMesh&&wt.batching===!0||G.isBatchedMesh&&wt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&wt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&wt.instancing===!1||!G.isInstancedMesh&&wt.instancing===!0||G.isSkinnedMesh&&wt.skinning===!1||!G.isSkinnedMesh&&wt.skinning===!0||G.isInstancedMesh&&wt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&wt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&wt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&wt.instancingMorph===!1&&G.morphTexture!==null||wt.envMap!==It||V.fog===!0&&wt.fog!==ct||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==J.numPlanes||wt.numIntersection!==J.numIntersection)||wt.vertexAlphas!==Ot||wt.vertexTangents!==jt||wt.morphTargets!==Et||wt.morphNormals!==Zt||wt.morphColors!==Ne||wt.morphTargetsCount!==hi||wt.numLightProbeGrids!==Id(w.state.lightProbeGridArray)?de=!0:(wt.outputColorSpace!==ut||wt.toneMapping!==ye)&&(Ds=!0):(de=!0,wt.__version=V.version);let li=wt.currentProgram;(de===!0||Ds===!0)&&(li=Ds===!0?Ym(V,N,G,ut,ye):ea(V,N,G),U&&V.isNodeMaterial&&U.onUpdateProgram(V,li,wt));let bo=!1,us=!1,Ns=!1,oe=li.getUniforms(),Ke=wt.uniforms;if(ht.useProgram(li.program)&&(bo=!0,us=!0,Ns=!0),V.id!==Y&&(Y=V.id,us=!0),bo||tt!==A){ht.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),oe.setValue(k,"projectionMatrix",A.projectionMatrix),oe.setValue(k,"viewMatrix",A.matrixWorldInverse);let qe=oe.map.cameraPosition;qe!==void 0&&qe.setValue(k,rn.setFromMatrixPosition(A.matrixWorld)),Ae.logarithmicDepthBuffer&&oe.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&oe.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),tt!==A&&(tt=A,us=!0,Ns=!0)}if(wt.needsLights&&(gi.state.sunShadowMap.length>0&&oe.setValue(k,"sunShadowMap",gi.state.sunShadowMap,Wt),gi.state.directionalShadowMap.length>0&&oe.setValue(k,"directionalShadowMap",gi.state.directionalShadowMap,Wt),gi.state.spotShadowMap.length>0&&oe.setValue(k,"spotShadowMap",gi.state.spotShadowMap,Wt),gi.state.pointShadowMap.length>0&&oe.setValue(k,"pointShadowMap",gi.state.pointShadowMap,Wt)),G.isSkinnedMesh){oe.setOptional(k,G,"bindMatrix"),oe.setOptional(k,G,"bindMatrixInverse");let Me=G.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),oe.setValue(k,"boneTexture",Me.boneTexture,Wt))}G.isBatchedMesh&&(oe.setOptional(k,G,"batchingTexture"),oe.setValue(k,"batchingTexture",G._matricesTexture,Wt),oe.setOptional(k,G,"batchingIdTexture"),oe.setValue(k,"batchingIdTexture",G._indirectTexture,Wt),oe.setOptional(k,G,"batchingColorTexture"),G._colorsTexture!==null&&oe.setValue(k,"batchingColorTexture",G._colorsTexture,Wt));let on=W.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&L.update(G,W,li),(us||wt.receiveShadow!==G.receiveShadow)&&(wt.receiveShadow=G.receiveShadow,oe.setValue(k,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(Ke.envMapIntensity.value=N.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=Ay()),us){if(oe.setValue(k,"toneMappingExposure",R.toneMappingExposure),wt.needsLights&&Km(Ke,Ns),ct&&V.fog===!0&&at.refreshFogUniforms(Ke,ct),at.refreshMaterialUniforms(Ke,V,pt,At,w.state.transmissionRenderTarget[A.id]),wt.needsLights&&wt.numLightProbeGrids>0){let Me=b,qe=0;for(let Sn of w.state.lightProbeGridArray)Sn.texture!==null&&(Me.textures[qe]=Sn.texture,Me.min[qe]=Sn.boundingBox.min,Me.max[qe]=Sn.boundingBox.max,Me.resolution[qe]=Sn.resolution,Me.intensity[qe]=Sn.intensity,qe++);for(let Sn in Me)Me[Sn].length=qe;Ke.probesSH.value=Me.textures,Ke.probesMin.value=Me.min,Ke.probesMax.value=Me.max,Ke.probesResolution.value=Me.resolution,Ke.probesIntensity.value=Me.intensity}Nr.upload(k,Ld(wt),Ke,Wt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Nr.upload(k,Ld(wt),Ke,Wt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&oe.setValue(k,"center",G.center),oe.setValue(k,"modelViewMatrix",G.modelViewMatrix),oe.setValue(k,"normalMatrix",G.normalMatrix),oe.setValue(k,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let Me=V.uniformsGroups;for(let qe=0,Sn=Me.length;qe<Sn;qe++){let Fd=Me[qe];mt.update(Fd,li),mt.bind(Fd,li)}}return li}function Km(A,N){A.ambientLightColor.needsUpdate=N,A.sunLights.needsUpdate=N,A.sunLightShadows.needsUpdate=N,A.directionalLights.needsUpdate=N,A.directionalLightShadows.needsUpdate=N,A.pointLights.needsUpdate=N,A.pointLightShadows.needsUpdate=N,A.spotLights.needsUpdate=N,A.spotLightShadows.needsUpdate=N,A.rectAreaLights.needsUpdate=N,A.hemisphereLights.needsUpdate=N}function Jm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(A,N,W){let V=Ft.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ft.get(A.texture).__webglTexture=N,Ft.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:W,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,N){let W=Ft.get(A);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(A,N=0,W=0){Q=A,X=N,H=W;let V=null,G=!1,ct=!1;if(A){let ut=Ft.get(A);if(ut.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(k.FRAMEBUFFER,ut.__webglFramebuffer),rt.copy(A.viewport),yt.copy(A.scissor),Ct=A.scissorTest,ht.viewport(rt),ht.scissor(yt),ht.setScissorTest(Ct),Y=-1;return}else if(ut.__webglFramebuffer===void 0)Wt.setupRenderTarget(A);else if(ut.__hasExternalTextures)Wt.rebindTextures(A,Ft.get(A.texture).__webglTexture,Ft.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ot=A.depthTexture;if(ut.__boundDepthTexture!==Ot){if(Ot!==null&&Ft.has(Ot)&&(A.width!==Ot.image.width||A.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(A)}}let vt=A.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(ct=!0);let It=Ft.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(It[N])?V=It[N][W]:V=It[N],G=!0):A.samples>0&&Wt.useMultisampledRTT(A)===!1?V=Ft.get(A).__webglMultisampledFramebuffer:Array.isArray(It)?V=It[W]:V=It,rt.copy(A.viewport),yt.copy(A.scissor),Ct=A.scissorTest}else rt.copy(Lt).multiplyScalar(pt).round(),yt.copy(ae).multiplyScalar(pt).round(),Ct=we;if(W!==0&&(V=D),ht.bindFramebuffer(k.FRAMEBUFFER,V)&&ht.drawBuffers(A,V),ht.viewport(rt),ht.scissor(yt),ht.setScissorTest(Ct),G){let ut=Ft.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+N,ut.__webglTexture,W)}else if(ct){let ut=N;for(let vt=0;vt<A.textures.length;vt++){let It=Ft.get(A.textures[vt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+vt,It.__webglTexture,W,ut)}}else if(A!==null&&W!==0){let ut=Ft.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ut.__webglTexture,W)}Y=-1};function Nd(A){let N=Ft.get(A);return(N.__readFormat!==A.format||N.__readType!==A.type)&&(N.__readFormat=A.format,N.__readType=A.type,N.__formatReadable=Ae.textureFormatReadable(A.format),N.__typeReadable=Ae.textureTypeReadable(A.type)),N}this.readRenderTargetPixels=function(A,N,W,V,G,ct,St,ut=0){if(!(A&&A.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Ft.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&St!==void 0&&(vt=vt[St]),Array.isArray(vt)&&(vt=vt[0]),vt){let It=ht.getBoundFramebuffer(k.READ_FRAMEBUFFER);ht.bindFramebuffer(k.READ_FRAMEBUFFER,vt);try{let Ot=A.textures[ut],jt=Ot.format,Et=Ot.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ut);let Zt=Nd(Ot);if(Zt.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=A.width-V&&W>=0&&W<=A.height-G&&k.readPixels(N,W,V,G,st.convert(jt),st.convert(Et),ct)}finally{ht.bindFramebuffer(k.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(A,N,W,V,G,ct,St,ut=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Ft.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&St!==void 0&&(vt=vt[St]),Array.isArray(vt)&&(vt=vt[0]),vt)if(N>=0&&N<=A.width-V&&W>=0&&W<=A.height-G){let It=ht.getBoundFramebuffer(k.READ_FRAMEBUFFER);ht.bindFramebuffer(k.READ_FRAMEBUFFER,vt);let Ot=A.textures[ut],jt=Ot.format,Et=Ot.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ut);let Zt=Nd(Ot);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ne),k.bufferData(k.PIXEL_PACK_BUFFER,ct.byteLength,k.STREAM_READ),k.readPixels(N,W,V,G,st.convert(jt),st.convert(Et),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(k.READ_FRAMEBUFFER,It);let ye=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Hf(k,ye,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ne),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ct),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ne),k.deleteSync(ye),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,N=null,W=0){let V=Math.pow(2,-W),G=Math.floor(A.image.width*V),ct=Math.floor(A.image.height*V),St=N!==null?N.x:0,ut=N!==null?N.y:0;Wt.setTexture2D(A,0),ht.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,W,0,0,St,ut,G,ct),ht.unbindTexture()},this.copyTextureToTexture=function(A,N,W=null,V=null,G=0,ct=0){let St,ut,vt,It,Ot,jt,Et,Zt,Ne,ye=A.isCompressedTexture?A.mipmaps[ct]:A.image;if(W!==null)St=W.max.x-W.min.x,ut=W.max.y-W.min.y,vt=W.isBox3?W.max.z-W.min.z:1,It=W.min.x,Ot=W.min.y,jt=W.isBox3?W.min.z:0;else{let oe=Math.pow(2,-G);St=Math.floor(A.width*oe),ut=Math.floor(A.height*oe),A.isDataArrayTexture?vt=ye.depth:A.isData3DTexture?vt=Math.floor(ye.depth*oe):vt=1,It=0,Ot=0,jt=0}V!==null?(Et=V.x,Zt=V.y,Ne=V.z):(Et=0,Zt=0,Ne=0);let ge=st.convert(N.format),hi=st.convert(N.type),wt;N.isData3DTexture?(Wt.setTexture3D(N,0),wt=k.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Wt.setTexture2DArray(N,0),wt=k.TEXTURE_2D_ARRAY):(Wt.setTexture2D(N,0),wt=k.TEXTURE_2D),ht.activeTexture(k.TEXTURE0),ht.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,N.flipY),ht.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ht.pixelStorei(k.UNPACK_ALIGNMENT,N.unpackAlignment);let gi=ht.getParameter(k.UNPACK_ROW_LENGTH),de=ht.getParameter(k.UNPACK_IMAGE_HEIGHT),Ds=ht.getParameter(k.UNPACK_SKIP_PIXELS),li=ht.getParameter(k.UNPACK_SKIP_ROWS),bo=ht.getParameter(k.UNPACK_SKIP_IMAGES);ht.pixelStorei(k.UNPACK_ROW_LENGTH,ye.width),ht.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ye.height),ht.pixelStorei(k.UNPACK_SKIP_PIXELS,It),ht.pixelStorei(k.UNPACK_SKIP_ROWS,Ot),ht.pixelStorei(k.UNPACK_SKIP_IMAGES,jt);let us=A.isDataArrayTexture||A.isData3DTexture,Ns=N.isDataArrayTexture||N.isData3DTexture;if(A.isDepthTexture){let oe=Ft.get(A),Ke=Ft.get(N),on=Ft.get(oe.__renderTarget),Me=Ft.get(Ke.__renderTarget);ht.bindFramebuffer(k.READ_FRAMEBUFFER,on.__webglFramebuffer),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let qe=0;qe<vt;qe++)us&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.get(A).__webglTexture,G,jt+qe),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.get(N).__webglTexture,ct,Ne+qe)),k.blitFramebuffer(It,Ot,It+St,Ot+ut,Et,Zt,Et+St,Zt+ut,k.DEPTH_BUFFER_BIT,k.NEAREST);ht.bindFramebuffer(k.READ_FRAMEBUFFER,null),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||Ft.has(A)){let oe=Ft.get(A),Ke=Ft.get(N);ht.bindFramebuffer(k.READ_FRAMEBUFFER,O),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,B);for(let on=0;on<vt;on++)us?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,oe.__webglTexture,G,jt+on):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,oe.__webglTexture,G),Ns?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ke.__webglTexture,ct,Ne+on):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ke.__webglTexture,ct),G!==0?k.blitFramebuffer(It,Ot,It+St,Ot+ut,Et,Zt,Et+St,Zt+ut,k.COLOR_BUFFER_BIT,k.NEAREST):Ns?k.copyTexSubImage3D(wt,ct,Et,Zt,Ne+on,It,Ot,St,ut):k.copyTexSubImage2D(wt,ct,Et,Zt,It,Ot,St,ut);ht.bindFramebuffer(k.READ_FRAMEBUFFER,null),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ns?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(wt,ct,Et,Zt,Ne,St,ut,vt,ge,hi,ye.data):N.isCompressedArrayTexture?k.compressedTexSubImage3D(wt,ct,Et,Zt,Ne,ye.width,ye.height,vt,ge,ye.data):k.texSubImage3D(wt,ct,Et,Zt,Ne,St,ut,vt,ge,hi,ye):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ct,Et,Zt,St,ut,ge,hi,ye.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ct,Et,Zt,ye.width,ye.height,ge,ye.data):k.texSubImage2D(k.TEXTURE_2D,ct,Et,Zt,St,ut,ge,hi,ye);ht.pixelStorei(k.UNPACK_ROW_LENGTH,gi),ht.pixelStorei(k.UNPACK_IMAGE_HEIGHT,de),ht.pixelStorei(k.UNPACK_SKIP_PIXELS,Ds),ht.pixelStorei(k.UNPACK_SKIP_ROWS,li),ht.pixelStorei(k.UNPACK_SKIP_IMAGES,bo),ct===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&k.generateMipmap(wt),ht.unbindTexture()},this.initRenderTarget=function(A){Ft.get(A).__webglFramebuffer===void 0&&Wt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Wt.setTextureCube(A,0):A.isData3DTexture?Wt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Wt.setTexture2DArray(A,0):Wt.setTexture2D(A,0),ht.unbindTexture()},this.resetState=function(){X=0,H=0,Q=null,ht.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var c2=Math.PI*2,$=(s,t=0,e=1)=>s<t?t:s>e?e:s,Pt=(s,t,e)=>s+(t-s)*e,ce=(s,t,e)=>{let i=$((e-s)/(t-s));return i*i*(3-2*i)},xn=(s,t)=>[s[0]+t[0],s[1]+t[1],s[2]+t[2]],Le=(s,t)=>[s[0]-t[0],s[1]-t[1],s[2]-t[2]],bi=(s,t)=>[s[0]*t,s[1]*t,s[2]*t],he=(s,t,e)=>[s[0]+t[0]*e,s[1]+t[1]*e,s[2]+t[2]*e],re=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2],Ve=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],za=s=>Math.hypot(s[0],s[1],s[2]),ie=s=>{let t=za(s)||1;return[s[0]/t,s[1]/t,s[2]/t]},On=(s,t)=>Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),vn=(s,t,e)=>[Pt(s[0],t[0],e),Pt(s[1],t[1],e),Pt(s[2],t[2],e)],Va=()=>[0,0,0,1],Dt=(s,t)=>{let e=Math.sin(t/2),i=ie(s);return[i[0]*e,i[1]*e,i[2]*e,Math.cos(t/2)]},Vt=(s,t)=>[s[3]*t[0]+s[0]*t[3]+s[1]*t[2]-s[2]*t[1],s[3]*t[1]-s[0]*t[2]+s[1]*t[3]+s[2]*t[0],s[3]*t[2]+s[0]*t[1]-s[1]*t[0]+s[2]*t[3],s[3]*t[3]-s[0]*t[0]-s[1]*t[1]-s[2]*t[2]],Bn=s=>[-s[0],-s[1],-s[2],s[3]],Ui=s=>{let t=Math.hypot(...s)||1;return[s[0]/t,s[1]/t,s[2]/t,s[3]/t]},Ht=(s,t)=>{let[e,i,n,r]=s,a=2*(i*t[2]-n*t[1]),o=2*(n*t[0]-e*t[2]),h=2*(e*t[1]-i*t[0]);return[t[0]+r*a+i*h-n*o,t[1]+r*o+n*a-e*h,t[2]+r*h+e*o-i*a]},Si=(s,t,e)=>{let i=s[0]*t[0]+s[1]*t[1]+s[2]*t[2]+s[3]*t[3],n=i<0?-1:1;if(i=Math.abs(i),i>.9995)return Ui([Pt(s[0],t[0]*n,e),Pt(s[1],t[1]*n,e),Pt(s[2],t[2]*n,e),Pt(s[3],t[3]*n,e)]);let r=Math.acos(i),a=Math.sin(r),o=Math.sin((1-e)*r)/a,h=Math.sin(e*r)/a*n;return[s[0]*o+t[0]*h,s[1]*o+t[1]*h,s[2]*o+t[2]*h,s[3]*o+t[3]*h]},Oi=(s,t)=>{let e=Ve(s,t),i=1+re(s,t);return i<1e-6?Dt(Math.abs(s[0])<.9?Ve(s,[1,0,0]):Ve(s,[0,1,0]),Math.PI):Ui([e[0],e[1],e[2],i])},Or=(s,t)=>{let e=ie(t),i=ie(Ve(e,s)),n=Ve(i,e),r=i[0]+e[1]+n[2],a;if(r>0){let o=Math.sqrt(r+1)*2;a=[(e[2]-n[1])/o,(n[0]-i[2])/o,(i[1]-e[0])/o,o/4]}else if(i[0]>e[1]&&i[0]>n[2]){let o=Math.sqrt(1+i[0]-e[1]-n[2])*2;a=[o/4,(e[0]+i[1])/o,(n[0]+i[2])/o,(e[2]-n[1])/o]}else if(e[1]>n[2]){let o=Math.sqrt(1+e[1]-i[0]-n[2])*2;a=[(e[0]+i[1])/o,o/4,(n[1]+e[2])/o,(n[0]-i[2])/o]}else{let o=Math.sqrt(1+n[2]-i[0]-e[1])*2;a=[(n[0]+i[2])/o,(n[1]+e[2])/o,o/4,(i[1]-e[0])/o]}return Ui(a)},$s=s=>{let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Ry=(s,t,e)=>{let i=Math.imul(s,374761393)^Math.imul(t,668265263)^Math.imul(e,607000170);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},wu=(s,t,e)=>{let i=Math.floor(s),n=Math.floor(t),r=Math.floor(e),a=f=>f*f*(3-2*f),o=a(s-i),h=a(t-n),l=a(e-r),c=(f,m,g)=>f+(m-f)*g,u=(f,m,g)=>Ry(i+f,n+m,r+g);return c(c(c(u(0,0,0),u(1,0,0),o),c(u(0,1,0),u(1,1,0),o),h),c(c(u(0,0,1),u(1,0,1),o),c(u(0,1,1),u(1,1,1),o),h),l)};var _l=`
precision highp float; precision highp int; precision highp sampler3D; precision highp sampler2DShadow;
uniform vec3 uKeyDir, uKeyCol, uSkyCol, uGndCol, uEye; uniform mat4 uShadowM; uniform sampler2DShadow uShadow; uniform sampler3D uNoise; vec4 nz(vec3 p){ return texture(uNoise,p*.5); } uniform float uTime;
uniform vec4 uLamp[4]; uniform vec4 uGlow[4]; uniform vec4 uWater; uniform vec3 uWaterCol; uniform float uWaterOn; uniform vec4 uPt[2]; uniform vec3 uPtCol[2]; uniform sampler3D uSdf; uniform mat3 uToLocal; uniform float uDim; uniform vec4 uMist;
#ifndef VERT
float shadow(vec3 p, vec3 n, float r){ vec4 q=uShadowM*vec4(p+n*.012,1.); vec3 s=q.xyz*.5+.5; if(s.z>1.||any(lessThan(s.xy,vec2(0)))||any(greaterThan(s.xy,vec2(1)))) return 1.;
  float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283; float o=0.; mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a)); s.z-=.0012;
  o+=texture(uShadow,vec3(s.xy+m*vec2(.3,.1)*r,s.z)); o+=texture(uShadow,vec3(s.xy+m*vec2(-.5,.35)*r,s.z)); o+=texture(uShadow,vec3(s.xy+m*vec2(.15,-.7)*r,s.z)); o+=texture(uShadow,vec3(s.xy+m*vec2(.85,.45)*r,s.z)); o+=texture(uShadow,vec3(s.xy+m*vec2(-.8,-.55)*r,s.z)); return o*.2; }
#endif
float sdfAt(vec3 l){ return (texture(uSdf,l*.5*(55./56.)+.5).r-.4)*.4; }
// light travelling through the globe's liquid below the surface plane
float wetPath(vec3 p, vec3 e){ // length of the eye ray that lies inside the sphere and under the plane, up to p
  vec3 d=p-e; float L=length(d); d/=L; float b=dot(e,d), c=dot(e,e)-.96, h=b*b-c; if(h<0.) return 0.; h=sqrt(h); float t0=max(-b-h,0.), t1=min(L,-b+h);
  float na=dot(uWater.xyz,d), nb=dot(uWater.xyz,e)-uWater.w; if(abs(na)<1e-5) return nb<0.?max(t1-t0,0.):0.; float tp=-nb/na; if(na<0.) t0=max(t0,tp); else t1=min(t1,tp); return max(t1-t0,0.); }
vec3 water(vec3 c, vec3 p){ if(uWaterOn<.5) return c; float w=wetPath(p,uEye); if(w<=0.) return c; float below=uWater.w-dot(uWater.xyz,p); vec3 ab=exp(-w*vec3(2.6,1.05,.8)*uDim); vec3 glow=uWaterCol*(uSkyCol*1.1+uKeyCol*.16);
  float ca=nz(vec3(p.xz*1.3+uTime*.02,uTime*.05)).r; ca=pow(1.-abs(ca*2.-1.),7.); c*=1.+ca*.5*smoothstep(-.4,-.02,-below)*step(0.,below); return c*ab+glow*(1.-exp(-w*1.9)); }
vec3 mist(vec3 c, vec3 p){ float d=clamp(uMist.w*(.35+.65*smoothstep(-.9,.9,-p.z)),0.,1.); return mix(c,uMist.rgb,d); }
`,Ml=`
in vec4 aCol, aFx, aLit, aPos, aNor; uniform float uScalePos; out vec3 vW, vN, vL, vLN; out vec4 vCol, vFx, vLit; flat out float vMat; uniform float uMelt;
void main(){ vec3 p=aPos.xyz*uScalePos; vL=p; vLN=aNor.xyz; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; vN=mat3(modelMatrix)*aNor.xyz+vec3(0.,1e-4,0.); vCol=aCol; vMat=aCol.a*255.; vFx=aFx; vLit=aLit; gl_Position=projectionMatrix*viewMatrix*w; }`,bl=_l+`
/** Whoever is being steered stays in sight: how far something at p, between the eye and that figure, is opened up. Round the figure all the way, then softly less; the ground it stands on is only opened when the eye looks from below. */
uniform vec3 uWay[7]; uniform vec2 uWayK; uniform vec4 uSeeA, uSeeB; uniform float uCut; uniform vec4 uGate[2]; /* where a tunnel swallows what rides into it: globe-local normal and distance */
float seen(vec3 p){ if(uSeeB.w<=0.||uCut<.5) return 0.; vec3 A=uSeeA.xyz, B=uSeeB.xyz, m=(A+B)*.5, f=normalize(m-uEye), d=p-uEye; float r=uSeeA.w, L=dot(m-uEye,f), t=dot(d,f); if(t>L-r*.1||t<=0.) return 0.;
  vec3 a=(A-uEye)*(L/dot(A-uEye,f)), b=(B-uEye)*(L/dot(B-uEye,f)), q=d*(L/t), ab=b-a; float h=clamp(dot(q-a,ab)/max(dot(ab,ab),1e-6),0.,1.), s=length(q-a-ab*h);
  vec3 U=vec3(uToLocal[0][1],uToLocal[1][1],uToLocal[2][1]); float k=1.-smoothstep(r*1.15,r*1.15+.085,s); k*=smoothstep(-(L-r*.1),-(L-r*.6),-t); k*=max(smoothstep(.002,.016,dot(p-A,U)),smoothstep(-.45,-.10,-(dot(uEye-A,U)))); return k*uSeeB.w; }
/** The thin edge that is left of an opened thing. Seen from below, the foot and the ground lie over each other: there it would hide the figure again. */
float shellEdge(){ return .30*smoothstep(.10,.45,dot(uEye-uSeeA.xyz,vec3(uToLocal[0][1],uToLocal[1][1],uToLocal[2][1]))); }
in vec3 vW, vN, vL, vLN; in vec4 vCol, vFx, vLit; flat in float vMat; out vec4 o; uniform vec3 uTint; uniform float uSelf, uGrain, uTrailOn; uniform sampler2D uTrail; uniform vec4 uSnowCover;
vec3 toL(vec3 c){ return c*c*(c*.305+.695); }
void main(){
  float open=seen(vW); if(uCut<1.5?open>.004:open<=.004) discard; float day=1.; if(uGate[0].w<9.){ vec3 g=uToLocal*vW; float k=min(dot(g,uGate[0].xyz)-uGate[0].w,dot(g,uGate[1].xyz)-uGate[1].w); if(k<0.) discard; day=smoothstep(0.,.062,k); }
  vec3 N=normalize(vN), V=normalize(uEye-vW); float mat=floor(vMat+.5); vec3 raw=clamp(vCol.rgb,0.,1.); if(uTint.r>=0.&&abs(raw.r-.5)<.012&&abs(raw.g-.5)<.012&&abs(raw.b-.5)<.012) raw=uTint; vec3 c=toL(raw);
  vec3 q=vL*uGrain; vec4 n1=nz(q*2.3), n2=nz(q*vec3(3.,11.,3.)+.37), n3=nz(q*7.7); float ao=clamp(vFx.r,0.,1.), wear=(vFx.g-.5)*2.;
  float rough=.5, spec=.5, wrap=.12; vec3 sss=vec3(0); float metal=0.; bool snow=mat==1., glowing=mat==3.;
  if(snow){ // plaster snow: matte, thick, a cold blush in the hollows
    float g=n3.r*.6+n3.g*.4; c*=mix(vec3(.62,.74,.92),vec3(1.,.985,.96),smoothstep(.30,.95,ao*.8+g*.22)); rough=.8; spec=.3; wrap=.22; N=normalize(N+mat3(1.)*(n3.xyz-.5)*.34+(nz(q*19.).xyz-.5)*.2); c*=.92+.12*n1.r; if(uTrailOn>.5&&vLN.y>.5){ vec2 tu=vL.xz*.5+.5; float t=texture(uTrail,tu).r; float e=1./64.; vec2 tg=vec2(texture(uTrail,tu+vec2(e,0.)).r-texture(uTrail,tu-vec2(e,0.)).r,texture(uTrail,tu+vec2(0.,e)).r-texture(uTrail,tu-vec2(0.,e)).r); t=smoothstep(.15,.7,t+(n3.r-.5)*.25); c=mix(c,c*vec3(.56,.66,.80),t*.85); N=normalize(N+transpose(uToLocal)*vec3(tg.x,0.,tg.y)*.8); }
  } else if(glowing){ vec4 g=uGlow[int(vFx.b*3.+.5)]; float f=(.82+.36*n1.r)*sqrt(day); o=vec4(mix(c*.12,g.rgb*g.a*f,min(g.a,1.)),1.); o.rgb=water(o.rgb,vW); if(uCut>1.5) o.a=1.-.94*open; return;
  } else {
    bool plank=mat==8.; vec4 n4=plank?nz(q*vec3(17.,.9,5.)):vec4(.5); float stroke=plank?(n4.r-.5)*.22+(n3.b-.5)*.05:(n2.r-.5)*.30+(n1.g-.5)*.26+(n3.b-.5)*.10; c*=1.+stroke; // hand-brushed coat
    if(mat==2.){ metal=1.; rough=.34; spec=1.; c*=1.1; } if(mat==6.){ rough=.72; spec=.3; } if(mat==4.){ rough=.8; spec=.25; } if(mat==7.){ rough=.55; wrap=.3; sss=c*.35; } if(mat==0.){ rough=.36; } if(plank) rough=.62;
    float wash=smoothstep(-.15,.65,-(wear+(n3.r-.5)*.5))*.75+smoothstep(-.62,-.12,-(ao+(n1.b-.5)*.2))*.55; if(plank) wash=0.; c*=mix(vec3(1),vec3(.42,.30,.27),clamp(wash,0.,1.)); // dark wash sits in the recesses
    if(mat<7.){ float dry=smoothstep(.34,.85,wear*1.15+(n2.g-.5)*.9+(n3.g-.5)*.5); vec3 bare=mat==2.?c*1.7:mat==4.?c*1.7+.03:mix(vec3(.60,.42,.24),c*1.8+.05,.45); c=mix(c,bare,dry*.62); } // worn, dry-brushed edges
    N=normalize(N+(n2.xyz-.5)*.10+(n3.xyz-.5)*.10);
  }
  float nl=dot(N,uKeyDir), sh=shadow(vW,normalize(vN),.0072); float dif=max((nl+wrap)/(1.+wrap),0.); sh=mix(sh,1.,0.);
  vec3 amb=mix(uGndCol,uSkyCol,dot(N,vec3(-.553,.754,.352))*.5+.5)*mix(ao*ao,ao,.6);
  vec3 Lk=uKeyCol*dif*sh; if(snow) Lk+=uKeyCol*vec3(.35,.5,.8)*.10*sh*(1.-dif);
  vec3 lum=amb+Lk+sss*uKeyCol*max(-nl,0.)*sh*.4; vec4 lit=clamp(vLit,0.,1.); lit*=lit*2.; for(int i=0;i<4;i++) lum+=uLamp[i].rgb*uLamp[i].a*lit[i]*mix(vec3(1.),vec3(1.05,.92,.75),.5);
  if(uWayK.y>.001){ vec3 g=uToLocal*vW; float b=9., u=0.; if(g.y<-.24) for(int i=0;i<6;i++){ vec2 a=uWay[i].xy, e=uWay[i+1].xy-a, r=g.xz-a; float h=clamp(dot(r,e)/dot(e,e),0.,1.); float l=length(r-e*h); if(l<b){ b=l; u=mix(uWay[i].z,uWay[i+1].z,h); } } // light from the window, lying along the way
    float k=exp(-b*b/(.0052+.004*u))*smoothstep(uWayK.x-.03,uWayK.x+.10,u)*(.75+.5*n1.r); lum+=vec3(1.45,.80,.32)*k*uWayK.y*(.35+.65*clamp(dot(N,vec3(uToLocal[0][1],uToLocal[1][1],uToLocal[2][1])),0.,1.)); }
  vec3 H=normalize(uKeyDir+V); float nv=clamp(dot(N,V),0.,1.), nh=clamp(dot(N,H),0.,1.); float a2=rough*rough; a2*=a2; float dd=nh*nh*(a2-1.)+1.; float D=a2/(3.14*dd*dd);
  vec3 sp=uKeyCol*sh*max(nl,0.)*min(D,8.)*.045*spec;
  for(int i=0;i<2;i++){ if(uPt[i].w<=0.) continue; vec3 d=uPt[i].xyz-vW; float l=length(d); d/=l; float r=uPt[i].w; float at=r*r/(r*r+l*l*7.)*smoothstep(-(3.2*r),-0.,-l); float s=1.;
    #ifdef PTSHADOW
    if(i==0&&at>.004){ vec3 lp=uToLocal*vW, ld=uToLocal*d; lp+=normalize(vLN)*.03; float t=.03; for(int k=0;k<14;k++){ float h=sdfAt(lp+ld*t); s=min(s,.3+9.*h/t*.6); t+=clamp(h,.02,.16); if(t>l-.05||s<=0.) break; } s=clamp(s,0.,1.); s*=s*(3.-2.*s); }
    #endif
    float pl=dot(N,d); lum+=uPtCol[i]*at*s*max((pl+wrap)/(1.+wrap),0.); sp+=uPtCol[i]*at*s*pow(max(dot(N,normalize(d+V)),0.),30.)*.25*spec; }
  float fr=pow(1.-nv,4.); vec3 rim=uSkyCol*fr*(.35+.5*ao)*(snow?.5:.8);
  vec3 col=c*lum*(1.-metal*.35)+sp*mix(vec3(1),c*3.,metal)+rim*spec*(metal>.5?c*3.:vec3(.5));
  if(snow){ float gl=nz(q*31.+V*.8).r; col+=uKeyCol*sh*smoothstep(.885,.97,gl)*1.1*max(dif,.15); }
  col+=c*uSelf; col*=day; col=water(col,vW); col=mist(col,vW); col=clamp(col,0.,60.); o=vec4(col,uCut>1.5?1.-open*(.90-shellEdge()*fr):1.);
}`,Ep="in vec4 aPos; uniform float uScalePos; uniform mat3 uToLocal; out vec3 vG; void main(){ vG=uToLocal*(modelMatrix*vec4(aPos.xyz*uScalePos,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(aPos.xyz*uScalePos,1.); }",Ap="precision highp float; in vec3 vG; out vec4 o; uniform vec4 uGate[2]; void main(){ if(uGate[0].w<9.&&min(dot(vG,uGate[0].xyz)-uGate[0].w,dot(vG,uGate[1].xyz)-uGate[1].w)<0.) discard; o=vec4(1); }",Rp="out vec3 vW, vL; void main(){ vL=position; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",Cp=_l+`in vec3 vW, vL; out vec4 o; uniform vec3 uTop, uLow; uniform float uAlpha, uStars; uniform mat3 uGlobeR;
void main(){ vec3 n=normalize(vW); float h=n.y*.5+.5; vec3 c=mix(uLow,uTop,smoothstep(.15,.85,h+.06*(nz(n*.6).r-.5))); vec3 l=normalize(vL); float s=nz(l*5.3).r*nz(l*9.1+.3).g; c+=uStars*smoothstep(.60,.72,s)*vec3(1.1,1.05,.9)*smoothstep(-.1,.4,l.y);
 c=water(c,vW); o=vec4(c,uAlpha); }`,Pp=`#define VERT
`+_l+`
in float aSeed; uniform float uPx, uMaxPx; uniform float uFlakes; out vec3 vC; out float vA, vS;
void main(){ vec4 w=modelMatrix*vec4(position,1.); vec4 v=viewMatrix*w; gl_Position=projectionMatrix*v; float sz=mix(.0042,.0088,fract(aSeed*7.31)); if(fract(aSeed*3.7)>.96) sz*=1.45; float px=uPx*sz/-v.z; gl_PointSize=clamp(px,1.2,uMaxPx); vA=clamp(px/1.2,.25,1.)*uFlakes; vS=aSeed;
 vec4 q=uShadowM*vec4(w.xyz,1.); vec3 s=q.xyz*.5+.5; float sh=texture(uShadow,vec3(s.xy,s.z-.002)); float tw=.6+.4*sin(uTime*(2.+aSeed*4.)+aSeed*40.); vec3 c=uSkyCol*1.0+uKeyCol*sh*(.34+.4*tw*tw);
 for(int i=0;i<2;i++){ if(uPt[i].w<=0.) continue; float l=distance(uPt[i].xyz,w.xyz), r=uPt[i].w; c+=uPtCol[i]*r*r/(r*r+l*l*7.)*smoothstep(-(3.2*r),-0.,-l)*.6; } vC=water(c*.92,w.xyz); }`,Ip="precision highp float; in vec3 vC; in float vA, vS; out vec4 o; void main(){ vec2 p=gl_PointCoord*2.-1.; float a=atan(p.y,p.x)+vS*6.; float r=length(p)*(1.+.13*sin(a*3.)+.08*sin(a*5.+vS*20.)); float k=smoothstep(-1.,-.62,-r); if(k<.02) discard; o=vec4(vC*(1.06-.22*r),k*vA); }",Lp="uniform float uRough, uTime; out vec3 vW; void main(){ vec3 p=position; float a=uRough; p.y+=a*(sin(p.x*9.+uTime*2.1)+sin(p.z*11.-uTime*1.7)+sin((p.x+p.z)*7.+uTime*1.3))*.004; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",Dp=_l+`in vec3 vW; out vec4 o; uniform float uIce, uRough; uniform vec3 uIceO; uniform float uCrack;
void main(){ if(dot(vW,vW)>.972) discard; vec3 l=uToLocal*vW; float d=sdfAt(l); vec3 V=normalize(uEye-vW), U=uWater.xyz; bool under=dot(V,U)<0.;
 vec2 e=vec2(.03,0.); float t=uTime; vec3 a=vec3(vW.xz*2.2,t*.11), b=vec3(vW.zx*4.1+3.,-t*.16); vec2 g=(nz(a).xy-.5)*.5+(nz(b).xy-.5)*.35; g*=(.35+uRough*1.2)*(1.-uIce);
 vec3 N=normalize(U+vec3(g.x,0.,g.y)); if(under) N=-N; float nv=clamp(dot(N,V),0.,1.), fr=.03+.97*pow(1.-nv,5.); vec3 R=reflect(-V,N); vec3 H=normalize(uKeyDir+V);
 float sh=shadow(vW,U,.01); vec3 sky=mix(uGndCol,uSkyCol*1.6,smoothstep(-.1,.8,R.y)); vec3 c=sky*(.35+fr)+uKeyCol*sh*pow(max(dot(N,H),0.),260.)*3.; 
 vec3 lamp=vec3(0); for(int i=0;i<2;i++){ if(uPt[i].w<=0.) continue; vec3 k=uPt[i].xyz-vW; lamp+=uPtCol[i]*pow(max(dot(R,normalize(k)),0.),60.)*.8; }
 float band=smoothstep(-.034,-.012,-(d+.010*sin(t*1.4+nz(l*1.5).r*12.)))*smoothstep(-.02,.004,d); float ring=smoothstep(-.008,-.0,-(abs(d-.052-.01*sin(t*.9))))*.5*nz(l*3.).g; vec3 foam=(uSkyCol*1.1+uKeyCol*sh*.75)*vec3(.93,.98,1.);
 float al=clamp(.16+fr*.8,0.,.9); vec3 w=c*uWaterCol*1.5+c*fr+lamp; al=max(al,(band*.85+ring)*(1.-uIce)); w=mix(w,foam,(band*.9+ring)*(1.-uIce)); 
 if(uIce>0.){ // frost creeps in from every shore and closes over the middle
  float edge=min(max(d,0.)*2.2,max(.0,.985-length(vW))*2.2); vec4 n=nz(l*3.1); float fern=nz(l*vec3(8.,8.,8.)+n.xyz*.6).r; float f=smoothstep(-.04,.10,uIce*1.15-edge-(fern-.5)*.30-.04); float vein=pow(1.-abs(fern*2.-1.),6.);
  vec3 N2=normalize(U*(under?-1.:1.)+(nz(l*6.).xyz-.5)*.22); float df=max(dot(N2,uKeyDir),0.); vec3 ic=vec3(.62,.80,.90)*(uSkyCol*1.0+uKeyCol*sh*df*.85)+uKeyCol*sh*pow(max(dot(N2,H),0.),70.)*1.2; ic+=vein*.30*(uSkyCol+uKeyCol*sh*.5); float cr=smoothstep(-.035,-.0,-(abs(nz(l*1.9).r-.5)))*uCrack; ic=mix(ic,vec3(1.)*(uSkyCol+uKeyCol*sh*.6),cr); w=mix(w,ic,f); al=mix(al,.80+.12*vein,f); if(uIceO.x>0.) al*=mix(1.,smoothstep(-(uIceO.x+.012),-(uIceO.x-.004),-(l.x+(fern-.5)*.05)),clamp(uIce*1.4,0.,1.)); }
 w=mist(w,vW); o=vec4(w,al); }`,Np="out vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",Cy=`
float bx(vec2 p, vec2 b, float s){ vec2 d=smoothstep(-(b+s),-(b-s),-(abs(p))); return d.x*d.y; }
vec3 env(vec3 r){ vec3 c=vec3(0); if(r.x<-.1){ vec2 p=vec2(r.z,r.y)/-r.x; p-=vec2(.0,.68); float w=bx(p,vec2(.42,.52),.03); w*=1.-.92*smoothstep(-.035,-.02,-(abs(p.x))); w*=1.-.92*smoothstep(-.035,-.02,-(abs(p.y-.05))); c+=vec3(.42,.62,.95)*w*13.*uWin; }
 if(r.y>.1){ vec2 p=r.xz/r.y-vec2(.50,-.36); float d=length(p*vec2(1.,1.3)); c+=vec3(1.,.72,.40)*(smoothstep(-.17,-.12,-d)*34.+smoothstep(-1.2,-.3,-d)*.35)*uLampOn; } return c; }`,Fp="out vec3 vW; out vec4 vC; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vC=projectionMatrix*viewMatrix*w; gl_Position=vC; }",kp=`precision highp float; precision highp sampler3D; in vec3 vW; in vec4 vC; out vec4 o; uniform sampler2D uIn, uBg; uniform sampler3D uNoise; vec4 nz(vec3 p){ return texture(uNoise,p*.5); } uniform vec3 uEye, uCtr; uniform vec2 uScrC, uScrR; uniform mat3 uToLocal; uniform float uWin, uLampOn, uLive, uBack; uniform vec3 uKeyCol; uniform vec4 uSeeA, uSeeB; uniform float uKeep;
${Cy}
/* the reflection of the window gives way to whoever is being steered */
float clearOf(vec3 p){ if(uKeep<=0.) return 1.; vec3 f=normalize(p-uEye), m=(uSeeA.xyz+uSeeB.xyz)*.5-uEye; return 1.-.94*uKeep*(1.-smoothstep(uSeeA.w*1.3+.03,uSeeA.w*1.3+.16,length(m-f*dot(m,f)))); }
void main(){ vec3 N=normalize(vW-uCtr), V=normalize(uEye-vW); float nv=clamp(dot(N,V),0.,1.); vec2 uv=vC.xy/vC.w*.5+.5; vec2 d=(uv-uScrC)/uScrR; float r=length(d), r2=r*r;
 // water-filled lens: gentle magnification in the middle, everything folds back at the rim
 float fold=smoothstep(.91,1.0,r); vec4 ins=vec4(0); 
 for(int i=0;i<4;i++){ float j=(float(i)-1.5)*.012*fold; float m=.955+.045*r2-fold*fold*.20+j; float ca=.0030*r2; vec2 k=d*m; vec4 b=texture(uIn,uScrC+k*uScrR); ins+=vec4(texture(uIn,uScrC+k*(1.-ca)*uScrR).r,b.g,texture(uIn,uScrC+k*(1.+ca)*uScrR).b,b.a)*.25; } vec3 bg=texture(uBg,uScrC-d*uScrR*1.15).rgb; vec3 col=ins.rgb+bg*(1.-ins.a);
 float thick=smoothstep(.84,.985,r); col*=mix(vec3(1.),vec3(.20,.27,.33),thick*.9); col+=vec3(.10,.15,.19)*smoothstep(.965,1.,r)*.45;
 vec3 l=uToLocal*N; float smear=nz(l*1.1).r, dust=nz(l*13.).g; float fr=.022+.978*pow(1.-nv,5.); vec3 R=reflect(-V,N); vec3 e=env(R)*clearOf(vW); col+=e*fr*(.75+.5*smear); 
 vec3 R2=reflect(-V,-N*vec3(1.,1.,1.)); vec3 q=normalize(vec3(-R.x*.8,-R.y*.9,R.z)); col+=env(q)*.006*uBack; col+=(e*.004+uKeyCol*.0035)*smoothstep(.5,.75,smear)*(.4+.6*dust);
 col+=bg*fr*.8; if(!(col.r+col.g+col.b<1e4)) col=vec3(.02); o=vec4(min(col,vec3(60.)),1.); }`,Up=`precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D uTex; uniform float uTime, uFade, uAspect, uWarm; uniform vec2 uPxl;
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
vec3 tm(vec3 x){ x*=1.08; const float a=.22,b=.30,c=.10,d=.20,e=.012,f=.30; vec3 y=((x*(a*x+c*b)+d*e)/(x*(a*x+b)+d*f))-e/f; float W=5.2; float w=((W*(a*W+c*b)+d*e)/(W*(a*W+b)+d*f))-e/f; return y/w; }
void main(){ vec3 c=texture(uTex,vUv).rgb; vec2 p=(vUv-.5)*vec2(min(uAspect,1.25),1.); float v=smoothstep(-1.0,-.28,-(length(p))); c*=mix(.42,1.,v); c=tm(c*1.9); c=pow(max(c,0.),vec3(1./2.2)); float l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(l),c,1.1); c=mix(c,c*vec3(1.05,1.,.94),uWarm); c+=(h(gl_FragCoord.xy+fract(uTime)*61.)-.5)*.022*(1.-l*.6); o=vec4(c*uFade,1.); }`,Op="precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D uTex; uniform vec2 uDir; void main(){ vec3 s=vec3(0); float w=0.; for(int i=-7;i<=7;i++){ float f=float(i), g=exp(-f*f/22.); vec3 t=texture(uTex,vUv+uDir*f).rgb; s+=clamp(t,vec3(0.),vec3(6.))*g; w+=g; } o=vec4(s/w,1.); }",Bp="precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D uTex; uniform vec2 uR; void main(){ vec3 s=vec3(0); float w=0.; for(int i=0;i<48;i++){ float f=float(i)+.5, r=sqrt(f/48.), a=f*2.39996; vec3 t=texture(uTex,vUv+vec2(cos(a),sin(a))*r*uR).rgb; t=clamp(t,vec3(0.),vec3(3.)); float l=1.+dot(t,vec3(.6)); s+=t*l; w+=l; } o=vec4(s/w,1.); }",Ha="uniform float uSize; out vec2 vP; void main(){ vec4 v=modelViewMatrix*vec4(0.,0.,0.,1.); v.xy+=position.xy*uSize; vP=position.xy*2.; gl_Position=projectionMatrix*v; }",Ga="precision highp float; in vec2 vP; out vec4 o; uniform vec3 uCol; void main(){ float r=length(vP); float k=pow(max(1.-r,0.),2.6); o=vec4(uCol*k,0.); }",zp="precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D uA, uB; uniform float uK, uD, uRoll, uAsp; void main(){ vec2 p=(vUv-.5)*vec2(uAsp,1.); float c=cos(uRoll), s=sin(uRoll); p=mat2(c,s,-s,c)*p*(1.-.6*abs(uRoll)); p=p/vec2(uAsp,1.)+.5; o=vec4(mix(texture(uA,p).rgb,texture(uB,p).rgb,uK)*uD,1.); }",Xs="out vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",Vp="precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D uTex; uniform float uK; void main(){ o=texture(uTex,vUv)*uK; }",Hp="precision highp float; in vec2 vUv; out vec4 o; uniform float uK; uniform vec3 uCol; void main(){ float r=length(vUv*2.-1.); float k=smoothstep(-1.,-.25,-r); o=vec4(uCol*k*uK,k*uK); }",Tu=`precision highp float; precision highp sampler3D; in vec2 vUv; out vec4 o; uniform float uTime, uWinK, uStorm, uOpen; uniform vec2 uPan; uniform sampler3D uNoise; vec4 nz(vec3 p){ return texture(uNoise,p*.5); }
float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float fir(vec2 p, float h){ float y=p.y/h; if(y<0.||y>1.) return 0.; float t=fract(y*5.); float w=(1.-y)*(.20+.10*(1.-t)); return smoothstep(-w,-(w-.03),-(abs(p.x)/h)); } // one dark fir, foot at the origin
void main(){ vec2 u=vUv; // a night that goes back: sky, moon in haze, far town, firs, falling snow
 vec2 s=u-uPan*.02; float cl=nz(vec3(s*vec2(1.3,3.),uTime*.012)).r*.6+nz(vec3(s*vec2(3.1,7.),1.+uTime*.02)).g*.4; vec3 c=mix(vec3(.085,.15,.27),vec3(.012,.026,.075),smoothstep(.1,1.,s.y)); vec2 m=(s-vec2(.70,.80))*vec2(.68,1.02); float d=length(m);
 c+=vec3(.20,.28,.40)*(exp(-d*9.)*.9+exp(-d*3.2)*.22)*(1.-uStorm*.6); float disc=smoothstep(-.040,-.034,-d); float face=.72+.28*nz(vec3(m*16.,2.)).r-.35*smoothstep(-.01,.05,m.x*.8-m.y*.5); c=mix(c,vec3(.98,.93,.78)*face*.95,disc*(1.-uStorm*.8)); c=mix(c,vec3(.10,.15,.24)+vec3(.12,.14,.16)*exp(-d*7.),smoothstep(.50,.72,cl)*.75);
 vec2 a=u-uPan*.045; float hl=.265+.055*sin(a.x*4.2+1.)+.012*sin(a.x*17.); c=mix(c,mix(vec3(.10,.165,.28),vec3(.05,.09,.18),smoothstep(hl-.10,hl,a.y)),smoothstep(-(hl+.008),-(hl-.004),-a.y));
 { vec2 g=vec2(a.x*16.,(a.y-.17)*30.); vec2 i=floor(g), f=fract(g)-.5; float on=step(.66,h1(i+3.))*step(abs(i.y),1.)*step(.25,a.x)*step(a.x,.86); c+=vec3(1.5,.82,.30)*on*exp(-dot(f,f)*16.)*(.8+.2*sin(uTime*2.+i.x*7.)); } // somebody is awake over there
 vec2 b=u-uPan*.09; float h2=.12+.045*sin(b.x*5.-1.2); float tr=0.; for(int i=0;i<7;i++){ float x=.04+float(i)*.155+.05*h1(vec2(float(i),2.)); tr=max(tr,fir(vec2(b.x-x,(b.y-h2+.02)*1.45),.20+.16*h1(vec2(float(i),7.)))); } c=mix(c,vec3(.018,.036,.066),tr*.92); c=mix(c,vec3(.17,.25,.38)*(.75+.5*nz(vec3(b*7.,3.)).r),smoothstep(-(h2+.008),-(h2-.008),-b.y));
 for(int i=0;i<5;i++){ float q=float(i), sc=20.-q*3.6; vec2 p=(u-uPan*(.03+.05*q))*sc*vec2(.68,1.); p.y+=uTime*(.75-.05*q)*(1.+uStorm); p.x+=sin(uTime*.35+q*2.+p.y*.3)*.45+uTime*(.10+uStorm*1.2); vec2 g=floor(p), f=fract(p)-.5; float r=h1(g+q*17.); float l, sz=.045+.055*h1(g+31.)+.012*q; f+=vec2(r-.5,h1(g+9.)-.5)*min(.62,1.-sz*(3.2+q*.5)/.85); /* no flake reaches over the edge of its cell */ l=length(f*vec2(1.,.85)); c+=vec3(.40,.50,.64)*smoothstep(-(sz*(1.6+q*.25)),-(sz*.35),-l)*step(.52+.07*q,r)*(.30+.05*q)*(.6+.8*h1(g+5.)); }
 // frost: needles that grow from the frame, thickest in the lower corners
 if(uOpen<.5){ vec2 pn=vec2(fract(u.x*2.),u.y<.58?u.y/.58:(u.y-.58)/.42); vec2 e2=min(pn,1.-pn); float e=min(e2.x,e2.y*1.2), cor=length(e2), n=nz(vec3(u*5.,.3)).r, ang=atan(e2.y,e2.x); vec2 w=u*vec2(30.,44.)+vec2(nz(vec3(u*9.,.7)).r,nz(vec3(u*9.,1.9)).r)*9.; float need=pow(1.-abs(sin(w.x+w.y*.7)),5.)+pow(1.-abs(sin(w.x*.8-w.y)),5.)*.8+pow(1.-abs(sin(ang*13.+n*7.)),6.)*.7; float edge=smoothstep(-(.17+.20*n),-.0,-e)+smoothstep(-.42,-.05,-cor)*(.55+.35*step(u.y,.5)); edge=clamp(edge,0.,1.); float fr=edge*(.34+.66*need); c=mix(c,vec3(.40,.53,.70)*(.65+.5*n),clamp(fr,0.,.92)); c+=vec3(.5,.6,.7)*pow(nz(vec3(u*60.,.5)).r,14.)*edge*2.; }
 o=vec4(c*uWinK,1.); }`;var Fe=(s,t=1)=>{let e=new Kt(s);return new F(e.r*t,e.g*t,e.b*t)},Gp=new F(.8,.86,.5).normalize(),Sl=class{constructor(t,e=!1){x(this,"r");x(this,"u");x(this,"w",2);x(this,"h",2);x(this,"dpr",1);x(this,"low",!1);x(this,"cam",new ni(24,1,.5,40));x(this,"shRT");x(this,"shCam",new Rr(-1.12,1.12,1.12,-1.12,.5,6));x(this,"depthMat");x(this,"inRT");x(this,"outRT");x(this,"bgRT");x(this,"bgTmp");x(this,"roomRT");x(this,"quad");x(this,"qs",new Dn);x(this,"qc",new Hs);x(this,"post");x(this,"mixer");x(this,"blur");x(this,"disc");x(this,"samples",4);this.r=new xl({canvas:t,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:e}),this.r.outputColorSpace=zs,this.r.toneMapping=Ji,this.r.autoClear=!1,this.r.info.autoReset=!1;let i=64,n=new Uint8Array(i*i*i*4),r=16,a=(m,g,v,p)=>{let d=I=>(I%r+r)%r,y=Math.floor(m),M=Math.floor(g),b=Math.floor(v),E=I=>I*I*(3-2*I),w=E(m-y),_=E(g-M),S=E(v-b),C=(I,U,D)=>wu(d(y+I)*7+p*101+3,d(M+U)*13+p*57,d(b+D)*11+p),R=(I,U,D)=>I+(U-I)*D;return R(R(R(C(0,0,0),C(1,0,0),w),R(C(0,1,0),C(1,1,0),w),_),R(R(C(0,0,1),C(1,0,1),w),R(C(0,1,1),C(1,1,1),w),_),S)};for(let m=0;m<i;m++)for(let g=0;g<i;g++)for(let v=0;v<i;v++)for(let p=0;p<4;p++)n[(v+i*(g+i*m))*4+p]=255*a(v*r/i,g*r/i,m*r/i,p+1);let o=new gs(n,i,i,i);o.format=Fi,o.wrapS=o.wrapT=o.wrapR=Mr,o.minFilter=o.magFilter=ke,o.unpackAlignment=1,o.needsUpdate=!0;let h=new pn(1024,1024,Ni);h.compareFunction=Fa,h.minFilter=h.magFilter=ke,this.shRT=new Ce(1024,1024,{depthTexture:h,depthBuffer:!0}),this.r.initRenderTarget(this.shRT),this.r.setRenderTarget(this.shRT),this.r.clear(!0,!0,!1),this.r.setRenderTarget(null),this.shCam.position.copy(Gp).multiplyScalar(3),this.shCam.lookAt(0,0,0),this.shCam.updateMatrixWorld();let l=()=>new Jt,c=()=>new F;this.u={uKeyDir:{value:Gp},uKeyCol:{value:c()},uSkyCol:{value:c()},uGndCol:{value:c()},uEye:{value:c()},uShadowM:{value:new xe},uShadow:{value:h},uNoise:{value:o},uTime:{value:0},uLamp:{value:[l(),l(),l(),l()]},uGlow:{value:[l(),l(),l(),l()]},uWater:{value:new Jt(0,1,0,-9)},uWaterCol:{value:c()},uWaterOn:{value:0},uPt:{value:[l(),l()]},uPtCol:{value:[c(),c()]},uSdf:{value:null},uToLocal:{value:new zt},uDim:{value:1},uMist:{value:l()},uScalePos:{value:1.6},uWin:{value:1},uLampOn:{value:1},uSeeA:{value:l()},uKeep:{value:0},uSeeB:{value:l()}},this.depthMat=new fe({glslVersion:ki,vertexShader:Ep,fragmentShader:Ap,uniforms:{uScalePos:this.u.uScalePos,uToLocal:this.u.uToLocal,uGate:{value:[new Jt(0,0,0,9),new Jt(0,0,0,9)]}},side:_i,colorWrite:!1});let u={type:Je,depthBuffer:!1};this.bgRT=new Ce(320,180,u),this.bgTmp=new Ce(320,180,u);let f=(m,g)=>new fe({glslVersion:ki,vertexShader:Np,fragmentShader:m,uniforms:g,depthTest:!1,depthWrite:!1});this.post=f(Up,{uTex:{value:null},uTime:this.u.uTime,uFade:{value:1},uAspect:{value:1},uWarm:{value:.5},uPxl:{value:new Nt}}),this.mixer=f(zp,{uA:{value:null},uB:{value:null},uK:{value:0},uRoll:{value:0},uAsp:{value:1},uD:{value:1}}),this.blur=f(Op,{uTex:{value:null},uDir:{value:new Nt}}),this.disc=f(Bp,{uTex:{value:null},uR:{value:new Nt}}),this.quad=new le(new Ii(2,2),this.post),this.quad.frustumCulled=!1,this.qs.add(this.quad),this.size(2,2,1)}size(t,e,i){this.w=Math.max(2,Math.round(t*i)),this.h=Math.max(2,Math.round(e*i)),this.dpr=i,this.r.setPixelRatio(1),this.r.setSize(this.w,this.h,!1);for(let h of[this.inRT,this.outRT,this.roomRT])h?.dispose();let n={type:Je,samples:this.samples,depthBuffer:!0,stencilBuffer:!1};this.inRT=new Ce(this.w,this.h,n),this.outRT=new Ce(this.w,this.h,n),this.roomRT=new Ce(this.w,this.h,n);let r=this.w/this.h,a=r>1?384:Math.round(384*r),o=Math.round(a/r);this.bgRT.setSize(a,o),this.bgTmp.setSize(a,o),this.cam.aspect=r,this.cam.updateProjectionMatrix()}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.qs,this.qc)}soften(t,e=1){let i=this.w/this.h;this.disc.uniforms.uTex.value=t,this.disc.uniforms.uR.value.set(.032*e/Math.max(i,1),.032*e*Math.min(i,1)),this.pass(this.disc,this.bgTmp),this.disc.uniforms.uTex.value=this.bgTmp.texture,this.disc.uniforms.uR.value.multiplyScalar(.45),this.pass(this.disc,this.bgRT)}shadows(t,e,i){let n=t;if(this.shCam.layers.set(1),n.overrideMaterial=this.depthMat,this.r.setRenderTarget(this.shRT),this.r.clear(!0,!0,!1),!i)this.r.render(n,this.shCam);else{let r=e.map(l=>l.visible),a=this.depthMat.uniforms.uGate,o=a.value;e.forEach(l=>l.visible=!1),this.r.render(n,this.shCam);let h=[];n.traverse(l=>{l.isMesh&&l.visible&&l.layers.isEnabled(1)&&h.push(l)}),h.forEach(l=>l.layers.disable(1)),e.forEach((l,c)=>l.visible=r[c]),a.value=i,this.depthMat.uniformsNeedUpdate=!0,this.r.render(n,this.shCam),a.value=o,this.depthMat.uniformsNeedUpdate=!0,h.forEach(l=>l.layers.enable(1))}n.overrideMaterial=null,this.u.uShadowM.value.multiplyMatrices(this.shCam.projectionMatrix,this.shCam.matrixWorldInverse)}backdrop(t,e,i,n=0){let r=this.mixer.uniforms;r.uRoll.value=n,r.uAsp.value=this.w/this.h,r.uA.value=t??this.bgRT.texture,r.uB.value=this.bgRT.texture,r.uK.value=t?e:1,r.uD.value=i,this.quad.material=this.mixer,this.r.render(this.qs,this.qc)}present(t){this.post.uniforms.uTex.value=t,this.post.uniforms.uAspect.value=this.w/this.h,this.pass(this.post,null)}};var Eu=new Map,Py=s=>new Promise((t,e)=>{if(window.__D?.[s])return t();let i=document.createElement("script");i.src=`data/${s}.js`,i.onload=()=>t(),i.onerror=()=>e(new Error("missing "+s)),document.head.appendChild(i)}),wl=s=>{let t=Eu.get(s);return t||(t=Py(s).then(async()=>{let e=window.__D[s],i=atob(e.b),n=new Uint8Array(i.length);for(let a=0;a<i.length;a++)n[a]=i.charCodeAt(a);delete window.__D[s];let r=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return{...e.h,buf:r}}),Eu.set(s,t),t.catch(()=>Eu.delete(s))),t},Au=new Map;function Wa(s,t,e,i){let n=i+t.name+(e?"#":""),r=Au.get(n);if(r)return r;let a=new $e,o=s.buf,h=t.n,l=Au.get(i+t.name+(e?"":"#")),c=(m,g)=>a.setAttribute(m,l?l.getAttribute(m):g());c("aPos",()=>new _e(new Int16Array(o,t.P,h*4),4,!0)),c("aNor",()=>new _e(new Int8Array(o,t.R,h*4),4,!0)),c("aCol",()=>new _e(new Uint8Array(o,t.C,h*4),4,!0)),c("aFx",()=>new _e(new Uint8Array(o,t.F,h*4),4,!0)),c("aLit",()=>new _e(new Uint8Array(o,t.L,h*4),4,!0));let u=e?t.nj:t.ni,f=e?t.J:t.I;return a.setIndex(new _e(t.big?new Uint32Array(o,f,u):new Uint16Array(o,f,u),1)),a.boundingSphere=new Kn(new F,2),Au.set(n,a),a}var Iy=[new Jt(0,0,0,9),new Jt(0,0,0,9)],Ly=Array.from({length:7},()=>new F),Wp=new ba(1,24),Ru=null,Dy=()=>{if(Ru)return Ru;let s=new Ma(1,72,0,Math.PI*2),t=new Sa(0,1,72,24);return s.dispose(),t.rotateX(-Math.PI/2),Ru=t},Tl=class{constructor(t,e,i,n,r,a){x(this,"inside",new Dn);x(this,"outside",new Dn);x(this,"root",new Cn);x(this,"foot",new Cn);x(this,"parts",{});x(this,"mat");x(this,"heroMat");x(this,"footMat");x(this,"leadMat");x(this,"wholeMat");x(this,"ghosts",[]);x(this,"lead","");x(this,"glass");x(this,"star");x(this,"surf",null);x(this,"points",null);x(this,"halos",{});x(this,"sky");x(this,"mood");x(this,"st");x(this,"grid",null);x(this,"sdfTex",null);x(this,"waterH",-9);x(this,"lampK",[1,1,1,1]);x(this,"gates",null);x(this,"road",null);x(this,"boxes",{});x(this,"cells",null);x(this,"time",0);x(this,"trail",null);this.st=t,this.mood=r;let o={glslVersion:ki},h=v=>new fe({...o,vertexShader:Ml,fragmentShader:bl,defines:a.ptShadow?{PTSHADOW:1}:{},uniforms:{...t.u,uTint:{value:new F},uSelf:{value:0},uTrail:{value:null},uTrailOn:{value:0},uGrain:{value:1},uMelt:{value:0},uCut:{value:1},uGate:{value:Iy},uWay:{value:Ly},uWayK:{value:new Nt(0,0)},uSnowCover:{value:new Jt},uScalePos:{value:1.6}},side:Nn}).also(p=>{let d=new Kt().setStyle(v,gn);p.uniforms.uTint.value.set(d.r,d.g,d.b)});this.mat=h(r.band),this.heroMat=h(r.band);for(let v of[this.mat,this.heroMat])v.uniforms.uTint.value.x=-1;this.heroMat.uniforms.uSelf.value=.1,this.footMat=h(r.band),this.leadMat=h(r.band),this.leadMat.uniforms={...this.heroMat.uniforms,uSelf:{value:.1},uCut:{value:0}},this.wholeMat=h(r.band),this.wholeMat.uniforms={...this.heroMat.uniforms,uCut:{value:0}},this.inside.add(this.root),this.outside.add(this.foot);for(let v of i.meshes){let p=new le(Wa(i,v,!!a.lod,e),v.dyn?this.heroMat:this.mat);p.frustumCulled=!1,p.layers.enable(1),this.root.add(p),this.parts[v.name]=p}if(i.grid){this.grid=new Uint8Array(i.buf,i.grid.o,i.grid.n**3);let v=new gs(this.grid,i.grid.n,i.grid.n,i.grid.n);v.format=Dr,v.minFilter=v.magFilter=ke,v.unpackAlignment=1,v.needsUpdate=!0,this.sdfTex=v}if(this.sky=new le(Wp,new fe({...o,vertexShader:Rp,fragmentShader:Cp,uniforms:{...t.u,uTop:{value:Fe(r.top)},uLow:{value:Fe(r.low)},uAlpha:{value:r.air??.8},uStars:{value:r.stars??0}},side:si,depthWrite:!1})),this.sky.scale.setScalar(.975),this.sky.renderOrder=-1,this.root.add(this.sky),a.snow){let v=new $e;v.setAttribute("position",new _e(a.snow.p,3).setUsage(eu)),v.setAttribute("aSeed",new _e(a.snow.seed,1)),this.points=new ga(v,new fe({...o,vertexShader:Pp,fragmentShader:Ip,uniforms:{...t.u,uPx:{value:1},uMaxPx:{value:40},uFlakes:{value:1}},transparent:!0,depthWrite:!1})),this.points.frustumCulled=!1,this.points.renderOrder=5,this.root.add(this.points)}a.waterH!==void 0&&(this.waterH=a.waterH,this.surf=new le(Dy(),new fe({...o,vertexShader:Lp,fragmentShader:Dp,uniforms:{...t.u,uRough:{value:0},uIce:{value:0},uIceO:{value:new F},uCrack:{value:0}},transparent:!0,depthWrite:!1,side:_i})),this.surf.frustumCulled=!1,this.surf.renderOrder=3,this.inside.add(this.surf));let l=n.meshes[0],c=new le(Wa(n,l,!!a.lod,"base"),this.footMat);c.frustumCulled=!1,this.foot.add(c);let u=a.year??0,f=new wa(.021,14,10),m=new Tr,g=Fy(f,u);if(g){let v=new le(g,this.footMat);v.frustumCulled=!1,this.foot.add(v)}if(this.star=new le(ky(),this.footMat),this.star.frustumCulled=!1,this.star.visible=!!a.star,this.foot.add(this.star),!a.lod){let v=[this.mat,this.heroMat,this.footMat].map(p=>[!1,!0].map(d=>{let y=p.clone();return y.uniforms={...p.uniforms,uCut:{value:2}},y.transparent=!0,y.colorWrite=d,y.depthWrite=!d,y}));for(let[p,d]of[[Object.values(this.parts),-1],[this.foot.children.slice(),2]])for(let y of p)for(let M of[0,1]){let b=new le(y.geometry,v[d<0?y.material===this.mat?0:1:d][M]);b.frustumCulled=!1,b.renderOrder=.1+M*.1,b.visible=!1,y.add(b),this.ghosts.push(b)}}this.glass=new le(Wp,new fe({...o,vertexShader:Fp,fragmentShader:kp,uniforms:{uIn:{value:null},uBg:{value:null},uNoise:t.u.uNoise,uEye:t.u.uEye,uSeeA:t.u.uSeeA,uSeeB:t.u.uSeeB,uKeep:t.u.uKeep,uCtr:{value:new F},uScrC:{value:new Nt},uScrR:{value:new Nt},uToLocal:t.u.uToLocal,uWin:t.u.uWin,uLampOn:t.u.uLampOn,uLive:{value:1},uBack:{value:1},uKeyCol:t.u.uKeyCol}})),this.glass.scale.setScalar(1.006),this.outside.add(this.glass)}halo(t,e,i,n,r=this.root){let a=new le(new Ii(1,1),new fe({glslVersion:ki,vertexShader:Ha,fragmentShader:Ga,uniforms:{uSize:{value:n},uCol:{value:Fe(e,i)}},transparent:!0,depthWrite:!1,depthTest:!1,blending:mn,blendSrc:Mi,blendDst:Mi,blendEquation:Jn}));return a.renderOrder=6,a.frustumCulled=!1,a.userData.c=Fe(e,i),r.add(a),this.halos[t]=a,a}setHalo(t,e){let i=this.halos[t];i.material.uniforms.uCol.value.copy(i.userData.c).multiplyScalar(e),i.visible=e>.001}see(t,e,i,n,r){let a=this.st.u,o=t.join();if(a.uSeeA.value.set(...e,n),a.uSeeB.value.set(...i,r),a.uKeep.value=1,this.leadMat.uniforms.uSelf.value=.1+.16*r,o!==this.lead){this.lead=o;for(let h in this.parts)this.parts[h].material!==this.mat&&(this.parts[h].material=t.includes(h)?this.leadMat:/^(red|maker|arm|hat)/.test(h)?this.wholeMat:this.heroMat)}for(let h of this.ghosts){let l=h.parent.material;h.visible=r>0&&l!==this.leadMat&&l!==this.wholeMat}}gate(t){this.gates||(this.gates=t.map(e=>new Jt(...e)),this.heroMat.uniforms.uGate.value=this.gates)}way(t,e,i){let n=this.mat.uniforms;if(!this.road){this.road=t.map(r=>new F(...r));for(let r of[this.mat,this.heroMat,this.leadMat])r.uniforms.uWay.value=this.road}for(let r of[this.mat,this.heroMat,this.leadMat])r.uniforms.uWayK.value.set(e,i)}thin(t,e,i){let n=this.cells;if(!n){n=this.cells=new Uint8Array(72**3);for(let h in this.parts){if(this.parts[h].material!==this.mat)continue;let l=this.parts[h].geometry.getAttribute("aPos"),c=this.parts[h].geometry.getAttribute("aNor");for(let u=0;u<l.count;u++){if(c.getY(u)>.8)continue;let[f,m,g]=[l.getX(u),l.getY(u),l.getZ(u)].map(v=>Math.floor((v*1.6+1)*36));f>=0&&m>=0&&g>=0&&f<72&&m<72&&g<72&&(n[f+72*(m+72*g)]=1)}}}let r=Math.floor((t+1)*36),a=Math.floor((e+1)*36),o=Math.floor((i+1)*36);return r>=0&&a>=0&&o>=0&&r<72&&a<72&&o<72&&n[r+72*(a+72*o)]>0}blocks(t,e,i){for(let n in this.parts){let r=this.parts[n];if(r.material===this.mat||!r.visible||i.includes(n))continue;let a=this.boxes[n]??=Ny(r.geometry),o=r.quaternion.clone().invert(),h=new F(...t).sub(r.position).applyQuaternion(o).divide(r.scale),l=new F(...e).sub(r.position).applyQuaternion(o).divide(r.scale).sub(h),c=0,u=1;for(let f=0;f<3;f++){let m=h.getComponent(f),g=l.getComponent(f)||1e-9,v=(a[f]-m)/g,p=(a[f+3]-m)/g;c=Math.max(c,Math.min(v,p)),u=Math.min(u,Math.max(v,p))}if(c<u)return!0}return!1}relight(){let t=this.st.u,e=this.mood,i=this.time;for(let n=0;n<4;n++){let r=(e.lamps??[["#ffb35c",1.5]])[n]??["#ffb35c",0],a=Fe(r[0]),o=.94+.06*Math.sin(i*7.3+n*2)*Math.sin(i*3.1+n);t.uLamp.value[n].set(a.x,a.y,a.z,r[1]*this.lampK[n]*o),t.uGlow.value[n].set(a.x*1.75+.1,a.y*1.75+.1,a.z*1.5+.08,Math.max(this.lampK[n],0)*o)}}light(t,e=[0,0],i=0){let n=this.st.u,r=this.mood;n.uKeyCol.value.copy(Fe(r.key,r.keyI)),n.uSkyCol.value.copy(Fe(r.sky,r.skyI)),n.uGndCol.value.copy(Fe(r.gnd,r.gndI)),n.uSdf.value=this.sdfTex,n.uDim.value=r.dim??1,n.uTime.value=i;let a=r.mist;if(a){let o=Fe(a[0]);n.uMist.value.set(o.x,o.y,o.z,a[1])}else n.uMist.value.set(0,0,0,0);this.time=i,this.relight(),this.root.quaternion.set(...t),this.foot.quaternion.set(...t),n.uToLocal.value.setFromMatrix4(new xe().makeRotationFromQuaternion(new Ki(-t[0],-t[1],-t[2],t[3])));for(let o of n.uPt.value)o.w=0;if(n.uSeeB.value.w=n.uKeep.value=0,this.surf){let o=new F(-e[0],1,-e[1]).normalize();this.setPlane(o,this.waterH),n.uWaterCol.value.copy(Fe(r.water??"#2f6d80")),this.surf.material.uniforms.uRough.value=Math.min(1,Math.hypot(e[0],e[1])*9+.12)}else n.uWaterOn.value=0}setTrail(t,e,i){this.trail||(this.trail=new Er(t,e,e,Dr),this.trail.minFilter=this.trail.magFilter=ke,this.trail.unpackAlignment=1,this.mat.uniforms.uTrail.value=this.trail,this.mat.uniforms.uTrailOn.value=1,i=!0),i&&(this.trail.needsUpdate=!0)}setPlaneN(t,e){this.setPlane(new F(...t).normalize(),e)}setPlane(t,e){let i=this.surf;i.visible=!0,i.position.copy(t).multiplyScalar(e),i.quaternion.setFromUnitVectors(new F(0,1,0),t);let n=Math.sqrt(Math.max(.985*.985-e*e,0));i.scale.set(n,1,n),this.st.u.uWater.value.set(t.x,t.y,t.z,e),this.st.u.uWaterOn.value=1}pose(t){for(let e in t){let i=this.parts[e],n=t[e];i&&(i.position.set(...n.p),i.quaternion.set(...n.q),i.scale.setScalar(n.s??1),n.sy&&(i.scale.y=n.sy),i.visible=n.v!==!1)}}draw(t,e,i,n=new F,r=1,a=this.st.cam,o=this.st.inRT){let h=this.st,l=h.r;this.inside.updateMatrixWorld(!0),h.shadows(this.inside,this.gates?Object.values(this.parts).filter(d=>d.material!==this.mat):void 0,this.gates);let c=a.position.clone();a.position.sub(n).divideScalar(r),a.updateMatrixWorld(),h.u.uEye.value.copy(a.position),this.points&&(this.points.geometry.attributes.position.needsUpdate=!0,this.points.material.uniforms.uPx.value=o.height/Math.tan(a.fov*Math.PI/360),this.points.material.uniforms.uMaxPx.value=40),l.setRenderTarget(o),l.setClearColor(0,0),l.clear(!0,!0,!1),a.layers.set(0),l.render(this.inside,a);let u=this.glass.material.uniforms;u.uIn.value=o.texture,u.uBg.value=e;let f=new F(0,0,0).project(a),m=a.position.length(),g=1.006/Math.sqrt(m*m-1.006*1.006)/Math.tan(a.fov*Math.PI/360)*.5;u.uScrC.value.set(f.x*.5+.5,f.y*.5+.5),u.uScrR.value.set(g/a.aspect,g),l.setRenderTarget(t),i(l);let v=h.u.uWaterOn.value,p=h.u.uMist.value.w;h.u.uWaterOn.value=0,h.u.uMist.value.w=0,l.render(this.outside,a),h.u.uWaterOn.value=v,h.u.uMist.value.w=p,a.position.copy(c),a.updateMatrixWorld()}dispose(){this.points?.geometry.dispose(),this.sdfTex?.dispose();for(let t of[this.inside,this.outside])t.traverse(e=>{e.material?.dispose?.()})}},Ny=s=>{let t=s.getAttribute("aPos"),e=[9,9,9,-9,-9,-9];for(let i=0;i<t.count;i++)for(let n=0;n<3;n++){let r=t.getComponent(i,n)*1.6;r<e[n]&&(e[n]=r),r>e[n+3]&&(e[n+3]=r)}return e};function Fy(s,t){if(!t)return null;let e=s.getAttribute("position"),i=s.index,n=e.count,r=new Int16Array(n*t*4),a=new Int8Array(n*t*4),o=new Uint8Array(n*t*4),h=new Uint8Array(n*t*4),l=new Uint8Array(n*t*4),c=[];for(let f=0;f<t;f++){let m=(f-(t-1)/2)*.135,g=Math.sin(m)*.9,v=Math.cos(m)*.9;for(let p=0;p<n;p++){let d=(f*n+p)*4,y=e.getX(p),M=e.getY(p),b=e.getZ(p),E=Math.hypot(y,M,b);r.set([(g+y)/1.6*32767,(-.985+M)/1.6*32767,(v+b)/1.6*32767,0],d),a.set([y/E*127,M/E*127,b/E*127,0],d),o.set([214,164,74,2],d),h.set([235,150,0,0],d)}for(let p=0;p<i.count;p++)c.push(i.getX(p)+f*n)}let u=new $e;return u.setAttribute("aPos",new _e(r,4,!0)),u.setAttribute("aNor",new _e(a,4,!0)),u.setAttribute("aCol",new _e(o,4,!0)),u.setAttribute("aFx",new _e(h,4,!0)),u.setAttribute("aLit",new _e(l,4,!0)),u.setIndex(c),u}var Cu=null;function ky(){if(Cu)return Cu;let s=l=>{let c=l*Math.PI/5,u=l%2?.034:.082,f=Math.sin(c)*u;return[f,-.7+Math.cos(c)*u,Math.sqrt(.872**2-f*f)+.002]},t=[0,-.7,.908],e=[],i=[],n=[];for(let l=0;l<10;l++){let c=t,u=s(l+1),f=s(l),m=[u[0]-c[0],u[1]-c[1],u[2]-c[2]],g=[f[0]-c[0],f[1]-c[1],f[2]-c[2]],v=[m[1]*g[2]-m[2]*g[1],m[2]*g[0]-m[0]*g[2],m[0]*g[1]-m[1]*g[0]],p=Math.hypot(...v)*(v[2]<0?-1:1);for(let d of[c,f,u])e.push(d[0]/1.6*32767,d[1]/1.6*32767,d[2]/1.6*32767,0),i.push(v[0]/p*127,v[1]/p*127,v[2]/p*127,0),n.push(n.length)}let r=n.length,a=l=>new Uint8Array(Array.from({length:r},()=>l).flat()),o=new $e,h=(l,c)=>o.setAttribute(l,new _e(c,4,!0));return h("aPos",new Int16Array(e)),h("aNor",new Int8Array(i)),h("aCol",a([236,186,84,2])),h("aFx",a([245,120,0,0])),h("aLit",new Uint8Array(r*4)),o.setIndex(n),Cu=o}fe.prototype.also=function(s){return s(this),this};var qp={cx:.36,shelves:[{y:.98,w:4.14},{y:.02,w:3.4}],bench:-1.02,benchW:7.5,benchX:-.55,wall:[12.4,7],door:[4.35,-1.3,-.42],window:[-2.56,.74,-.42],lamp:[2.76,-1.02,0]},$p={cx:0,shelves:[{y:1.86,w:2.62},{y:.92,w:2.62},{y:-.02,w:2.62}],bench:-1,benchW:4,benchX:-.3,wall:[9,7.4],door:[2.75,-1.3,-.42],lamp:[1.22,-1,0]},Pu=1.16,Iu=2.1;var Uy="precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D uTex; uniform vec3 uLit; void main(){ float a=texture(uTex,vUv).r*.85; o=vec4(uLit*a,a); }";function Lu(s,t,e,i){let n=document.createElement("canvas");n.width=s,n.height=t;let r=n.getContext("2d"),a=$s(e);r.fillStyle="#000",r.fillRect(0,0,s,t),r.lineCap=r.lineJoin="round",i((l,c=3,u=1)=>{for(let f=0;f<3;f++){r.beginPath();let m=(a()-.5)*c*.9,g=(a()-.5)*c*.9;l.forEach(([v,p],d)=>{let y=v+m+(a()-.5)*1.4,M=p+g+(a()-.5)*1.4;d?r.lineTo(y,M):r.moveTo(y,M)}),r.strokeStyle=`rgba(255,255,255,${.4*u})`,r.lineWidth=c*(.5+a()*.5),r.stroke()}});let o=r.getImageData(0,0,s,t);for(let l=0;l<o.data.length;l+=4)o.data[l]*=.45+.55*a();r.putImageData(o,0,0);let h=new va(n);return h.generateMipmaps=!0,h.minFilter=jn,h.anisotropy=4,h}var Ts=(s,t,e,i,n,r,a=40)=>Array.from({length:a+1},(o,h)=>{let l=n+(r-n)*h/a;return[s+Math.cos(l)*e,t+Math.sin(l)*i]}),Oy=()=>Lu(512,512,5,s=>{s(Ts(256,210,150,150,0,6.5,70),4),s(Ts(256,210,143,143,2,5),2,.5),s([[150,318],[138,420],[374,420],[362,318]],4),s([[132,384],[380,384]],2.5),s(Ts(256,318,106,14,0,3.14),3),s(Ts(256,440,170,34,.35,2.7),4),s([[92,440],[100,462],[124,452]],4),s([[256,20],[256,490]],1.6,.5),s([[186,30],[326,400]],1.6,.5),s(Ts(256,210,185,185,-1.95,-1.58,12),3),s([[256,25],[240,17],[242,36]],3),s([[120,262],[170,246],[230,258],[300,238],[392,250]],3),s([[276,244],[276,200],[306,172],[336,198],[336,243]],3),s([[298,242],[298,218],[314,218],[314,242]],2),s([[190,250],[198,222],[210,222],[216,252]],2.6),s(Ts(204,213,8,8,0,6.3,14),2.6),s([[156,246],[156,196]],2);for(let t of[204,220,236])s([[156-(t-190)*.5,t],[156,t-14],[156+(t-190)*.5,t]],2);for(let t=0;t<9;t++)s([[430,90+t*30],[t%2?442:450,90+t*30]],2);s([[430,80],[430,340]],2),s([[424,60],[430,78],[438,60]],2)}),By=()=>Lu(512,200,9,s=>{for(let t of[40,280]){for(let e=0;e<4;e++)s([[t+e*38+6,36],[t+e*38,160]],6);s([[t-22,140],[t+138,58]],6)}}),zy=()=>Lu(256,768,3,s=>{let t=[700,640,585,520,462,398,350],e=[712,662,596,536,470,418,376];t.forEach((i,n)=>{s([[28,i],[104,i-2]],5);for(let r=0;r<=n;r++)s([[14+r%4*7,i+18+Math.floor(r/4)*12],[14+r%4*7,i+26+Math.floor(r/4)*12]],2.5,.8)}),e.forEach(i=>s([[148,i],[222,i+1]],5)),s([[126,740],[126,300]],2,.6),s([[44,332],[66,292],[92,330]],4),s(Ts(67,296,7,7,0,6.3,12),4),s(Ts(186,340,20,18,3.1,6.3,16),4),s([[166,342],[160,366]],4),s([[206,342],[212,366]],4)});function Xp(s,t){return s.map(e=>{let i=new le(new Ii(e.w,e.h),new fe({glslVersion:ki,vertexShader:Xs,fragmentShader:Uy,uniforms:{uTex:{value:{drawing:Oy,tally:By,heights:zy}[e.what]()},uLit:{value:new F}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,blending:mn,blendSrc:Mi,blendDst:bs}));return i.position.set(e.at[0],e.at[1],t),i.rotation.z=e.tilt??0,i.renderOrder=1,i})}var Yp=(s,t=1,e=!1)=>e?[t*.031*s/.15,.06*s/.15,.058*s/.15]:[t*.062*s/.15,.06*s/.15,.016*s/.15];var Bi=.2,Vy=wn.maker==="parent"?.195:.185,Ys={glslVersion:ki},El=class{constructor(t,e,i,n,r=320){x(this,"scene",new Dn);x(this,"slots",[]);x(this,"L");x(this,"st");x(this,"lamp",1);x(this,"win",1);x(this,"door",0);x(this,"storm",0);x(this,"mat");x(this,"night",null);x(this,"halo");x(this,"cat",[]);x(this,"doll",{});x(this,"dyn",{});x(this,"porch");x(this,"glow");x(this,"swing",0);x(this,"pan",0);x(this,"guest",{p:new F,yaw:0,rock:0,hop:0,on:!1});x(this,"down",0);x(this,"spot",null);x(this,"host",{p:new F,yaw:0,rock:0,hop:0,on:!1});x(this,"painted",!1);x(this,"carry",!1);x(this,"near",0);x(this,"tileBig");x(this,"tileIn");x(this,"wide");x(this,"look",new F);x(this,"dist",8);x(this,"tcam",new ni(20,1,.5,60));x(this,"chalk",[]);this.st=t,this.wide=i,this.L=i?qp:$p;let a=this.L;this.mat=new fe({...Ys,vertexShader:Ml,fragmentShader:bl,uniforms:{...t.u,uTint:{value:new F(-1,0,0)},uSelf:{value:0},uTrail:{value:null},uTrailOn:{value:0},uGrain:{value:.36},uMelt:{value:0},uSnowCover:{value:new Jt},uScalePos:{value:6.4}}});for(let p of e.meshes){let d=new le(Wa(e,p,!1,i?"roomw":"roomt"),this.mat);d.frustumCulled=!1,this.scene.add(d),p.name.startsWith("roomcat")&&this.cat.push(d),p.name.startsWith("doll")&&(this.doll[p.name]=d),["doorleaf","guest","host","glan","gbag"].includes(p.name)&&(this.dyn[p.name]=d)}let o=i?1.98:1.02,h=i?.78:.92;this.cat[0].position.set(o,a.bench,h),this.cat[1].position.set(o-.17,a.bench+.128,h+.1);for(let p of this.cat)p.rotation.y=-.35;this.cat[1].rotation.set(.35,-.2,.3),this.tileIn=new Ce(r,r,{type:Je,samples:4}),this.tileBig=new Ce(r*2.2,r*2.2,{type:Je,samples:4});let l=new Ii(1,1),c=[];if(i){for(let p=0;p<5;p++)c.push([a.cx+(p-2)*.79,a.shelves[0].y,-.03]);for(let p=0;p<4;p++)c.push([a.cx+(p-1.5)*.82,a.shelves[1].y,-.03]);c.push([.2,a.bench,.42])}else{for(let p=0;p<3;p++)for(let d=0;d<3;d++)c.push([(d-1)*.8,a.shelves[p].y,-.03]);c.push([-.12,a.bench,.35])}let u=(p,d,y,M,b,E,w)=>{let _=new le(l,new fe({...Ys,vertexShader:Xs,fragmentShader:Hp,uniforms:{uK:{value:w},uCol:{value:new F(0,0,0)}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,blending:mn,blendSrc:Mi,blendDst:bs}));return _.position.set(p,d,y),_.scale.set(M,b,1),E&&(_.rotation.x=-Math.PI/2),_.renderOrder=1,this.scene.add(_),_};for(let p=0;p<n;p++){let[d,y,M]=c[p],b=new F(d,y+1.13*.31,M),E=new Ce(p===9?r*2.2:r,p===9?r*2.2:r,{type:Je,samples:4}),w=new le(l,new fe({...Ys,vertexShader:Xs,fragmentShader:Vp,uniforms:{uTex:{value:E.texture},uK:{value:1}},transparent:!0,blending:mn,blendSrc:Mi,blendDst:bs}));w.renderOrder=2,w.scale.setScalar(2.32*.31),this.scene.add(w),this.slots.push({pos:b,quad:w,rt:E,blobs:[u(d-.03,y+.006,M+.02,.88,.72,!0,.82),...p<9?[u(d-.14,y+.3,-.405,.86,.96,!1,.5)]:[]]})}for(let p of Xp(i?[{what:"drawing",at:[2.84,.72],w:.66,h:.66,tilt:-.03},{what:"tally",at:[-1.56,-.34],w:.46,h:.18,tilt:.04},{what:"heights",at:[3.36,-.1],w:.46,h:1.38}]:[{what:"drawing",at:[.42,3.1],w:.72,h:.72,tilt:-.03},{what:"tally",at:[-.72,3.06],w:.56,h:.22,tilt:.04},{what:"heights",at:[1.78,-.1],w:.46,h:1.38}],-.414))this.scene.add(p),this.chalk.push(p);if(a.window){let[p,d,y]=a.window;this.night=new fe({...Ys,vertexShader:Xs,fragmentShader:Tu,uniforms:{uTime:t.u.uTime,uNoise:t.u.uNoise,uWinK:{value:1},uStorm:{value:0},uOpen:{value:0},uPan:{value:new Nt}}});let M=new le(l,this.night);M.scale.set(1.02,1.52,1),M.position.set(p,d,y+.025),this.scene.add(M)}let[f,m,g]=a.door;this.porch=new fe({...Ys,vertexShader:Xs,fragmentShader:Tu,uniforms:{uTime:t.u.uTime,uNoise:t.u.uNoise,uWinK:{value:0},uStorm:{value:0},uOpen:{value:1},uPan:{value:new Nt}}});let v=new le(l,this.porch);v.scale.set(Pu+1,Iu+.5,1),v.position.set(f,m+Iu/2,g-.95),this.scene.add(v),this.glow=new le(l,new fe({...Ys,vertexShader:Ha,fragmentShader:Ga,uniforms:{uSize:{value:1.5},uCol:{value:Fe("#ff9c45",.55)}},transparent:!0,depthWrite:!1,blending:mn,blendSrc:Mi,blendDst:Mi})),this.glow.renderOrder=6,this.scene.add(this.glow),this.halo=new le(l,new fe({...Ys,vertexShader:Ha,fragmentShader:Ga,uniforms:{uSize:{value:1.9},uCol:{value:Fe("#ff9c45",.55)}},transparent:!0,depthWrite:!1,blending:mn,blendSrc:Mi,blendDst:Mi})),this.halo.position.set(a.lamp[0]-(i?.3:.2),a.bench+(i?.86:.58),a.lamp[2]-.22),i||(this.halo.material.uniforms.uSize.value=1.35),this.halo.renderOrder=6,this.scene.add(this.halo)}frame(){let t=this.st.cam,e=t.aspect,i=Math.tan(t.fov*Math.PI/360),n=this.wide?3.42:4.72,r=this.wide?6:2.86;this.dist=Math.max(n/2/i,r/2/i/e),this.look.set(0,this.wide?.33:.78,.1);let a=this.pan,o=a*a*(3-2*a),h=this.dist*(1-.16*o),l=o*(this.L.door[0]-(this.wide?Math.min(1.25,n/2*e*.45):.28)),c=this.look.y+(this.wide?-.52:-.72)*o;if(t.position.set(l,c+Math.sin(Bi)*h,this.look.z+Math.cos(Bi)*h),this.near>0){let u=this.near,f=u*u*(3-2*u),m=this.slots[9].pos,g=this.wide?1.06:Math.max(1.06,.77/e),v=g/2/i,p=this.wide?m.x-Math.min(.21*g*e,.46):m.x,d=m.y+(this.wide?0:-.105*g);t.position.lerp(new F(p,d+Math.sin(Bi)*v,m.z+Math.cos(Bi)*v),f)}t.rotation.set(-Bi,0,0),t.updateMatrixWorld();for(let u of this.slots){let f=t.position.clone().sub(u.pos);u.quad.position.copy(u.pos).add(new F(0,-.06*.31,0)),u.quad.lookAt(u.quad.position.clone().add(f)),u.quad.position.addScaledVector(f.normalize(),.31*.4),u.quad.scale.setScalar(2.32*.31*(1-.31*.4/this.dist))}}people(){let[t,e,i]=this.L.door,n=this.dyn,r=this.st.u;if(!n.doorleaf)return;n.doorleaf.position.set(t+Pu/2,e+.026,i+.148),n.doorleaf.rotation.y=this.swing*2.4,this.porch.uniforms.uWinK.value=this.swing>.001?1:0;let a=(v,p)=>.019+.026*ce(.66,.52,Math.abs(v-t))*ce(.42,.28,Math.abs(p-.22));for(let[v,p]of[["guest",this.guest],["host",this.host]]){let d=n[v];d.visible=p.on&&(v==="host"||wn.guest!=="lantern"),d.position.copy(p.p),d.position.y+=e+p.hop+a(p.p.x,p.p.z),d.rotation.set(0,p.yaw,0),d.rotateZ(p.rock)}let o=this.guest,h=n.gbag,l=n.glan,c=wn.guest==="lantern",u=wn.guest==="child"?6.2*.155:7.4*Vy,f=new F(0,1,0),m=(v,p=0)=>new F(...Yp(u,v,!0)).add(new F(0,0,p)).applyAxisAngle(new F(0,0,1),o.rock).applyAxisAngle(f,o.yaw).add(o.p).add(new F(0,a(o.p.x,o.p.z),0));if(h.visible=l.visible=this.glow.visible=o.on,!o.on)return;let g=new F;if(c)h.position.set(t+.22,e,-.3),h.rotation.set(0,.28,0),this.carry?g.set(.43,.37,.16).applyEuler(new Ln(0,this.host.yaw,0)).add(this.host.p).add(new F(0,this.host.hop,0)):g.set(t-.16,.27,-.3);else{let v=m(1),p=m(-1);if(v.y+=o.hop-.405,p.y+=o.hop-.062,this.down>0){if(!this.spot){let M=new F(0,0,.13).applyAxisAngle(f,o.yaw);this.spot={bag:m(1).add(M).setY(0),lan:m(-1).add(M.multiplyScalar(.6)).setY(.258),yaw:o.yaw}}let d=this.down,y=d*d*(3-2*d);v.lerp(this.spot.bag,y),p.lerp(this.spot.lan,y)}else this.spot=null;h.position.set(v.x,e+v.y,v.z),h.rotation.set(0,this.down>0&&this.spot?this.spot.yaw:o.yaw,0),g.copy(p)}l.position.set(g.x,g.y+e,g.z),l.rotation.set(0,o.yaw,0),this.glow.position.copy(l.position),this.glow.position.y-=.14,r.uPt.value[1].set(g.x,g.y+e-.12,g.z+.06,.62),r.uPtCol.value[1].copy(Fe("#ffab52",.6))}tileCam(t){let e=this.slots[t],i=this.st.cam.position.clone().sub(e.pos).divideScalar(.31),n=this.tcam;n.position.copy(i);let r=Math.hypot(i.x,i.y+.06,i.z);return n.fov=2*Math.atan(1.16/r)*180/Math.PI,n.near=r-3,n.far=r+3,n.up.set(0,1,0),n.lookAt(0,-.06,0),n.updateProjectionMatrix(),n.updateMatrixWorld(),n}draw(t,e){this.win=1+.9*this.near;let i=this.st,n=i.u,r=this.L,a=.97+.03*Math.sin(e*5.1)*Math.sin(e*2.3);n.uTime.value=e,n.uWaterOn.value=0,n.uMist.value.set(0,0,0,0),n.uShadowM.value.makeScale(0,0,0),n.uShadowM.value.elements[14]=5,n.uKeyCol.value.copy(Fe("#ffd2a0",.1*this.lamp+.35*this.door)),n.uSkyCol.value.copy(Fe("#5b7fb4",.26*this.win+.03)),n.uGndCol.value.copy(Fe("#5a3b30",.05+.16*this.lamp));let o=Fe("#ffb870"),h=Fe("#6f9fe0"),l=Fe("#ffc27a");n.uLamp.value[0].set(o.x,o.y,o.z,2.7*this.lamp*a),n.uLamp.value[1].set(h.x,h.y,h.z,.95*this.win),n.uLamp.value[2].set(l.x,l.y,l.z,3.4*this.door),n.uLamp.value[3].set(0,0,0,0),n.uGlow.value[0].set(2.6,1.75,.9,this.lamp*a);for(let u of n.uPt.value)u.w=0;n.uPt.value[0].set(r.lamp[0]-(this.wide?.3:.2),r.bench+(this.wide?.9:.62),r.lamp[2]+.25,.55),n.uPtCol.value[0].copy(o).multiplyScalar(.55*this.lamp*a);for(let u of[this.night,this.porch])u?.uniforms.uPan.value.set(i.cam.position.x*.6,0);this.night&&(this.night.uniforms.uWinK.value=this.win,this.night.uniforms.uStorm.value=this.storm),this.halo.material.uniforms.uCol.value.copy(Fe("#ff9c45",.42*this.lamp*a));let c=1+.014*Math.sin(e*1.5);this.cat[0].scale.set(1,c,1);for(let u of this.chalk){let f=Math.hypot(u.position.x-(r.lamp[0]-.25),u.position.y-(r.bench+.9)),m=this.lamp*a*(.1+.42/(1+f*f*.9))+.3*this.door/(1+(u.position.x-r.door[0])**2);u.material.uniforms.uLit.value.set(o.x*m+h.x*.035*this.win,o.y*m+h.y*.035*this.win,o.z*m+h.z*.035*this.win)}this.doll.dollred&&(this.doll.dollred.visible=this.painted,this.doll.dollbare.visible=!this.painted),this.people(),n.uEye.value.copy(i.cam.position),i.r.setRenderTarget(t),i.r.setClearColor(329226,1),i.r.clear(!0,!0,!1),i.cam.layers.set(0),i.r.render(this.scene,i.cam)}dispose(){for(let t of this.slots)t.rt.dispose();this.tileIn.dispose(),this.tileBig.dispose()}};var Yt=1/60,Du=(s,t)=>{let e=Math.hypot(s,t);return e>1e-6?Dt([t,0,-s],e):[0,0,0,1]},ts=Math.PI*2,ri={on:!1,look:!1},Al=.62,yn=1.18,Zp=1.31,Hy=1.35,qa=12*Math.PI/180,Br=30*Math.PI/180,Kp=(s,t,e)=>{let i=Math.hypot(s,t);if(i<1e-9)return[0,0];let n=Math.atan2(t,s),r=Math.round(n/(Math.PI/2))*Math.PI/2,a=n-r,o=r+Math.sign(a)*e(Math.abs(a));return[Math.cos(o)*i,Math.sin(o)*i]},Gy=(s,t)=>Kp(s,t,e=>e>=Br?e:e<=qa?0:(e-qa)*Br/(Br-qa)),Jp=(s,t)=>Kp(s,t,e=>e>=Br||e<.01?e:qa+e*(Br-qa)/Br),Wy=s=>Math.min(yn,1/Math.max(s,.01)),Fu=class{constructor(){x(this,"turnMax",9);x(this,"turnMin",0);x(this,"gx",0);x(this,"gz",0);x(this,"gyaw",0);x(this,"o",[0,0,0]);x(this,"held",!1);x(this,"q",[0,0,0,1]);x(this,"idle",0);x(this,"tx",0);x(this,"tz",0);x(this,"pl",null);x(this,"mode","lean");x(this,"home",0);x(this,"far",9);x(this,"rise",.55);x(this,"swing",0);x(this,"ease",0);x(this,"T",[0,0,0,1]);x(this,"p0",[0,0]);x(this,"s0",[0,0,0]);x(this,"d0",[0,0,0]);x(this,"wind",1);x(this,"lead",0);x(this,"away",!1);x(this,"back",!1);x(this,"turning",0)}take(t,e,i=!1){let n=this.gyaw;this.pose(this.q),Math.abs(this.gyaw-n)<.03&&(this.gyaw=n),this.T=this.goal,this.s0=[this.gx,this.gz,this.gyaw],this.d0=[0,0,0],this.pl=[t,e],this.p0=[t,e];let r=this.turnMin<0&&Math.hypot(this.gx,this.gz)<1.1;this.mode=Math.hypot(t,e)>=Al?i?"rim":"edge":r?"free":"lean",this.held=!0,this.idle=0}pull(t,e){let i=this.pl;if(!i)return;let n=t-i[0],r=e-i[1];if(Math.hypot(n,r)<1e-5)return;this.idle=0;let a=this.d0,o=[...a];if(this.mode==="free"){let l=t-this.p0[0],c=e-this.p0[1];if(Math.hypot(l,c)<.05)return;this.mode=Math.abs(l)>Math.abs(c)?"turn":"tip",this.p0=[t,e],this.pl=[t,e];return}if(this.mode==="edge"){let[l,c]=this.p0,u=t-l,f=e-c,m=Math.hypot(u,f),g=Math.hypot(l,c);if(m<.05)return;this.wind=ce(.75,.95,Math.abs(c*u-l*f)/m/g)*ce(-.35,-.05,c/g),this.mode="rim",this.lead=l/g,this.pl=[t,e];return}if(this.mode==="rim"){let l=Math.max(1,Math.ceil(Math.hypot(n,r)/.04)),c=this.wind;for(let u=0;u<l;u++){let f=(u+.5)/l,m=i[0]+n*f,g=i[1]+r*f,v=Math.hypot(m,g);a[0]+=(c*(g*n-m*r)/Math.max(v,Al)*Wy(v)+(1-c)*(n-this.lead*r)*yn)/l}}else if(this.mode==="turn"){let l=this.home+(this.turnMin||-this.turnMax),c=this.home+this.turnMax,u=$(this.gyaw+n*Zp,l,c);this.gyaw=u,Math.abs(n*Zp)>.002&&(this.turning=.3),this.T=this.goal,this.pl=[t,e];return}else{let[l,c]=this.mode==="tip"?[0,e-this.p0[1]]:Gy(t-this.p0[0],e-this.p0[1]);a[0]=l*yn,a[1]=-c*yn}this.pl=[t,e],[this.gx,this.gz,this.gyaw]=this.s0;let h=Math.max(1,Math.ceil(Math.hypot(a[0],a[1])/.04));for(let l=0;l<h;l++)this.lean(a[0]/h,a[1]/h);this.T=this.goal}get goal(){return Vt(Du(this.gx,this.gz),Dt([0,1,0],this.gyaw))}lean(t,e){if(Math.hypot(this.gx,this.gz)<Hy){if(this.gx+=t,this.gz=Math.max(this.gz+e,Math.min(this.gz,-this.far)),!this.lop){let r=this.gyaw-this.home;r-=Math.round(r/ts)*ts,Math.abs(r)<1&&(this.gyaw-=r*(1-Math.exp(-Math.hypot(t,e))))}return}let n=Math.hypot(t,e);n>1e-9&&this.pose(Vt(Dt([e,0,-t],n),this.goal))}get lop(){return this.turnMin<0||this.turnMax>4}pose(t){let e=Ht(t,[0,1,0]),i=Math.hypot(e[0],e[2]),n=Math.atan2(i,e[1]);i>1e-6?(this.gx=e[0]/i*n,this.gz=e[2]/i*n):e[1]>0&&(this.gx=this.gz=0);let r=Vt(Bn(Du(this.gx,this.gz)),t),a=2*Math.atan2(r[1],r[3]);this.gyaw+=a-this.gyaw-Math.round((a-this.gyaw)/ts)*ts}homing(t){if(this.swing=0,ri.look&&!this.held&&this.idle>.8){let f=Ht(this.q,[0,1,0]),m=Math.hypot(f[0],f[2]);if(m>.25&&-(f[1]*.238+f[2]*.971)>.45&&(this.away=!0),this.away){let g=Math.atan2(f[0],f[2]),v=ce(.8,1.4,this.idle);if(Math.abs(g)<1.2||m<.2)this.away=!1;else{let p=-Math.sign(g)*1.5*v*t,d=Math.cos(p),y=Math.sin(p),M=this.gx;this.gx=M*d+this.gz*y,this.gz=this.gz*d-M*y,this.gyaw+=p,this.swing=p/t;return}}}else this.away=!1;if(ri.on||this.held||this.turnMax>4){this.back=!1;return}let e=Math.hypot(this.gx,this.gz),i=this.turnMin<0,n=this.gyaw-this.home;i||(n-=Math.round(n/ts)*ts);let r=i&&n<0?-this.turnMin:this.turnMax,a=Math.abs(n)-r,o=ce(1,1.6,this.idle)*(1-ce(1.9,2.4,e));if(a<=0||o<=0||!i&&!this.back&&Math.abs(n)<1){this.back=!1;return}this.back=!0;let h=-Math.sign(n)*Math.min(a,Math.min(1.5,a*3+.1)*o*t),l=Math.cos(h),c=Math.sin(h),u=this.gx;this.gx=u*l+this.gz*c,this.gz=this.gz*l-u*c,this.gyaw+=h,this.swing=h/t}get drift(){return this.swing}get close(){return this.ease>0}drag(t,e){this.idle=0,this.lean(t,-e)}spin(t){this.gyaw+=t,this.idle=0,Math.abs(t)>.004&&(this.turning=.3)}grab(){this.held=!0}release(){this.held=!1,this.pl&&(this.o=[0,0,0]),this.pl=null}step(t){this.idle+=t,this.turning=Math.max(0,this.turning-t);let e=Math.hypot(this.gx,this.gz);if(this.homing(t),ri.on&&this.turnMax<4&&e<1.35){let d=this.turnMin<0,y=d?this.gyaw:this.gyaw-Math.round(this.gyaw/ts)*ts,M=d&&y<0?-this.turnMin:this.turnMax,b=Math.abs(y)-M;b>0&&(this.gyaw-=Math.sign(y)*b*(1-Math.exp(-t*(this.held?9:5))))}if(!this.held&&e<.16){let d=Math.exp(-t*3.2);this.gx*=d,this.gz*=d}if(this.ease=Math.max(0,this.ease-t),this.pl){this.ease=.3;let d=this.q;this.q=Si(d,this.T,1-Math.exp(-t/.014));let y=Vt(this.q,Bn(d)),M=(y[3]<0?-2:2)/t,b=1-Math.exp(-t/.04),E=this.o;for(let C=0;C<3;C++)E[C]+=($(y[C]*M,-9,9)-E[C])*b;let w=Ht(this.q,[0,1,0]),_=Math.hypot(w[0],w[2]),S=Math.atan2(_,w[1]);this.tx=_>1e-6?w[0]/_*S:0,this.tz=_>1e-6?w[2]/_*S:0;return}let i=10.5,n=.74,r=Vt(Vt(Du(this.gx,this.gz),Dt([0,1,0],this.gyaw)),Bn(this.q)),a=r[3]<0?-1:1,o=Math.hypot(r[0],r[1],r[2]),h=o>1e-7?2*Math.atan2(o,r[3]*a)/o*a:0,l=this.o,c=[0,0,0];for(let d=0;d<3;d++)c[d]=r[d]*h*i*i-l[d]*2*n*i;let u=Math.hypot(...c),f=u>90?90/u:1;for(let d=0;d<3;d++)l[d]+=c[d]*f*t;let m=Math.hypot(...l);if(m>9)for(let d=0;d<3;d++)l[d]*=9/m;m>1e-7&&(this.q=Ui(Vt(Dt([...l],Math.min(m,9)*t),this.q)));let g=Ht(this.q,[0,1,0]),v=Math.hypot(g[0],g[2]),p=Math.atan2(v,g[1]);this.tx=v>1e-6?g[0]/v*p:0,this.tz=v>1e-6?g[2]/v*p:0}face(t){this.gyaw=this.home=t,this.q=Dt([0,1,0],t)}};function ve(s,t,e,i){let n=s.n,r=(n-1)/2,a=$((t+1)*r,0,n-1.001),o=$((e+1)*r,0,n-1.001),h=$((i+1)*r,0,n-1.001),l=a|0,c=o|0,u=h|0,f=a-l,m=o-c,g=h-u,v=s.f,p=l+n*(c+n*u),d=p+n,y=p+n*n,M=y+n;return((((v[p]*(1-f)+v[p+1]*f)*(1-m)+(v[d]*(1-f)+v[d+1]*f)*m)*(1-g)+((v[y]*(1-f)+v[y+1]*f)*(1-m)+(v[M]*(1-f)+v[M+1]*f)*m)*g)/255-.4)*.4}var zr=(s,t,e,i)=>ie([ve(s,t+.03,e,i)-ve(s,t-.03,e,i),ve(s,t,e+.03,i)-ve(s,t,e-.03,i),ve(s,t,e,i+.03)-ve(s,t,e,i-.03)]),Xa=(s,t,e,i)=>{for(let n=0;n<60;n++){let r=ve(s,t,i,e);if(r<8e-4)break;i-=Math.max(.001,r)}return i},Rl=class{constructor(t,e=1){x(this,"hand",new Fu);x(this,"t",0);x(this,"g",[0,-1,0]);x(this,"up",[0,1,0]);x(this,"w",[0,0,0]);x(this,"wf",[0,0,0]);x(this,"jerk",0);x(this,"still",0);x(this,"rnd");x(this,"grid");x(this,"events",[]);x(this,"slosh",[0,0,0,0]);x(this,"swirl",0);x(this,"jolt",0);x(this,"dir",[0,0,0]);x(this,"since",9);x(this,"lq",[0,0,0,1]);x(this,"lw",[0,0,0]);this.grid=t,this.rnd=$s(e)}emit(t,e,i=1){this.events.push({t:this.t,n:t,p:e,a:i})}get q(){return this.hand.q}get tilt(){return Math.acos($(this.up[1],-1,1))}toWorld(t){return Ht(this.q,t)}toLocal(t){return Ht(Bn(this.q),t)}step(t=Yt){this.t+=t,this.hand.step(t);let e=this.hand.q,i=Bn(e);this.g=Ht(i,[0,-1,0]),this.up=bi(this.g,-1);let n=Vt(e,Bn(this.lq)),r=n[3]<0?-2:2,a=[n[0]*r/t,n[1]*r/t,n[2]*r/t],o=this.hand.close?1-Math.exp(-t/.09):1,h=he(this.lw,Le(a,this.lw),o);this.lq=e,this.w=Ht(i,h),this.since+=t,this.jolt=0;{let p=za(h);if(p>.5){let d=re(h,this.dir)/p;d<-.3&&this.since<.75&&(this.jolt=1),d<.5&&(this.dir=bi(h,1/p)),this.since=0}}let l=za(Le(h,this.lw))/t;this.jerk+=(Math.min(l,60)-this.jerk)*Math.min(1,t*8),this.lw=h;let c=Math.hypot(h[0],h[1]-this.hand.drift,h[2]);this.still=c<.05?this.still+t:c>.16?0:this.still;let u=1-Math.exp(-t/.85),f=Math.exp(-t/2.4);for(let p=0;p<3;p++)this.wf[p]=(this.wf[p]+(h[p]-this.wf[p])*u*.55)*(c<.1?f:1);this.swirl=za(Le(h,this.wf));let m=this.slosh,g=7.2,v=.07;m[2]+=(-g*g*m[0]-2*v*g*m[2]+h[2]*5.2)*t,m[3]+=(-g*g*m[1]-2*v*g*m[3]-h[0]*5.2)*t,m[0]=$(m[0]+m[2]*t,-.3,.3),m[1]=$(m[1]+m[3]*t,-.3,.3)}flow(t){let e=Le(Ht(Bn(this.q),this.wf),this.w);return Ve(e,t)}},Cl=class{constructor(t,e,i=5){x(this,"n");x(this,"p");x(this,"k");x(this,"rest");x(this,"seed");x(this,"moving",0);x(this,"R",.962);x(this,"wind",[0,0,0]);x(this,"vt",.17);x(this,"storm",0);x(this,"loop",!1);x(this,"cling",!1);this.n=t,this.p=new Float32Array(t*3),this.k=new Float32Array(t),this.rest=new Uint8Array(t),this.seed=new Float32Array(t);let n=$s(i);for(let r=0;r<t;r++){let a=0,o=0,h=0;for(let l=0;l<40&&(a=n()*2-1,o=n()*1.5-.5,h=n()*2-1,!(a*a+o*o+h*h<.9&&ve(e,a,o,h)>.02));l++);this.p.set([a,o,h],r*3),this.k[r]=.65+n()*.75,this.seed[r]=n()}}step(t,e=Yt){let i=t.grid,n=t.g,r=this.p,a=Bn(t.q),o=this.cling?.16:1,h=bi(Le(Ht(a,t.wf),t.w),o),l=Math.min(t.swirl,6)*o,c=t.t,u=0,f=this.vt,m=this.wind,g=this.storm;h[1]+=g*1.35;for(let v=0;v<this.n;v++){if(this.loop&&this.rest[v]&&t.rnd()<.006){let Ct=t.rnd()*6.283,q=Math.sqrt(t.rnd())*.6;r.set([Math.cos(Ct)*q,.72,Math.sin(Ct)*q],v*3),this.rest[v]=0}let p=v*3,d=r[p],y=r[p+1],M=r[p+2],b=h[1]*M-h[2]*y,E=h[2]*d-h[0]*M,w=h[0]*y-h[1]*d,_=Math.abs(b)+Math.abs(E)+Math.abs(w),S=this.k[v];if(this.rest[v]===1&&_<.42*S+.1&&!g){if((v+(c*60|0))%7)continue;let Ct=Math.sqrt(d*d+y*y+M*M),q=Ct>this.R-.02&&ve(i,d,y,M)>.02?[-d/Ct,-y/Ct,-M/Ct]:zr(i,d,y,M);if(-(q[0]*n[0]+q[1]*n[1]+q[2]*n[2])>.5)continue}if(this.rest[v]!==2&&(this.rest[v]=0,u++),this.rest[v]===2){let Ct=Math.sqrt(d*d+y*y+M*M)||1,q=d/Ct,ft=y/Ct,Mt=M/Ct,At=q*n[0]+ft*n[1]+Mt*n[2];if(At<-.8+.04*Math.sin(this.seed[v]*40)||At<.2&&t.still>1.2&&t.rnd()<e*1.5){this.rest[v]=0,r[p]=d*.985,r[p+1]=y*.985,r[p+2]=M*.985;continue}if(At>.25&&t.still>.12&&At<.966+.03*this.seed[v]){let pt=this.vt*2.6*S*e,Gt=q+(n[0]-q*At)*pt/.5,Pe=ft+(n[1]-ft*At)*pt/.5,Lt=Mt+(n[2]-Mt*At)*pt/.5,ae=(this.R-this.seed[v]*.02)/Math.hypot(Gt,Pe,Lt);r[p]=Gt*ae,r[p+1]=Pe*ae,r[p+2]=Lt*ae,u+=.6}continue}let C=.025+l*.05+g*.62,R=this.seed[v]*6.28,I=Math.sin(y*5.1+c*.9+R)+Math.sin(M*3.7-c*.6),U=Math.sin(M*4.3+c*.7+R)*.6+Math.sin(d*4.1+c*.8)*.5,D=Math.sin(d*4.7-c*.8+R)+Math.sin(y*3.9+c*.5),O=f*S*(1-.75*Math.min(g,1)),B=b+n[0]*O+I*C+m[0],X=E+n[1]*O+U*C+m[1],H=w+n[2]*O+D*C+m[2];if(g){let Ct=g*.55,q=1.6+this.seed[v]*2.4;B+=Ct*Math.sin(c*q+R*5)-d*g*.25,X+=Ct*Math.sin(c*q*.83+R*11)+g*(.16-y*.35),H+=Ct*Math.cos(c*q*1.1+R*3)-M*g*.25}d+=B*e,y+=X*e,M+=H*e;let Q=null,Y=.004+this.seed[v]*.012,tt=ve(i,d,y,M);if(tt<Y){let Ct=zr(i,d,y,M),q=Y-tt;d+=Ct[0]*q,y+=Ct[1]*q,M+=Ct[2]*q,Q=Ct}let rt=Math.sqrt(d*d+y*y+M*M),yt=this.R-this.seed[v]*.02;if(rt>yt){if(this.cling&&(d*n[0]+y*n[1]+M*n[2])/rt>.3){this.rest[v]=2,r[p]=d*yt/rt,r[p+1]=y*yt/rt,r[p+2]=M*yt/rt;continue}d*=yt/rt,y*=yt/rt,M*=yt/rt,Q=Q??[-d/rt,-y/rt,-M/rt]}Q&&-(Q[0]*n[0]+Q[1]*n[1]+Q[2]*n[2])>.55&&_<.3&&!g&&(this.rest[v]=1),r[p]=d,r[p+1]=y,r[p+2]=M}this.moving=u/this.n}},Ya=(s,t,e=.36,i=.06)=>{let n=Ht(t,[$a[0]+.004,$a[1],$a[2]]),r=Vt(t,Dt([0,0,1],e)),a=Ht(r,[0,-i,0]);return{p:[s[0]+n[0]+a[0],s[1]+n[1]+a[1],s[2]+n[2]+a[2]],q:Vt(r,Dt([0,1,0],Math.PI/2))}},$a=[.062*.19/.15,.06*.19/.15,.016*.19/.15],ue=class{constructor(t,e=0){x(this,"p");x(this,"yaw");x(this,"lx",0);x(this,"lz",0);x(this,"vx",0);x(this,"vz",0);x(this,"hop",0);x(this,"gait",0);x(this,"path",[]);x(this,"speed",.16);x(this,"look",null);x(this,"cheer",0);x(this,"sit",!1);x(this,"stiff",1);x(this,"visible",!0);x(this,"onStep");x(this,"arrived");x(this,"maxLean",.62);x(this,"acts",[]);x(this,"at",0);x(this,"pitch",0);x(this,"shy",0);x(this,"roll",0);x(this,"tall",1);this.p=[...t],this.yaw=e}play(...t){this.acts=t,this.at=0}get act(){return this.acts[0]?.[0]}walk(t,e){this.path=t.map(i=>[...i]),this.arrived=e}get walking(){return this.path.length>0}step(t,e=Yt,i=!0){let n=t.up,r=this.maxLean,a=Math.hypot(n[0],n[2])||1,o=Math.atan2(a,n[1]),h=Math.min(o,r)*(o>2.6?.3:1),l=n[0]/a*h,c=n[2]/a*h,u=150*this.stiff,f=7;if(this.vx+=((l-this.lx)*u-this.vx*f)*e,this.vz+=((c-this.lz)*u-this.vz*f)*e,this.lx+=this.vx*e,this.lz+=this.vz*e,this.hop=0,this.path.length&&i){let m=this.path[0],g=m[0]-this.p[0],v=m[1]-this.p[1],p=m[2]-this.p[2],d=Math.hypot(g,v,p),y=this.speed*e;this.turn(Math.atan2(g,p),e*9);let M=this.gait;if(this.gait+=e*5.4,Math.floor(M)!==Math.floor(this.gait)&&this.onStep?.(),this.hop=Math.abs(Math.sin(this.gait*Math.PI))*.016,d<=y){if(this.p=[...m],this.path.shift(),!this.path.length){this.gait=0;let b=this.arrived;this.arrived=void 0,b?.()}}else this.p=[this.p[0]+g/d*y,this.p[1]+v/d*y,this.p[2]+p/d*y]}else this.look&&this.turn(Math.atan2(this.look[0]-this.p[0],this.look[2]-this.p[2]),e*5);{let m=0,g=0,v=0,p=1,d=this.acts[0];if(d){let M=this.at+=e,b=Math.min(1,M*5,Math.max(0,d[1]-M)*5);d[0]==="reach"?(m=-.16*b,p=1+(.1+.07*Math.sin(M*7))*b):d[0]==="no"?(m=.1*b,g=Math.sin(M*9.5)*.62*b,p=1-.03*b):d[0]==="droop"?(m=.3*b,p=1-.09*b):d[0]==="bend"?m=(.62+.08*Math.sin(M*5))*b:v=Math.sin(M*9)*.24*b,M>=d[1]&&(this.acts.shift(),this.at=0)}let y=Math.min(1,e*14);this.pitch+=(m-this.pitch)*y,this.shy+=(g-this.shy)*y,this.roll+=(v-this.roll)*y,this.tall+=(p-this.tall)*y}this.cheer>0&&(this.cheer-=e,this.hop=Math.abs(Math.sin(this.cheer*7.5))*.035)}turn(t,e){let i=(t-this.yaw)%(2*Math.PI);i>Math.PI&&(i-=2*Math.PI),i<-Math.PI&&(i+=2*Math.PI),this.yaw+=i*Math.min(1,e)}get q(){let t=Math.hypot(this.lx,this.lz),e=this.path.length?Math.sin(this.gait*Math.PI)*.13:0,i=Dt([0,1,0],this.yaw+this.shy),n=Vt(Vt(i,Dt([1,0,0],this.pitch)),Dt([0,0,1],e+this.roll));return t>1e-5?Vt(Dt([this.lz,0,-this.lx],t),n):n}get pos(){return[this.p[0],this.p[1]+this.hop,this.p[2]]}};function ku(s,t,e=1.6,i=.12,n=.8){let r=Math.hypot(...t)||1,a=s.toWorld([t[0]/r,t[1]/r,t[2]/r]),o=Math.acos(Math.max(-1,Math.min(1,a[1]))),h=-a[0],l=a[2],c=Math.hypot(h,l);if(c<.05&&(h=0,l=1,c=1),o<i)return null;let u=Math.min(o/1.18,n),f=Math.min(.5,.92/u);return{on:"glass",from:[-h/c*u*f,.05-l/c*u*f],by:[h/c*u,l/c*u],secs:e}}var qy=[0,Math.sin(.24),Math.cos(.24)],Nu=s=>Math.max(0,-re(s,qy)-.22);function Uu(s,t,e=1.6,i=.12,n=.8){let r=s.toWorld(ie(t)),a=s.toWorld([0,1,0]),o=[0,1,0],h=Math.acos($(r[1],-1,1));if(h<i)return null;let l=1e9,c=0,u=0,f=(p,d,y,M)=>{let b=0,E=y,w=M;for(let _=1;_<=4;_++){let S=Dt(p,d*_/4);E=Ht(S,y),w=Ht(S,M),b+=Nu(w)}return[b,E,w]},m=Math.hypot(r[0],r[2]);if(m>1e-4){let[p,,d]=f([-r[2]/m,0,r[0]/m],h,r,a);if(p+Nu(d)*2<.1)return ku(s,t,e,i,n)}for(let p=0;p<24;p++)for(let d=3;d<=8;d++){let y=p/24*ts,M=d/8*n*1.18,b=Math.cos(y),E=Math.sin(y),[w,_,S]=f([-E,0,-b],M,r,a),C=Math.acos($(_[1],-1,1)),R=Math.hypot(_[0],_[2]),[I,,U]=R<1e-4?[0,_,S]:f([-_[2]/R,0,_[0]/R],C,_,S),D=(M+C)*.3+(C>i?.12:0)+(w+I)*.8+Nu(U)*3;D<l&&(l=D,c=b*M/1.18,u=E*M/1.18)}let g=Math.hypot(c,u),v=Math.min(.5,.92/g);return{on:"glass",from:[-c*v,.05-u*v],by:[c,u],secs:e}}function Ue(s,t,e,i,n=1.4,r=.16,a=.95){let o=s.hand.gyaw,h=t;t=h*Math.cos(o)+e*Math.sin(o),e=e*Math.cos(o)-h*Math.sin(o);let l=Math.hypot(t,e)||1,c=(t/l*i-s.hand.gx)/1.18,u=-(e/l*i-s.hand.gz)/1.18,f=Math.hypot(c,u),m=f>a?a/f:f<r*1.5?r*1.5/f:1,g=Math.min(.5,.92/Math.max(f*m,.01));return f<r?null:{on:"glass",from:[-c*m*g,.05-u*m*g],by:[c*m,u*m],secs:n}}var wi=(s,...t)=>{let e=s.pos,i=Ht(s.q,[0,.175,0]);return{parts:["red",...t],a:[...e],b:[e[0]+i[0],e[1]+i[1],e[2]+i[2]],r:.052}};var Qp=[0,.93,0],jp=.84,tm=[[-.56,-.42,.44],[-.3,-.42,.5],[.05,-.42,.5],[.36,-.42,.44],[.56,-.42,.32],[.575,-.315,.1],[.4,-.315,.035],[.08,-.315,.03],[-.26,-.315,.04],[-.5,-.315,0],[-.55,-.2,-.22],[-.36,-.2,-.33],[-.1,-.2,-.33],[.14,-.2,-.36]],Vr=[[.3,-.42,.56],[-.12,-.315,.125],[-.4,-.2,-.43]],Za=[.24,-.2,-.4];function $y(s,t){let e=[],i=s.length,n=r=>s[$(r,0,i-1)];for(let r=0;r+1<i;r++)for(let a=0;a<t;a++){let o=a/t,h=n(r-1),l=n(r),c=n(r+1),u=n(r+2);e.push([0,1,2].map(f=>.5*(2*l[f]+(c[f]-h[f])*o+(2*h[f]-5*l[f]+4*c[f]-u[f])*o*o+(3*l[f]-h[f]-3*c[f]+u[f])*o*o*o)))}return e.push(s[i-1]),e}var ji=class{constructor(t,e=12){x(this,"pts");x(this,"s",[0]);x(this,"len");this.pts=$y(t,e);for(let i=1;i<this.pts.length;i++)this.s.push(this.s[i-1]+On(this.pts[i],this.pts[i-1]));this.len=this.s[this.s.length-1]}find(t){let e=0,i=this.s.length-2;for(;e<i;){let n=e+i+1>>1;this.s[n]<=t?e=n:i=n-1}return e}at(t){t=$(t,0,this.len);let e=this.find(t),i=(t-this.s[e])/(this.s[e+1]-this.s[e]||1),n=this.pts[e],r=this.pts[e+1];return[Pt(n[0],r[0],i),Pt(n[1],r[1],i),Pt(n[2],r[2],i)]}tan(t){return ie(Le(this.at(Math.min(t+.012,this.len)),this.at(Math.max(t-.012,0))))}},Pl=class{constructor(t,e,i={}){x(this,"edges");x(this,"e");x(this,"s");x(this,"v",0);x(this,"node");x(this,"stick");x(this,"k");x(this,"drag");x(this,"caught",0);x(this,"catchT",1.3);x(this,"onNode");x(this,"onBump");this.edges=t,this.node=e,this.e=t.findIndex(n=>n.a===e||n.b===e),this.s=t[this.e].a===e?0:t[this.e].curve.len,this.stick=i.stick??.3,this.k=i.k??1.6,this.drag=i.drag??1.1}get pos(){return this.edges[this.e].curve.at(this.s)}get dir(){return this.edges[this.e].curve.tan(this.s)}step(t,e){if(this.node>=0){let a=this.stick,o=-1;if(this.edges.forEach((l,c)=>{if(!(l.open&&!l.open())){if(l.a===this.node){let u=re(e,l.curve.tan(.03));u>a&&(a=u,o=c)}if(l.b===this.node){let u=-re(e,l.curve.tan(l.curve.len-.03));u>a&&(a=u,o=c)}}}),o<0){this.v=0,this.caught=0;return}if(this.caught>0){this.caught-=t;return}let h=this.edges[o];this.e=o,this.s=h.a===this.node?1e-4:h.curve.len-1e-4,this.v=h.a===this.node?.02:-.02,this.node=-1}let i=this.edges[this.e],n=re(e,i.curve.tan(this.s)),r=this.stick*.55;if(Math.abs(this.v)<.015&&Math.abs(n)<this.stick){this.v=0;return}if(this.v+=(n*this.k-Math.sign(this.v)*r*this.k*.5-this.v*this.drag)*t,this.s+=this.v*t,this.s<=0||this.s>=i.curve.len){let a=this.s<=0?i.a:i.b,o=Math.abs(this.v);this.s=$(this.s,0,i.curve.len),this.node=a,this.v=0,this.caught=this.catchT,this.onNode?.(a,o)}}};var Ou=[[-.36,.1,-.42],[.44,0,-.3],[-.47,-.13,-.02],[.4,-.27,.22],[-.2,-.372,.52]],em=[{a:0,b:1,pts:[[-.36,.1,-.42],[-.12,.062,-.46],[.16,.03,-.44],[.36,.005,-.38],[.44,0,-.3]]},{a:1,b:2,pts:[[.44,0,-.3],[.38,-.022,-.2],[.16,-.055,-.16],[-.14,-.09,-.16],[-.38,-.12,-.12],[-.47,-.13,-.02]]},{a:2,b:3,pts:[[-.47,-.13,-.02],[-.36,-.15,.06],[-.1,-.19,.1],[.18,-.235,.1],[.35,-.26,.13],[.4,-.27,.22]]},{a:3,b:4,pts:[[.4,-.27,.22],[.31,-.292,.315],[.17,-.322,.39],[0,-.352,.47],[-.2,-.372,.52]]}];var Il=[-.33,-.394,.69],Ka=class{constructor(t){x(this,"done",!1);x(this,"progress",0);x(this,"hint","tip");x(this,"bead");x(this,"red",new ue([0,0,0]));x(this,"maker",new ue(Il,1.2));x(this,"up",[0,1,0]);x(this,"fwd",[1,0,0]);x(this,"speed",0);x(this,"off",!1);x(this,"best",0);x(this,"past",!1);x(this,"vain",0);x(this,"there",!1);x(this,"tried",!1);x(this,"lies",0);this.bead=new Pl(em.map(e=>({a:e.a,b:e.b,curve:new ji(e.pts,16)})),0,{stick:.27,k:1.5,drag:.9}),this.fwd=this.bead.dir,this.bead.onNode=(e,i)=>{t.emit("thud",Ou[e],$(i*1.6)),e<5&&e>this.best&&(this.best=e,this.progress=e/4,e<4&&t.emit("step",Ou[e],e))},this.red.onStep=()=>t.emit("foot",this.red.p),this.maker.maxLean=.4}watch(t,e){let i=this.bead,n=i.node<0?i.e:-1,r=t.hand.gx;if(i.node>1||n>1||n===1&&i.s>.25){this.past=!0;return}i.node===1&&(this.there=!0),this.there&&(r>.05?(this.tried=!1,this.lies=0):r<-.12&&!this.tried&&(this.lies=i.node===1?this.lies+e:0,(this.lies>2.2||n===0&&i.v<0&&i.s<i.edges[0].curve.len-.06)&&(this.tried=!0,this.lies=0,this.vain++)))}step(t,e){let i=this.bead;!this.done&&t.tilt<1.5?i.step(e,t.g):i.v=0,this.past||this.watch(t,e),this.speed=Math.abs(i.v);let n=i.node===4?[-1,0,.3]:i.dir,r=i.v<-.01?-1:1,a=Math.min(1,e*7);if(this.fwd=ie(he(this.fwd,[n[0]*r-this.fwd[0],n[1]*r-this.fwd[1],n[2]*r-this.fwd[2]],a*$(this.speed*12,0,1))),this.maker.look=this.red.p,this.off&&!this.red.walking&&t.rnd()<e*.25&&((t.rnd()<.5?this.red:this.maker).cheer=.42),this.off||(this.red.p=xn(i.pos,[0,.042,0]),this.red.yaw=Math.atan2(this.fwd[0],this.fwd[2])),this.red.step(t,e,t.tilt<.7),this.maker.step(t,e),!this.done&&i.node===4){this.done=!0,this.progress=1,t.emit("home",Il),this.off=!0,this.maker.cheer=1.2;let o=(h,l)=>[h,Xa(t.grid,h,l,-.3),l];this.red.walk([o(-.215,.55),o(-.228,.575),o(-.24,.6),o(-.248,.63),o(-.255,.67)],()=>{this.red.look=Il,this.maker.look=this.red.p,this.red.cheer=this.maker.cheer=1.3})}}nudge(t){let e=this.bead,i=e.node>=0?this.bead.edges[Math.min(e.node,3)].curve:e.edges[e.e].curve,n=e.node>=0?0:e.s,r=i.at(n),a=i.at(Math.min(n+.5,i.len));return Ue(t,a[0]-r[0],a[2]-r[2],.62,1.3)}finish(t){this.done=this.off=!0,this.progress=1,this.bead.node=4,this.bead.e=3,this.bead.s=this.bead.edges[3].curve.len,this.red.p=[-.255,Xa(t.grid,-.255,.67,-.3),.67],this.red.look=Il,this.maker.look=this.red.p}focus(){return this.done?null:wi(this.red,"sled")}pose(){let t=this.bead,e=Or(this.fwd,ie([this.up[0],1,this.up[2]]));return{sled:{p:this.off?t.pos:xn(this.red.p,[0,-.042,0]),q:Vt(e,Dt([0,0,1],this.red.lx*.1))},red:{p:this.red.pos,q:this.red.q},maker:{p:this.maker.pos,q:this.maker.q}}}};var es=(s,t,e=0)=>[Math.sin(s*Math.PI/180)*t,e,Math.cos(s*Math.PI/180)*t];var Hr=-.3,Bu=.755,Ll=205,_n=112,zu=292,Dl=-.075,im=es(_n,.6,Dl),Xy=es(_n+5,.425,-.062),Nl=es(_n-6,.5,-.068),Vu=es(_n+7,.515,-.07),ai=es(_n,.755,Dl),Hu=es(2,.77,Hr);var Yy=es(_n,.652,Dl+.012),Ja=class{constructor(t){x(this,"done",!1);x(this,"progress",0);x(this,"hint","spin");x(this,"b",[...Hu]);x(this,"v",[0,0,0]);x(this,"fwd",[1,0,0]);x(this,"red",new ue(Hu));x(this,"maker",new ue(Nl,3));x(this,"near",0);x(this,"off",!1);x(this,"rock",0);x(this,"bump",0);x(this,"farA",0);x(this,"roll",0);x(this,"flat",9);x(this,"lift",-1);x(this,"duck",!1);x(this,"low",1);x(this,"jump",0);x(this,"ashore",!1);x(this,"rest1",0);x(this,"upv",[0,1,0]);x(this,"bob",[0,0]);t.hand.far=.2,this.red.onStep=()=>t.emit("foot",this.red.p),this.maker.maxLean=.4}step(t,e){let i=t.grid,n=t.up,r=Hr,a=this.b,o=t.toLocal([0,r,Bu]);{let c=bi(n,r),u=Le(o,c),f=Le(a,c),m=Math.hypot(...f),g=re(u,f),v=re(Ve(f,u),n),p=Math.atan2(v,g);Math.abs(p)>.6&&m>.1&&(o=xn(c,bi(Ht(Dt(n,Math.sign(p)*.6),f),Bu/m)))}if(this.done){let c=e*1.5;this.b=[Pt(a[0],ai[0],c),this.b[1],Pt(a[2],ai[2],c)];let u=he(this.b,n,r-re(this.b,n));this.b=[this.b[0],$(u[1],-.4,.14),this.b[2]],this.ashore||this.land(t,e)}else{let c=t.flow(a),u=Le(o,a),f=[u[0]*5.5-(this.v[0]-c[0]*.35)*3.2,u[1]*5.5-(this.v[1]-c[1]*.35)*3.2,u[2]*5.5-(this.v[2]-c[2]*.35)*3.2];this.v=he(this.v,f,e),this.v=he(this.v,n,-re(this.v,n));let m=Math.hypot(...this.v),g=1.1;m>g&&(this.v=bi(this.v,g/m)),a=he(a,this.v,e),a=he(a,n,r-re(a,n));let v=(E,w,_)=>{let S=ve(i,E[0],E[1],E[2]);if(S>=w)return;let C=zr(i,E[0],E[1],E[2]);if(_){if(C=he(C,n,-re(C,n)),Math.hypot(...C)<.55)return;C=ie(C)}let R=Math.min(w-S,.03);a=he(a,C,R);let I=re(this.v,C);I<0&&(I<-.16&&this.bump<=0&&(t.emit("thud",a,$(-I*.7)),this.bump=.35),this.v=he(this.v,C,-I))};for(let E=0;E<2;E++)v(he(a,n,-.005),.058,!0),v(he(a,n,.085),.022,!0),this.duck||v(he(a,n,.165),.018,!0);let p=Math.hypot(...a),d=.905;p>d&&(a=bi(a,d/p),a=he(a,n,r-re(a,n))),this.b=a,this.bump-=e;let y=(Math.atan2(a[0],a[2])*180/Math.PI+360)%360;y>Ll+7&&y<zu?this.duck=!0:y<Ll-12&&(this.duck=!1);{let E=this.duck&&Math.abs(y-Ll)<15?.5:1;this.low+=(E-this.low)*e*9}if(y<250&&y>this.farA+1){for(let E of[38,78])this.farA<E&&y>=E&&t.emit("step",a,E>50?2:1);y-this.farA<40&&(this.farA=y)}this.progress=Math.min(.9,this.farA/_n),this.farA>60&&y<25&&(this.farA=y);let M=a[1]-ai[1],b=Math.hypot(a[0]-ai[0],a[2]-ai[2]);if(this.flat=b,this.lift=M,b<.42&&b>.06&&M>-.07&&M<.2&&t.tilt<1.1){let E=e*2/b;this.v=xn(this.v,[(ai[0]-a[0])*E,0,(ai[2]-a[2])*E])}b<.27&&M>-.07&&M<.2&&t.tilt<1.1&&Math.hypot(...this.v)<.18&&t.still>.1&&!t.hand.turning?this.near+=e:this.near=Math.max(0,this.near-e*2),this.near>.9&&(this.done=!0,this.progress=1,t.emit("home",ai),this.maker.cheer=.9)}let h=Math.hypot(...this.v),l=h>.05?ie(this.v):this.fwd;this.fwd=ie(xn(this.fwd,bi(Le(l,this.fwd),$(h*4*e)))),this.roll+=($(h,0,.3)-this.roll)*e*2,this.off?this.ashore&&!this.red.walking&&t.rnd()<e*.25&&((t.rnd()<.5?this.red:this.maker).cheer=.42):(this.red.p=xn(this.b,bi(n,0)),this.maker.look=this.b),this.red.step(t,e),this.maker.step(t,e)}land(t,e){this.upv=t.up;let i=Yy,n=this.place().seat;if(this.rest1+=e,!this.jump){if(this.rest1<.4||t.tilt>1.1||re(i,t.up)<Hr+.012)return;this.off=!0,this.red.yaw=Math.atan2(this.fwd[0],this.fwd[2]),this.red.look=i}let r=this.jump=Math.min(1,this.jump+e/.62),a=ce(.18,.95,r),o=ce(0,.6,r);this.red.p=[Pt(n[0],i[0],a),Pt(n[1],i[1],o)+.055*Math.sin(Math.PI*r),Pt(n[2],i[2],a)],r===1&&(this.ashore=!0,t.emit("foot",i),this.red.speed=.2,this.red.walk([im,Vu],()=>{this.red.look=Nl,this.maker.look=this.red.p,this.red.cheer=this.maker.cheer=1.3}))}met(){return this.ashore}clearOf(){return this.off?[]:[{p:ai,r:.1}]}mark(t){if(this.done||this.flat>.34)return null;let e=this.lift,i=e<-.07?-.07-e:e>.2?e-.2:0;return{p:[ai[0],ai[1]+.03,ai[2]],k:i?Math.max(.12,.72*$(1-i/.24)):.74+.26*$(this.near/.9),miss:this.miss(t,i)}}miss(t,e){let i=t.hand;return t.tilt>=1.1?{it:"globe",way:"to",dir:[-i.gx,-i.gz],tip:i.gx}:e?{it:"boat",way:this.lift<0?"up":"down",big:e>.08||Math.abs(i.gx)>.5}:this.flat>=.27?{it:"boat",way:"to",from:this.b}:this.near>0?null:{it:"boat",way:"still"}}say(){return this.flat<.34?"lift":""}toQuay(t){let e=t.hand,i=_n*Math.PI/180+e.gyaw,n=Math.hypot(ai[0],ai[2]),r=0;for(;r<1&&(ai[1]+.03)*Math.cos(r)-n*Math.sin(r)>Hr;)r+=.02;return[Math.sin(i)*r-e.gx,e.gz-Math.cos(i)*r]}nudge(t){if(this.flat<.34){let[o,h]=this.toQuay(t);return Math.abs(t.hand.gx)>.85?{on:"glass",from:[0,0],by:[-t.hand.gx/1.18,0]}:Math.abs(h)<.12&&this.lift>-.045&&this.lift<.18?null:{on:"glass",from:[0,0],by:[0,Math.sign(h)*$(Math.abs(h),.3,.9)/1.18]}}let e=Math.atan2(this.b[0],this.b[2])*180/Math.PI;e<zu-360&&(e+=360);let i=-t.hand.gyaw*180/Math.PI,n=e+$(_n-e,-60,60)-i,r=Math.max(-1,Math.min(1,n/45)),a=Math.sign(r)*Math.max(.45,Math.abs(r));return{on:"turn",from:[0,0],by:[-a,0],secs:1.6}}finish(t){this.done=this.off=this.ashore=!0,this.progress=1,this.b=[...ai],this.b[1]=Hr,this.red.p=[...Vu],this.red.look=Nl,this.maker.look=this.red.p,t.hand.face(-_n*Math.PI/180)}focus(){if(this.off)return null;let t=this.upv,e=this.b;return{parts:["red","boat","mast"],a:he(e,t,-.01),b:he(e,t,.17),r:.062}}place(){let t=this.upv,e=this.bob,i=ie(Ve(Ve(t,this.fwd),t)),n=Ve(t,i),r=ie([t[0]+n[0]*e[0]+i[0]*e[1],t[1]+n[1]*e[0]+i[1]*e[1],t[2]+n[2]*e[0]+i[2]*e[1]]),a=Or(i,r),o=he(this.b,r,.006);return{at:o,q:a,seat:xn(o,Ht(a,[0,.012,-.03]))}}pose(){let{at:t,q:e,seat:i}=this.place(),n=(1-this.low)*2;return{boat:{p:t,q:e},mast:{p:xn(t,Ht(e,[0,.012,.04])),q:Vt(e,Dt([1,0,0],1.36*n))},red:this.off?{p:this.red.pos,q:this.red.q}:{p:i,q:e,sy:this.low},maker:{p:this.maker.pos,q:this.maker.q}}}view(t,e){this.upv=e.up,this.bob=[Math.sin(e.t*1.7)*.05+e.slosh[0]*.8,Math.sin(e.t*1.3+1)*.04+this.roll*.3]}};var Qa=(s,t,e,i)=>{let r=ve(s,t+.02,e,i)-ve(s,t-.02,e,i),a=ve(s,t,e+.02,i)-ve(s,t,e-.02,i),o=ve(s,t,e,i+.02)-ve(s,t,e,i-.02),h=Math.hypot(r,a,o)||1e-6;return[[r/h,a/h,o/h],ve(s,t,e,i)/$(h/(2*.02),.28,1)]},zn=class{constructor(t,e=.978){x(this,"free",!1);x(this,"c",[0,0,0]);x(this,"v",[0,0,0]);x(this,"q",[0,0,0,1]);x(this,"on",1);x(this,"axis",[1,0,0]);x(this,"spin",0);x(this,"lost",0);x(this,"clack",0);x(this,"kick",0);x(this,"tries",0);x(this,"hit",0);x(this,"half");x(this,"glass");this.half=t,this.glass=e}start(t,e){this.free=!0,this.c=[...t],this.v=[...e],this.spin=this.lost=this.tries=0}size(t){let e=this.half;if(typeof e=="number")return e;let i=Ht([-this.q[0],-this.q[1],-this.q[2],this.q[3]],t);return Math.abs(i[0])*e[0]+Math.abs(i[1])*e[1]+Math.abs(i[2])*e[2]}step(t,e,i){let n=t.grid,r=this.c,a=this.v,o=typeof this.half=="number";this.clack-=e,this.hit=0;let h=t.flow(r);for(let v=0;v<3;v++)a[v]+=(t.g[v]*2.6-(a[v]-h[v]*.4)*1.3)*e;let l=Math.max(1,Math.ceil(Math.hypot(...a)*e/.01)),c=e/l,u=0,f=[0,1,0],m=(v,p,d)=>{for(let M=0;M<3;M++)r[M]+=v[M]*p;let y=re(a,v);if(y<0){for(let M=0;M<3;M++)a[M]-=v[M]*y*(y<-.35?1.3:1);if(this.hit=Math.max(this.hit,-y),y<-.16&&this.clack<=0){this.clack=.12,t.emit(d===2?i.soft?"thud":"tink":"thud",[...r],$(-y*(i.soft??.9))),d===2&&!i.soft&&t.emit("thud",[...r],$(-y*.4));let M=Ve(v,a);y<-.35&&Math.hypot(...M)>.02&&(this.axis=ie(M),this.spin=Math.min(6,-y*5))}}(d===2||u!==2)&&(u=d,f=v)};for(let v=0;v<l;v++){for(let p=0;p<3;p++)r[p]+=a[p]*c;for(let p=0;p<3;p++){if(ve(n,r[0],r[1],r[2])<.08){let[b,E]=Qa(n,r[0],r[1],r[2]),w=this.size(b);E<w&&m(b,Math.min(w-E,.03),1)}for(let[b,E]of i.solid??[]){let w=[r[0]-b[0],r[1]-b[1],r[2]-b[2]],_=Math.hypot(...w)||1e-6,S=[w[0]/_,w[1]/_,w[2]/_],C=this.size(S)+E;_<C&&m(S,Math.min(C-_,.02),1)}let d=Math.hypot(...r)||1e-6,y=[-r[0]/d,-r[1]/d,-r[2]/d],M=this.size(y);d>this.glass-M&&m(y,d-this.glass+M,2)}}let g=Math.hypot(...a);if(u){let v=Math.hypot(...Ve(t.g,f)),p=u===2?1.5:2.4;for(let d=0;d<3;d++)a[d]*=Math.exp(-e*p);if(v<(u===2?.07:.16)&&g<.12)for(let d=0;d<3;d++)a[d]*=Math.exp(-e*12);if(o){let d=Ve(f,a),y=Math.hypot(...d);this.spin=0,y>1e-4&&(this.q=Ui(Vt(Dt([d[0]/y,d[1]/y,d[2]/y],y/this.half*e),this.q)))}else{let d=Ht(this.q,[0,1,0]),y=re(d,f)<-.2?-1:1,M=1-Math.exp(-e*(g<.5?11:5));this.q=Ui(Si(this.q,Vt(Oi([d[0]*y,d[1]*y,d[2]*y],f),this.q),M)),this.spin*=Math.exp(-e*7)}}else if(g>.15&&this.spin<2.6){if(this.spin<.1){let v=Ve(a,[.3,.5,.8]);this.axis=Math.hypot(...v)>.01?ie(v):[1,0,0]}this.spin+=e*5}if(this.spin>.05&&(this.q=Ui(Vt(Dt(this.axis,this.spin*e),this.q))),this.on=u,t.up[1]>.3){let v=i.open(r[0],r[2])&&r[1]<i.top;if(u===1&&v&&g<.45&&(o||Math.abs(Ht(this.q,[0,1,0])[1])>.86))return this.free=!1,!0;if(u&&!v){this.lost+=e;let p=i.to[0]-r[0],d=i.to[1]-r[2],y=Math.hypot(p,d)||1,M=(g<.5?1.5:0)*e;if(a[0]+=p/y*M,a[2]+=d/y*M,this.lost>.55){this.lost=0;let b=Math.sin(++this.kick*2.4)*.3,E=Math.min(1.3,.13*this.tries++);for(let w=0;w<3;w++)a[w]+=t.up[w]*(.75+.1*(this.kick%4)+E);a[0]+=p/y*(.45+E*.5)-d/y*b,a[2]+=d/y*(.45+E*.5)+p/y*b,this.axis=ie([d,0,-p]),this.spin=4,t.emit("thud",[...r],.3)}}else v&&(this.lost=0)}else if(this.tries=0,u===1&&g<.25){if(this.lost+=e,this.lost>.35){this.lost=0;let v=++this.kick*2.4,p=ie(Ve(t.g,[Math.cos(v),.3,Math.sin(v)]));for(let d=0;d<3;d++)a[d]+=p[d]*.35+t.up[d]*.3}}else u===2&&(this.lost=0);return!1}};var ja=[.02,.06,.044],Fl=[0,.112,.08];var tn=[.02,-.385,-.075],Zy=[-.25,.2,.135],ne=[-.52,-.385,.365],Gr=[.36,-.385,.12],Gu=[.15,.06],kl=[.11,-.385+.015,-.42],to=[Zy,[.6,.34,.1],[.47,.62,.08],[-.7,.16,.09],[-.7,.31,.06],[-.76,.02,.07]],Wu=[[-.9,-.13,-.13,-.13],[.17,-.13,.9,-.13],[-.13,-.13,-.13,-.3],[.17,-.13,.17,-.3],[-.13,-.24,.17,-.24],[-.6,.74,.6,.74],[-.9,.205,-.3,.205]];var nm=5,zi=.052,qu=[ne[0]+.159,ne[2]+.056],Wr=[[tn[0],tn[2]],[.1,.1],[.14,.5],[-.36,.5],[ne[0],ne[2]]],$u=(s,t,e=.05)=>{for(let i=0;i<=14;i++){let n=Pt(s[0],t[0],i/14),r=Pt(s[1],t[1],i/14);for(let[a,o,h]of to)if(Math.hypot(n-a,r-o)<h+e)return!1;for(let[a,o,h,l]of Wu){let c=h-a,u=l-o,f=$(((n-a)*c+(r-o)*u)/(c*c+u*u));if(Math.hypot(n-a-c*f,r-o-u*f)<e*.7)return!1}}return!0},eo=class{constructor(t){x(this,"done",!1);x(this,"progress",0);x(this,"hint","lure");x(this,"x",tn[0]);x(this,"z",tn[2]);x(this,"yaw",.75);x(this,"stir",0);x(this,"mood","sleep");x(this,"t",0);x(this,"path",[]);x(this,"home",!1);x(this,"red",new ue(Gr,-1.2));x(this,"maker",new ue(kl,0));x(this,"head",0);x(this,"tail",0);x(this,"walk",0);x(this,"shiver",0);x(this,"mewed",0);x(this,"rush",0);x(this,"bx",Gu[0]);x(this,"bz",Gu[1]);x(this,"vx",0);x(this,"vz",0);x(this,"q",[0,0,0,1]);x(this,"nest",!1);x(this,"far",0);x(this,"fly",new zn(zi));x(this,"lift",0);x(this,"bed",0);x(this,"out",0);x(this,"airy",0);x(this,"yard",{open:(t,e)=>e>-.06&&e<.68&&Math.hypot(t,e)<.76,top:-.385+zi+.075,to:[.02,.42],solid:[],soft:.5});x(this,"up",0);x(this,"gait",0);x(this,"slow",0);x(this,"lean",0);x(this,"hush",0);x(this,"on",-1);x(this,"peak",0);x(this,"side",[0,0]);x(this,"lat0",0);t.hand.far=.36,t.hand.rise=.95,this.red.onStep=()=>t.emit("foot",this.red.p,.5),this.maker.maxLean=.4}collide(){let t=0,e=(a,o,h)=>{this.bx+=a*h,this.bz+=o*h;let l=this.vx*a+this.vz*o;l<0&&(this.vx-=l*a*1.25,this.vz-=l*o*1.25,t=Math.max(t,-l))},i=this.home||this.mood!=="sleep"?to:[...to,[tn[0],tn[2],.062]];for(let[a,o,h]of i){let l=this.bx-a,c=this.bz-o,u=Math.hypot(l,c)||1e-6;u<h+zi&&e(l/u,c/u,h+zi-u)}for(let[a,o,h,l]of Wu){let c=h-a,u=l-o,f=$(((this.bx-a)*c+(this.bz-o)*u)/(c*c+u*u)),m=this.bx-a-c*f,g=this.bz-o-u*f,v=Math.hypot(m,g)||1e-6,p=zi+.014;v<p&&e(m/v,g/v,p-v)}let n=Math.hypot(this.bx,this.bz),r=.8;return n>r&&e(-this.bx/n,-this.bz/n,n-r),t}roll(t,e){this.lift+=((this.nest&&!this.home?.035:0)-this.lift)*Math.min(1,e*7);let i=this.fly;if(!i.free&&t.up[1]<.1&&(i.q=this.q,i.start(this.yarn,[this.vx,0,this.vz]),this.nest&&!this.home&&t.emit("undo",this.yarn),this.home||(this.nest=!1),this.out=1),i.free){let d=M=>[[[M.p[0],M.p[1]+.05,M.p[2]],.05],[[M.p[0],M.p[1]+.13,M.p[2]],.035]];this.yard.solid=[...d(this.red),...d(this.maker),[[this.x,-.385+.04,this.z],.06]];let y=i.step(t,e,this.yard);if(this.bx=i.c[0],this.bz=i.c[2],this.airy=i.c[1],this.q=i.q,!y)return;this.vx=i.v[0],this.vz=i.v[2]}if(this.airy+=(-.385+zi-this.airy)*Math.min(1,e*14),this.home){if(this.out<1){this.out=Math.min(1,this.out+e*1.5);let d=this.out*this.out*(3-2*this.out);this.bx=Pt(ne[0],qu[0],d),this.bz=Pt(ne[2],qu[1],d)}return}if(this.nest){let d=e*6;this.bx+=(ne[0]-this.bx)*d,this.bz+=(ne[2]-this.bz)*d,t.tilt>1.3&&(this.nest=!1,this.vx=.25,t.emit("undo",this.yarn));return}let n=t.g[0],r=t.g[2],a=Math.hypot(n,r),o=t.g[1]<-.06,h=o&&a>.07?1.05*(a-.03)/a:0;if(this.vx+=(n*h-this.vx*1.9)*e,this.vz+=(r*h-this.vz*1.9)*e,!h){let d=Math.exp(-e*4);this.vx*=d,this.vz*=d}let l=this.bx,c=this.bz;this.bx+=this.vx*e,this.bz+=this.vz*e;let u=this.collide();u>.07&&t.emit("thud",this.yarn,u*.4);let f=this.bx-l,m=this.bz-c,g=Math.hypot(f,m);g>1e-6&&(this.q=Ui(Vt(Dt([m/g,0,-f/g],g/zi),this.q)));let v=Math.hypot(this.bx-ne[0],this.bz-ne[2]),p=Math.hypot(...t.w)<1.1&&Math.hypot(this.vx,this.vz)<.36;if(v<.23&&p&&this.bx>ne[0]-.1){let d=e*.55/v;this.vx+=(ne[0]-this.bx)*d,this.vz+=(ne[2]-this.bz)*d}this.rush=v<.13&&!p&&this.mood==="sleep"?1.6:this.rush-e,v<.13&&p&&this.mood!=="play"&&(this.nest=!0,this.vx=this.vz=0,t.emit("step",this.yarn,2),t.emit("settle",this.yarn)),this.far<1&&this.bz>.36&&(this.far=1,t.emit("step",this.yarn,1))}flick(t,e){if(this.on<0)return t<.3?(this.hush+=e,0):(this.hush>.3&&(this.on=0,this.peak=t),this.hush=0,0);this.on+=e,this.peak=Math.max(this.peak,t);let i=t<this.peak*.35;if(!i&&this.on<=.42)return 0;let n=!i||this.on>.42?0:this.peak>1.25&&this.peak>nm*this.on?1.1:this.peak>.9&&this.peak>nm*.7*this.on?.6:0;return this.on=-1,n}route(t){let e=[this.x,this.z];if($u(e,t))return[t];let i=o=>{let h=0;return Wr.forEach((l,c)=>{Math.hypot(l[0]-o[0],l[1]-o[1])+($u(o,l)?0:1)<Math.hypot(Wr[h][0]-o[0],Wr[h][1]-o[1])+($u(o,Wr[h])?0:1)&&(h=c)}),h},n=i(e),r=i(t),a=[Wr[n]];for(;n!==r;)n+=Math.sign(r-n),a.push(Wr[n]);return a.push(t),a}step1(t,e){let i=this.path[0];if(!i)return!0;let n=i[0]-this.x,r=i[1]-this.z,a=Math.hypot(n,r),o=e*t;if(this.walk+=t,a<=o)this.x=i[0],this.z=i[1],this.path.shift();else{this.x+=n/a*o,this.z+=r/a*o,this.gait+=o/.054*Math.PI,this.slow=1;let h=Math.atan2(-n,-r)+Math.PI-1.2-this.yaw;h=Math.atan2(Math.sin(h),Math.cos(h)),this.yaw+=h*t*7}return!this.path.length}step(t,e){this.slow=Math.max(0,this.slow-e*5),this.lean=t.tilt;{let n=this.mood!=="sleep"&&!this.home?1:0;this.up+=$(n-this.up,-e*2,e*2.4)}let i=Math.hypot(t.w[0],t.w[2]);if(this.roll(t,e),this.t+=e,this.home){let n=e*4;this.x=Pt(this.x,ne[0],n),this.z=Pt(this.z,ne[2],n),this.stir=Math.max(0,this.stir-e*.5)}else{if(this.mood==="sleep"){let n=this.stir;this.stir=$(this.stir+(this.nest?this.flick(i,e):0)+t.jolt*.36-.22*e,0,1.1),n<.4&&this.stir>=.4&&t.emit("tick",this.at,.6),this.stir>=1&&(this.mood="look",this.t=0,t.emit("mew",this.at)),this.progress=this.nest?.6:Math.max(this.progress*.999,$(.5-Math.hypot(this.bx-ne[0],this.bz-ne[2])*.5))}else if(this.mood==="look"){if(this.t>.7&&i<1.5&&(this.mood="go",this.path=this.route(this.nest?[ne[0],ne[2]]:[this.bx,this.bz]),!this.nest)){let n=this.path.length,r=this.path[n-2]??[this.x,this.z],a=this.path[n-1],o=Math.hypot(a[0]-r[0],a[1]-r[1])||1,h=Math.max(0,o-.13)/o;this.path[n-1]=[Pt(r[0],a[0],h),Pt(r[1],a[1],h)]}}else this.mood==="go"?t.tilt<.9&&this.step1(e,.34)&&(this.nest&&Math.hypot(this.x-ne[0],this.z-ne[2])<.03?(this.home=!0,t.emit("step",this.at,3),this.progress=.8):(this.mood="play",this.t=0,t.emit("mew",this.at,.6))):this.mood==="play"?(this.shiver=this.t>.8?1:0,this.t>2&&(this.mood="back",this.shiver=0,this.path=this.route([tn[0],tn[2]]),t.emit("ask",this.red.p))):t.tilt<.9&&this.step1(e,.3)&&(this.mood="sleep",this.stir=0);this.mood!=="sleep"&&(this.stir=1)}this.bed=$(this.bed+(this.home?e*2.6:-e*2.6)),this.head+=($((this.stir-.35)*1.6)-this.head)*e*6,this.tail+=e*(1+this.stir*6),this.maker.look=this.done?this.red.p:[0,0,1],!this.done&&!this.red.walking&&(this.red.look=this.mood==="sleep"&&!this.nest?this.yarn:this.at),this.home&&!this.done&&t.tilt<.4&&(this.done=!0,this.progress=1,this.maker.cheer=1,t.emit("home",tn),this.red.speed=.22,this.red.walk([[.16,-.385,.02],[tn[0],-.385,-.1],[tn[0],-.385+.012,-.28],[0,-.385+.012,-.37]],()=>{this.red.look=kl,this.red.cheer=this.maker.cheer=1.2})),this.done&&!this.red.walking&&t.rnd()<e*.25&&((t.rnd()<.5?this.red:this.maker).cheer=.42),this.done||this.clear(t,e),this.red.step(t,e),this.maker.step(t,e)}clear(t,e){let i=this.side,n=!this.nest&&!this.home,r=this.red.p[0]-this.bx,a=this.red.p[2]-this.bz,o=Math.hypot(r,a)||1,h=t.toLocal([0,0,1]),l=Math.hypot(h[0],h[2])||1,c=(r*h[2]-a*h[0])/l,u=zi+.075-Math.abs(c),f=c+$((c-this.lat0)/e,-.6,.6)*.45;this.lat0=c;let m=n&&l>.3&&r*h[0]+a*h[2]>0&&u>-.03,g=n?$((zi+.07-o)*20):0;if(!m&&!g){let _=Math.exp(-e*.8);i[0]*=_,i[1]*=_}if(i[0]+=r/o*g*.5*e,i[1]+=a/o*g*.5*e,m){let _=(f<0?-1:1)*$(u*25+.75)*.6*e/l;i[0]+=h[2]*_,i[1]-=h[0]*_}let v=$(Gr[0]+i[0],.22,.54),p=$(Gr[2]+i[1],.04,.36),[d,y,M]=to[1],b=v-d,E=p-y,w=Math.hypot(b,E)||1;w<M+.06&&(v=d+b/w*(M+.06),p=y+E/w*(M+.06)),i[0]=v-Gr[0],i[1]=p-Gr[2],this.red.p=[v,-.385,p]}get at(){return[this.x,-.385,this.z]}get yarn(){return this.fly.free?[...this.fly.c]:[this.bx,Math.max(-.385+zi,this.airy)+this.lift+(this.home?Math.sin(Math.PI*this.out)*.075:0),this.bz]}mark(){if(this.nest||this.home||this.mood!=="sleep")return null;let t=(e,i)=>Math.hypot(e-ne[0],i-ne[2]);return{p:[ne[0],ne[1]+.06,ne[2]],k:this.yarn[1]<ne[1]+.2?$(1-(t(this.yarn[0],this.yarn[2])-.05)/.34):0,miss:this.rush>0?{it:"yarn",way:"still",now:!0}:{it:"yarn",way:"to",from:this.yarn}}}say(){return this.home?"go":this.nest?"wake":""}calm(){return this.nest&&!this.home&&this.mood!=="sleep"&&this.lean<.9?2:0}clearOf(){let t={p:[this.x,-.385+.07,this.z],r:.1};return this.done?[]:this.nest||this.home?[t]:[{p:[ne[0],-.385+.05,ne[2]],r:.11}]}focus(){if(this.home||this.nest&&this.mood!=="sleep")return null;if(!this.nest){let t=this.yarn;return{parts:["yarn"],a:[t[0],t[1]-zi*.5,t[2]],b:[t[0],t[1]+zi*.5,t[2]],r:zi}}return{parts:["catBody","catHead"],a:[this.x,-.385,this.z],b:[this.x,-.385+.1,this.z],r:.075}}nudge(t){if(this.nest||this.home)return t.tilt>(this.home?.34:.5)?Ue(t,0,1,0):null;let[e,i]=this.bz<.23&&this.bx<-.02?[1,$((-.03-this.bz)*4,-.6,.6)]:this.bz<.36&&this.bx>.44?[-1,$((.08-this.bz)*5,-1.2,.6)]:this.bz<.4&&this.bx>-.34?[$((.1-this.bx)*.4,-.3,.3),1]:[this.bx<ne[0]-.07?1:-1,$((ne[2]-this.bz)*3,-.8,.8)];return Ue(t,e,i,.24,1.9,.1)}finish(t){this.home=this.done=this.nest=!0,this.bed=this.out=1,this.progress=1,this.x=ne[0],this.z=ne[2],[this.bx,this.bz]=qu,this.red.p=[0,-.385+.012,-.37],this.red.look=kl}pose(){let t=.006+.03*this.bed+Math.sin(Math.PI*this.bed)*.03,e=Math.sin(this.tail*.9)*.0016,i=Dt([0,1,0],this.yaw),n=this.head,r=Math.cos(this.yaw),a=Math.sin(this.yaw),o=-.055,h=.035+.02*n,l=.043+.04*n+e,c=this.up,u=c>=.5,f=c*c*(3-2*c),m=.45+.55*$(c*2-1),g=Math.hypot(this.x-ne[0],this.z-ne[2]),v=$((.17-g)/.07)*.034,p=[this.x,-.385+(u?Math.max(t*(1-f),v):t),this.z],d=this.yaw+1.2,y=Dt([0,1,0],d),M=Math.sin(d),b=Math.cos(d),E=(X,H,Q)=>[p[0]+X*b+Q*M,p[1]+H,p[2]-X*M+Q*b],w=ja[1]*(1-m),_=Math.abs(Math.sin(this.gait))*.004*this.slow,S=this.shiver?Math.sin(this.t*60)*.003:0,C=Vt(i,Vt(Dt([0,1,0],-.35+.3*n),Vt(Dt([1,0,0],.3*(1-n)),Dt([0,0,1],.3*(1-n)+Math.sin(this.tail*3)*.05*(n>.1&&n<.9?1:0))))),R=[p[0]+o*r+h*a,p[1]+l,p[2]-o*a+h*r],I=E(Fl[0],Fl[1]-w+_*.5+.012+Math.sin(this.gait)*.002,Fl[2]),U=R.map((X,H)=>Pt(X,I[H],f)),D=Si(C,Vt(y,Dt([1,0,0],.06)),f),O=X=>Math.sin(this.gait+X)*.55*this.slow,B=(X,H,Q)=>({p:E(X*ja[0],ja[1]-w+_+(Math.cos(this.gait+Q)>0?.006*Math.cos(this.gait+Q)*this.slow:0),H*ja[2]),q:Vt(y,Dt([1,0,0],-O(Q))),sy:m,v:u});return{catBody:{p,q:i,s:1+e,sy:(1+e)*(1+.25*f),v:!u},catHead:{p:U,q:D},catWalk:{p:E(S,_-w,0),q:y,v:u},catLegA:B(-1,1,0),catLegB:B(1,1,Math.PI),catLegC:B(-1,-1,Math.PI),catLegD:B(1,-1,0),yarn:{p:this.yarn,q:this.q},red:{p:this.red.pos,q:this.red.q},maker:{p:this.maker.pos,q:this.maker.q}}}sound(){return{purr:this.mood!=="sleep"&&!this.home?0:(1-Math.min(this.stir,1))*(this.home?.22:.16)}}};var Ky=.062,qr=class{constructor(t,e,i=!1){x(this,"d",[0,-1,0]);x(this,"v",[0,0,0]);x(this,"fly",new zn([.04,.062,.04],.972));x(this,"back",1);x(this,"caught",0);x(this,"tries",0);x(this,"q0",[0,0,0,1]);x(this,"a");x(this,"len");x(this,"fast");this.a=t,this.len=e,this.fast=i,this.fly.free=!1}get slack(){return this.fly.free}get lamp(){return this.fly.free?[...this.fly.c]:he(this.a,this.d,this.len)}step(t,e){let i=this.fly,n=this.len;if(this.back=Math.min(1,this.back+e*4),i.free){i.step(t,e,{open:()=>!1,top:-9,to:[this.a[0],this.a[2]]});let r=Le(i.c,this.a),a=Math.hypot(...r)||1e-6,o=[r[0]/a,r[1]/a,r[2]/a];if(a>n){let h=re(i.v,o);for(let l=0;l<3;l++)i.c[l]+=o[l]*(n-a),h>0&&(i.v[l]-=o[l]*h)}if(a>n*.97&&o[1]<-.42&&t.up[1]>.25){i.free=!1,this.d=o;let h=re(i.v,o);this.v=[0,1,2].map(l=>(i.v[l]-o[l]*h)/n),this.q0=i.q,this.back=0}return}if(this.v=[0,1,2].map(r=>this.v[r]+(t.g[r]*26-this.v[r]*3.1)*e),this.v=he(this.v,this.d,-re(this.v,this.d)),this.d=ie(he(this.d,this.v,e)),!this.fast){let r=this.lamp,[a,o]=Qa(t.grid,...r);if(o<.058){let l=he(r,a,.058-o);this.d=ie(Le(l,this.a));let c=re(this.v,a);c<0&&(this.v=he(this.v,a,-c*1.2))}let h=Math.acos(Math.max(-1,Math.min(1,-re(this.d,t.up))));if(this.caught=h>.16&&t.up[1]>.3&&Math.hypot(...this.v)<.1?this.caught+e:0,this.caught>.7){this.caught=0;let l=Le(he(this.a,t.up,-n),r),c=Math.hypot(...l)||1;i.q=this.hang,i.start(r,[0,1,2].map(u=>t.up[u]*(1+.25*(this.tries%3))+l[u]/c*(.55+.2*(this.tries%4)))),this.tries++;return}}if(this.d[1]>-.36){let r=this.lamp;i.q=this.hang,i.start(r,[0,1,2].map(a=>this.v[a]*n*.5))}}get hang(){return Oi([0,-1,0],this.d)}pose(){let t=this.fly.free?this.fly.q:this.back<1?Si(this.q0,this.hang,this.back):this.hang,e=this.lamp,i=Ht(t,[0,Ky+.046,0]),n=[e[0]+i[0],e[1]+i[1],e[2]+i[2]],r=Le(n,this.a),a=Math.hypot(...r)||1e-6;return{lantern:{p:e,q:t},chain:{p:this.a,q:Oi([0,-1,0],[r[0]/a,r[1]/a,r[2]/a]),sy:a}}}};var Xu=.48,io=class{constructor(t){x(this,"done",!1);x(this,"progress",0);x(this,"hint","follow");x(this,"way",new ji(tm,12));x(this,"s",.02);x(this,"hung",new qr(Qp,jp));x(this,"lit",[0,0,0]);x(this,"at");x(this,"dark",0);x(this,"back",!1);x(this,"red");x(this,"maker",new ue(Za,-1.2));x(this,"near",1);x(this,"hop",0);x(this,"wave",1);this.red=new ue(this.way.at(.02),.6),this.red.onStep=()=>t.emit("foot",this.red.p),this.maker.maxLean=.4,this.at=Vr.map(e=>{let i=9,n=0;for(let r=0;r<400;r++){let a=r/400*this.way.len,o=On(this.way.at(a),e);o<i&&(i=o,n=a)}return n})}get lamp(){return this.hung.lamp}step(t,e){this.hung.step(t,e);let i=this.lamp,n=this.way.at(this.s),r=o=>{let h=this.way.at(o);return Math.hypot(h[0]-i[0],(h[1]-i[1]+.3)*.35,h[2]-i[2])},a=r(this.s);if(this.near=a,this.done)t.rnd()<e*.25&&((t.rnd()<.5?this.red:this.maker).cheer=.42);else{let o=this.lit.findIndex((u,f)=>u>0&&Math.abs(this.s-this.at[f])<.1)>=0||this.s<.08,h=0;if(a<Xu&&t.tilt<1.2){this.dark=0,this.back&&(this.back=!1);let u=this.s,f=a-.006;for(let m=0;m<=.56;m+=.04){let g=r($(this.s+m,0,this.way.len));g<f&&(f=g,u=this.s+m)}u>this.s+.01&&(h=1)}else this.dark+=e,this.dark>2.2&&!o&&(this.back||t.emit("undo",n),this.back=!0);if(this.back){let u=this.lit.reduce((f,m,g)=>m>0&&this.at[g]<this.s+.02?Math.max(f,this.at[g]):f,.03);Math.abs(this.s-u)<.02?this.back=!1:h=Math.sign(u-this.s)*1.5}let l=this.s;this.s=$(this.s+h*.145*e,0,this.way.len);let c=this.way.at(this.s);if(Math.abs(this.s-l)>1e-6){let u=this.way.tan(this.s),f=Math.sign(h);this.red.turn(Math.atan2(u[0]*f,u[2]*f),e*8);let m=this.red.gait;this.red.gait+=e*5.2,Math.floor(m)!==Math.floor(this.red.gait)&&t.emit("foot",c,.7),this.hop=Math.abs(Math.sin(this.red.gait*Math.PI))*.015}else this.hop=0,a<.9&&(this.red.look=[i[0],c[1],i[2]]),this.wave-=e,a<.85&&t.still>.5&&this.wave<0&&(this.wave=1.7,this.red.play(["wave",1]),t.emit("tick",c,.8));this.red.p=c,this.at.forEach((u,f)=>{!this.lit[f]&&this.s>u-.015&&(this.lit[f]=.01,t.emit("lamp",Vr[f]),t.emit("step",Vr[f],f+1))}),this.progress=this.s/this.way.len,this.s>this.way.len-.1&&(this.done=!0,this.progress=1,t.emit("home",Za),this.maker.cheer=1.2,this.red.cheer=1.2,this.hop=0)}for(let o=0;o<3;o++)this.lit[o]>0&&(this.lit[o]=Math.min(1,this.lit[o]+e*1.4));this.maker.look=this.red.p,this.done&&(this.red.look=Za),this.red.step(t,e),this.maker.step(t,e)}road(){return Array.from({length:200},(t,e)=>this.way.at(this.s+(this.way.len-this.s)*e/199))}pool(){let t=this.lamp;return this.done?null:{p:[t[0],this.red.p[1]+.005,t[2]],r:.27,on:this.near<Xu}}focus(){return this.done?null:wi(this.red)}say(t){return this.near>=Xu&&t.still>1.2&&this.s>.05?"far":""}nudge(t){let e=this.way.at(Math.min(this.s+.3,this.way.len)),i=Math.asin($(Math.hypot(e[0],e[2])/.84,0,.82));return Ue(t,e[0],e[2],i,1.8,.05)}finish(t){this.done=!0,this.progress=1,this.s=this.way.len,this.lit=[1,1,1],this.red.p=this.way.at(this.s),this.red.look=Za}pose(){let t=this.red.pos;return{...this.hung.pose(),red:{p:[t[0],t[1]+this.hop,t[2]],q:this.red.q},maker:{p:this.maker.pos,q:this.maker.q}}}view(t,e){let i=e.toWorld(this.lamp),n=t.st.u,r=.95+.05*Math.sin(e.t*9)*Math.sin(e.t*4.3);n.uPt.value[0].set(i[0],i[1],i[2],.6),n.uPtCol.value[0].set(3*r,1.75*r,.72*r),t.lampK[0]=this.done?1:.55;for(let a=0;a<3;a++)t.lampK[a+1]=this.lit[a]||(a===this.lit.findIndex(o=>!o)?.1+.08*Math.sin(e.t*2.4):0);t.halos.l.position.set(...this.lamp),this.lit.forEach((a,o)=>t.setHalo("p"+o,a||(o===this.lit.findIndex(h=>!h)?.12+.1*Math.sin(e.t*2.4):0)))}};var en=[.088,.112],Ze=[.245,-.39,.06],is=[-.27,-.39,.23],$r=[-.14,-.39,.28],Yu=.42,so=[.56,-.39,.11],Ul=[-.6,.4,.075],Ol=s=>.235+.16*s,Bl=s=>.105-.045*Math.exp(-(((s-.06)/.12)**2)),no=[[.115,-.065,.018],[.155,.185,.018]],zl=[...no,Ul,[-.24,-.12,.06],[-.72,-.1,.08],[-.25,.69,.075],[-.11,-.72,.08],[-.34,-.62,.105],[-.455,-.6,.07]],sm=[[no[0][0],no[0][1],.02,-.8],[no[1][0],no[1][1],.22,.8]];var rm=[-.03,.06],am=.21,Jy=.4,Qy=.5,He=64,ro=class{constructor(t){x(this,"done",!1);x(this,"progress",0);x(this,"hint","grow");x(this,"x",is[0]);x(this,"z",is[2]);x(this,"y",-.39);x(this,"vx",0);x(this,"vz",0);x(this,"r",.047);x(this,"q",[0,0,0,1]);x(this,"trail",new Uint8Array(He*He));x(this,"fresh",0);x(this,"gone",0);x(this,"said",0);x(this,"red",new ue($r,1));x(this,"maker",new ue(so,-1.5));x(this,"stuck",!1);x(this,"hiss",0);x(this,"dirty",!0);x(this,"lat0",0);x(this,"side",[0,0]);x(this,"hollow",!1);x(this,"small",0);x(this,"rush",0);x(this,"knock",0);x(this,"fly",new zn(.047));x(this,"grow",1);x(this,"fade",0);x(this,"broke",0);x(this,"redo",!1);x(this,"yard",{open:(t,e)=>Math.hypot(t,e)<.74&&t<Ol(e)-Bl(e)-this.r-.03&&!zl.some(i=>Math.hypot(t-i[0],e-i[1])<i[2]+this.r-.01),top:-.39+.16,to:[-.22,.1],solid:[],soft:.7});x(this,"dir",[1,0]);x(this,"keep",0);t.hand.far=.6,t.hand.rise=.8,t.hand.face(Yu),this.track(),this.red.onStep=()=>t.emit("foot",this.red.p),this.maker.maxLean=.4}track(){for(let t=0;t<=1;t+=.01){let e=Pt(is[0]-.2,is[0],t),i=is[2]-.26*(1-t)**1.6,n=Pt(.018,.047*.85,t);for(let r=-4;r<=4;r++)for(let a=-4;a<=4;a++){let o=Math.floor((e*.5+.5)*He)+a,h=Math.floor((i*.5+.5)*He)+r,l=Math.hypot((o+.5)/He*2-1-e,(h+.5)/He*2-1-i)/n;if(l<1){let c=o+h*He;this.trail[c]=Math.max(this.trail[c],Math.min(255,255*Math.min(1,(1-l)*3)))}}}this.dirty=!0}cell(t,e){return Math.floor((t*.5+.5)*He)+He*Math.floor((e*.5+.5)*He)}snowed(t,e){if(this.fade<=0)return;this.fade-=t;let i=this.trail,n=Math.ceil(255*t/.8);for(let r=0;r<i.length;r++)i[r]&&(i[r]=Math.max(0,i[r]-n));this.dirty=!0,this.fade<=0&&(i.fill(0),e&&this.track())}solids(){let t=e=>[[[e.p[0],e.p[1]+.05,e.p[2]],.05],[[e.p[0],e.p[1]+.13,e.p[2]],.035]];return[...t(this.red),...t(this.maker)]}step(t,e){this.small-=e,this.rush-=e,this.knock-=e;let i=this.fly;if(this.gone<=0&&(this.grow=Math.min(1,this.grow+e*2.2)),this.snowed(e,this.redo),this.broke>0&&(this.r=Math.max(.047,this.r-e*.16),this.progress=0,this.r<=.047&&(this.broke=0)),this.gone>0)this.gone-=e,this.y-=e*.1,this.z+=e*.06,this.grow=Math.max(0,this.grow-e*.75),this.gone<=0&&(this.x=is[0],this.z=is[2],this.y=-.39,this.r=.047,this.vx=this.vz=0,this.grow=0,this.said=0,this.progress=0,this.fade=.8,this.redo=!0,t.emit("puff",is));else if(i.free||!this.stuck&&t.up[1]<.1){i.free||(i.q=this.q,i.start(this.at,[this.vx,0,this.vz])),i.half=this.r,this.yard.solid=this.solids();let n=i.step(t,e,this.yard);this.q=i.q,this.x=i.c[0],this.z=i.c[2],this.y=i.c[1]-this.r,i.on===2&&this.r>.047+.002&&!this.broke&&(this.broke=1,this.fade=.8,this.redo=!1,this.said=0,t.emit("puff",this.at,1),t.emit("undo",this.at)),n&&(this.vx=i.v[0],this.vz=i.v[2])}else if(this.stuck){let n=e*5;if(this.x=Pt(this.x,Ze[0],n),this.z=Pt(this.z,Ze[2],n),this.y=Pt(this.y,-.39-this.r*1.15,n),!this.done&&t.tilt<.55&&Math.abs(this.x-Ze[0])<.02){this.done=!0,this.progress=1,t.emit("home",so),this.red.speed=.22;let r=this.y+this.r*1.93;this.maker.cheer=1,this.red.walk([[.08,-.39,.1],[.13,-.39,.06],[Ze[0],r,.06],[.37,-.39+.01,.07],[.455,-.39+.01,.09]],()=>{this.red.look=so,this.red.cheer=this.maker.cheer=1.3})}}else{let n=t.g[0],r=t.g[2],a=Math.hypot(n,r),o=t.g[1]<-.1,h=o&&a>.1?1.15*(a-.05)/a:0;if(this.vx+=(n*h-this.vx*1.7)*e,this.vz+=(r*h-this.vz*1.7)*e,this.r>=en[0]){let S=(Math.abs(this.z-Ze[2])<.07?Ze[0]:.02)-this.x,C=Ze[2]-this.z,R=Math.hypot(S,C);if(R<.32&&R>.02&&a>.06){let B=.08*e/R*ce(.32,.18,R);this.vx+=S*B,this.vz+=C*B}let I=rm[0]-this.x,U=rm[1]-this.z,D=Math.hypot(I,U),O=ce(am,am*.55,D);if(this.hollow=O>.3,O>0&&a<Jy&&!(n>.12&&Math.abs(r)<n*Qy)){let B=Math.exp(-e*3.4*O);this.vx=(this.vx+I*5*O*e)*B,this.vz=(this.vz+U*5*O*e)*B}}else this.hollow=!1;if(h===0){let S=Math.exp(-e*5);this.vx*=S,this.vz*=S}let l=this.x,c=this.z;this.x+=this.vx*e,this.z+=this.vz*e;let u=0,f=(S,C,R)=>{this.x+=S*R,this.z+=C*R;let I=this.vx*S+this.vz*C;I<0&&(this.vx-=I*S*1.2,this.vz-=I*C*1.2,u=Math.max(u,-I))};for(let[S,C,R]of zl){let I=this.x-S,U=this.z-C,D=Math.hypot(I,U);D<R+this.r&&f(I/D,U/D,R+this.r-D)}for(let[S,C,R,I]of sm){let U=R-S,D=I-C,O=$(((this.x-S)*U+(this.z-C)*D)/(U*U+D*D)),B=this.x-S-U*O,X=this.z-C-D*O,H=Math.hypot(B,X)||1e-6;H<this.r+.008&&f(B/H,X/H,this.r+.008-H)}let m=Math.hypot(this.x,this.z),g=.82-this.r*.6;m>g&&f(-this.x/m,-this.z/m,m-g),u>.08&&t.emit("thud",this.at,u*.8),u>.26&&this.r>.047&&(this.r=Math.max(.047,this.r-(u-.2)*.1),t.emit("puff",this.at,1),this.said&&this.r<en[0]&&(this.said=0,this.knock=5,this.red.play(["no",1.2]),t.emit("undo",this.at)));let v=this.x-l,p=this.z-c,d=Math.hypot(v,p);if(d>1e-6&&(this.q=Ui(Vt(Dt([p/d,0,-v/d],d/this.r),this.q))),d>1e-6){let S=this.r*.75,C=5,R=0;for(let I=0;I<C;I++){let U=(I/(C-1)*2-1)*S,D=this.x-p/d*U,O=this.z+v/d*U;this.trail[this.cell(D,O)]<130&&R++}this.fresh=Math.max(0,R/C-.3)/.7,this.r=Math.min(.106,this.r+d*.046*this.fresh)}let y=this.r*.8,M=Math.floor(((this.x-v/(d||1)*this.r*.8-y)*.5+.5)*He),b=Math.ceil(y*He)+1,E=this.x-v/(d||1)*this.r*.9,w=this.z-p/(d||1)*this.r*.9;if(d>1e-5)for(let S=-b;S<=b;S++)for(let C=-b;C<=b;C++){let R=Math.floor((E*.5+.5)*He)+C,I=Math.floor((w*.5+.5)*He)+S;if(R<0||I<0||R>=He||I>=He)continue;let U=(R+.5)/He*2-1,D=(I+.5)/He*2-1,O=Math.hypot(U-E,D-w)/y;if(O<1){let B=Math.min(255,255*Math.min(1,(1-O)*3)),X=R+I*He;B>this.trail[X]&&(this.trail[X]=B,this.dirty=!0)}}this.y+=(-.39-this.y)*Math.min(1,e*14),this.progress=$((this.r-.047)/(en[0]-.047))*.6,!this.said&&this.r>en[0]&&(this.said=1,t.emit("step",this.at,1));let _=this.x-(Ol(this.z)-Bl(this.z));if(_>-.005){let S=Math.hypot(this.vx,this.vz);this.r>=en[0]&&S>.26?(this.rush=1.6,this.x-=_+.02,this.vx*=-.35,this.r=Math.max(en[0],this.r-.004),t.emit("thud",this.at,.6),t.emit("puff",this.at,1)):this.r>=en[0]?(this.stuck=!0,t.emit("thud",this.at,.8),t.emit("step",this.at,3),this.progress=.9):(this.gone=1.5,this.small=7,this.red.play(["no",1.4],["droop",1.4]),t.emit("plop",this.at),t.emit("splash",this.at,.6),t.emit("undo",this.at))}}if(this.done)this.maker.look=this.red.p,!this.red.walking&&t.rnd()<e*.25&&((t.rnd()<.5?this.red:this.maker).cheer=.42);else{let n=this.side,r=$r[0]-this.x,a=$r[2]-this.z,o=Math.hypot(r,a)||1,h=this.stuck?0:$((this.r+.07-Math.hypot(this.red.p[0]-this.x,this.red.p[2]-this.z))*20);n[0]+=(r/o*h*.5-n[0]*.8*(o>this.r+.1?1:0))*e,n[1]+=(a/o*h*.5-n[1]*.8*(o>this.r+.1?1:0))*e;let l=t.toLocal([0,0,1]),c=Math.hypot(l[0],l[2])||1,u=this.red.p[0]-this.x,f=this.red.p[2]-this.z,m=(u*l[2]-f*l[0])/c,g=this.r+.075-Math.abs(m),v=m+(m-this.lat0)/e*.45;if(this.lat0=m,!this.stuck&&c>.3&&u*l[0]+f*l[2]>0&&g>-.03){let d=(v<0?-1:1)*$(g*25+.75)*1.2*e/c;n[0]+=l[2]*d,n[1]-=l[0]*d}let p=Math.hypot(...n);p>.2&&(n[0]*=.2/p,n[1]*=.2/p),this.red.p=[Math.min($r[0]+n[0],-.02),-.39,$r[2]+n[1]],this.red.look=this.at,this.maker.look=this.red.p}this.red.step(t,e),this.maker.step(t,e)}get at(){return[this.x,this.y+this.r*(this.gone>0?1:this.grow),this.z]}mark(){return this.stuck||this.done||this.gone>0||Math.hypot(this.x-Ze[0],this.z-Ze[2])>.44?null:{p:[Ze[0]-.1,-.39+.1,Ze[2]],k:Math.max(.12,.98*$((this.r-.047)/(en[0]-.047))),miss:this.r<en[0]?{it:"ball",way:"grow"}:this.rush>0?{it:"ball",way:"still",now:!0}:{it:"ball",way:"to",from:this.at,at:Ze}}}nudge(t){if(this.stuck)return t.tilt>.3?Ue(t,0,1,0):null;if(this.gone>0)return null;let e=n=>$(.08+n*.4,.17,.36);if(this.r>=en[0]){let n=this.x>-.14&&Math.abs(this.z-Ze[2])<.12,r=(n?Ze[0]:-.04)-this.x,a=Ze[2]-this.z;return Ue(t,r,a,n?.3:e(Math.hypot(r,a)),1.4,.08)}if(t.t-this.keep>3){this.keep=t.t;let n=-1;for(let r=0;r<16;r++){let a=r*Math.PI/8,o=Math.cos(a),h=Math.sin(a),l=0;for(let c=this.r+.06;c<.56;c+=.05){let u=this.x+o*c,f=this.z+h*c;if(Math.hypot(u,f)>.74||u>Ol(f)-Bl(f)-.2||Math.hypot(u-Ul[0],f-Ul[1])<.3||zl.some(m=>Math.hypot(u-m[0],f-m[1])<m[2]+this.r))break;l+=this.trail[this.cell(u,f)]<130?1:.15}l>n&&(n=l,this.dir=[o,h])}}let i=Ue(t,this.dir[0],this.dir[1],.3,1.4,.1);if(!i&&Math.hypot(this.vx,this.vz)<.02&&t.still>.6){let n=Math.hypot(this.x,this.z)||1;return this.dir=[-this.x/n,-this.z/n],this.keep=t.t+2,Ue(t,this.dir[0],this.dir[1],.3,1.4,.1)}return i}clearOf(){return this.stuck?[]:[{p:Ze,r:.11}]}focus(){let t=this.at;return this.done||this.gone>0?null:this.stuck?wi(this.red):{parts:["ball"],a:[t[0],t[1]-this.r*.5,t[2]],b:[t[0],t[1]+this.r*.3,t[2]],r:this.r*.8}}say(){return this.stuck?"level":this.small>0?"small":this.r>=en[0]?"fit":this.knock>0?"knock":""}finish(t){t.hand.face(Yu),this.stuck=this.done=!0,this.progress=1,this.r=.098,this.x=Ze[0],this.z=Ze[2],this.y=-.39-this.r*1.15,this.red.p=[.455,-.39+.01,.09],this.red.look=so}pose(){return{ball:{p:this.at,q:this.q,s:Math.max(.02,this.r/.1*(this.gone>0?this.grow:this.grow*(2-this.grow))),v:this.grow>.03},red:{p:this.red.pos,q:this.red.q},maker:{p:this.maker.pos,q:this.maker.q}}}view(t){t.setTrail(this.trail,He,this.dirty),this.dirty=!1}};var om=.24,Zu=[0,Math.sin(om),Math.cos(om)];function Ju(s,t,e){let i=-1e9,n=[0,0];for(let r=.2;r<=1.31;r+=.1)for(let a=0;a<16;a++){let o=a*Math.PI/8,h=Math.cos(o),l=Math.sin(o),c=Dt([-l,0,-h],r*yn),u=Vt(c,s.q),f=t(g=>Ht(u,g)),m=Math.min(f,e)-r*.15-(a%4?.04:0);m>i&&(i=m,n=[h*r,l*r])}return n}function Vl(s,t,e,i=!1){let n=s.nudge?.(t)??null,r=t.hand.gx,a=t.hand.gz,o=Math.hypot(r,a),h=re(t.toWorld([0,1,0]),Zu);if(n&&!n.clear&&n.on==="glass"&&h<-.5){let u=Math.hypot(...n.by)||1,f=re(Ht(Dt(ie([-n.by[1],0,-n.by[0]]),u*yn),t.toWorld([0,1,0])),Zu);if(f<h+.25&&f<-.2)return[{on:"glass",from:[0,0],by:Ju(t,m=>re(m([0,1,0]),Zu),-.12),secs:1.3,clear:!0},i]}let l=!!n&&n.on==="turn"&&o>(i?.3:.55),c=Math.min(1,.8/o);return l?[{on:"glass",from:[0,0],by:[-r*c,a*c],secs:1.3},!0]:[n,!1]}var Ku=.8,hm=.34;function Xr(s,t){let[e,i]=s.by,n=s.secs??1.3;if(s.on==="turn"){let c=$(e,-1.05,1.05);return{from:[-Math.sign(c)*Math.min(Math.abs(c)/2,hm),0],by:[c,0],arc:null,secs:n,turn:!0}}let r=t.hand.turnMin<0&&Math.hypot(t.hand.gx,t.hand.gz)<1.1;r&&(Math.abs(e)>Math.abs(i)?i=0:e=0);let a=Math.hypot(e,i);if(r&&e||Math.abs(e)>1.1&&Math.abs(e)>a*.85){let c=$(e,-2.2,2.2)/Ku;return{from:[0,0],by:[0,0],arc:[-c/2,c/2],secs:n}}let o=Math.min(1,1.45/(a||1));[e,i]=Jp(e*o,i*o);let h=Math.hypot(e,i)||1,l=Math.min(h/2,hm);return{from:[-e/h*l,-i/h*l],by:[e,i],arc:null,secs:n}}var ns=(s,t)=>{if(s.arc){let e=s.arc[0]+(s.arc[1]-s.arc[0])*t;return[Math.sin(e)*Ku,Math.cos(e)*Ku]}return[s.from[0]+s.by[0]*t,s.from[1]+s.by[1]*t]};var pi=[0,.115,-.262],ju=[.29,-.335,.3],Hl=[.13,-.335,.35],ss=22,lm=[[1.02,-.4,-.2],[.8,-.4,-.06],[.52,-.4,.055],[.22,-.4,.095],[-.1,-.4,.098],[-.42,-.4,.06],[-.74,-.4,-.05],[-1,-.4,-.2]],jy=[{p:[.655,-.4,.012],a:-66},{p:[-.655,-.4,-.008],a:66}],t_=.045;var cm=jy.map(s=>{let t=s.a*Math.PI/180,e=[Math.sin(t),0,Math.cos(t)];return[...e,e[0]*s.p[0]+e[2]*s.p[2]-t_]}),td=.55,Qu=[-.505,-.335+.372,.34],Gl=[Qu[0],Qu[1]-.018,Qu[2]+.012],Yr=[0,.24,.478],ed=1.3;var rs=Math.PI*2,i_=.4,ao=class{constructor(t){x(this,"done",!1);x(this,"progress",0);x(this,"hint","roll");x(this,"rest",[.18,-.335,.2]);x(this,"dial",pi);x(this,"aside",!1);x(this,"h",18);x(this,"tick",0);x(this,"hold",0);x(this,"train",-1);x(this,"stop",0);x(this,"v",0);x(this,"rail",new ji(lm,16));x(this,"red",new ue(ju,.4));x(this,"maker",new ue(Hl,-1));x(this,"aboard",!1);x(this,"goal",[.62,-.4+.06,.03]);x(this,"phase","wait");x(this,"puff",0);x(this,"loop",0);x(this,"vis",18);x(this,"hopped",!1);x(this,"goodbye",0);x(this,"nose",0);x(this,"set",!1);x(this,"falls",!1);x(this,"lit",0);x(this,"hopIn",0);x(this,"sag",0);x(this,"away",!1);x(this,"flat",!1);this.red.onStep=()=>t.emit("foot",this.red.p),this.red.maxLean=this.maker.maxLean=.4}step(t,e){if(!this.done&&this.phase==="wait"){let a=t.g[0],o=t.g[1],h=Math.hypot(a,o),l=0;if(this.falls)this.h=Math.min(ss,this.h+e*5),this.sag=0,this.h===ss&&(this.falls=!1,this.set=!0,this.v=0,this.vis=ss,t.emit("latch",pi),t.emit("ratchet",pi),t.emit("bell",pi,1.2),t.emit("chime",pi),t.emit("step",pi,1),this.red.play(["wave",.9]),this.maker.play(["wave",.9]));else if(!this.set){if(h>.25){let f=(Math.atan2(a,o)+rs)%rs,m=this.h%12/12*rs,g=f-m;for(;g>Math.PI;)g-=rs;for(;g<-Math.PI;)g+=rs;g<-.04&&g>-2.2&&(l=-.42*Math.tanh(-g*1.8)),g>.02&&g<3.05?this.v+=(Math.min(g*5,5)-this.v)*e*9:this.v*=Math.exp(-e*14),this.h+=this.v*e*12/rs,g<0&&(this.v=0)}{let f=this.sag;this.sag+=(l-this.sag)*Math.min(1,e*7),f>-.12!=this.sag>-.12&&t.emit("ratchet",pi,.5)}let u=Math.floor(this.h*2);u>this.tick&&(this.tick&&t.emit("ratchet",pi),this.tick=u),this.progress=$((this.h-18)/4)*.7,this.h>=ss-i_&&(this.falls=!0)}let c=this.set;c&&(this.lit+=e),this.nose+=$((c?1-.72*ce(.25,1.6,t.tilt):0)-this.nose,-e*1.2,e*.9),this.train=this.nose>0?this.nose*.72:-1,this.nose>.3&&this.chuff(t,e,0);{let u=t.toWorld([1,0,0]);this.flat=Math.abs(Math.atan2(u[1],u[0]))<.28}this.hold=c&&this.flat?this.hold+e:Math.max(0,this.hold-e*3),this.hold>1&&(this.phase="come",this.train=Math.max(0,this.nose*.72),this.progress=.8,t.emit("whistle"),t.emit("step",pi,2))}else this.lit+=e;this.vis+=(this.h-this.vis)*Math.min(1,e*5);let i=this.rail.len,n=i*.64,r=.3;if(this.phase==="come"){let a=n-this.train,o=Math.min(r,.05+a*.75);this.train+=o*e,this.chuff(t,e,o),a<.004&&(this.phase="stand",this.stop=0,t.emit("puff",this.at(0),1.4),this.done&&(this.stop=3))}this.phase==="stand"&&(this.stop+=e,!this.done&&!this.hopped&&this.stop>.7&&(this.hopped=!0,this.red.speed=.19,this.maker.play(["wave",.9]),this.red.look=null,this.red.walk([[this.at(Yr[1])[0]-.02,-.335,.245]],()=>{this.goodbye=1.4,this.red.look=Hl,this.maker.look=this.red.p,this.red.play(["wave",1.2]),this.maker.play(["wave",1.2])})),this.goodbye>0&&(this.goodbye-=e,this.goodbye<=0&&(this.red.look=null,this.hopIn=.001)),this.hopIn>0&&this.hopIn<1&&(this.hopIn=Math.min(1,this.hopIn+e*1.1),this.hopIn===1&&(this.aboard=!0,this.done=!0,this.progress=1,this.stop=0,t.emit("thud",this.red.p,.5),t.emit("whistle"),t.emit("home",ju))),this.done&&this.stop>1.6&&(this.phase="go",this.v=0,this.maker.look=[-.7,-.335,0],this.maker.play(["wave",4]))),this.phase==="go"&&(this.v=Math.min(this.v+e*.06,.26),this.train+=this.v*e,this.chuff(t,e,this.v),this.train>i+.62&&(this.red.visible=!1,this.phase="away",this.loop=9+t.rnd()*5)),this.phase==="away"&&(this.loop-=e,this.loop<0&&(this.phase="pass",this.train=0)),this.phase==="pass"&&(this.train+=.24*e,this.train>i+.55&&(this.phase="away",this.loop=14+t.rnd()*8)),this.done?this.phase!=="stand"&&(this.maker.look=this.phase==="pass"?this.at(0):[-.7,-.335,.1]):(this.hopped||(this.red.look=t.t%9<4?[pi[0],0,pi[2]]:Hl),this.maker.look=this.red.p),this.red.step(t,e),this.maker.step(t,e)}chuff(t,e,i){this.puff-=e*(1.2+i*14),this.puff<0&&(this.puff=1,t.emit("chuff",this.at(0),.3+i*2))}at(t){return this.rail.at($(this.train-t,0,this.rail.len))}get near(){return this.set}say(){return this.done?"":this.phase!=="wait"?"come":this.set?"stop":""}nudge(t){if(this.phase!=="wait")return null;if(this.near){let i=t.toWorld([0,1,0]);return i[0]>.02&&i[1]<-.3?{on:"glass",from:[0,0],by:[1.4,0],secs:1.7}:Ue(t,0,1,0,1.4)}let e=t.toWorld([0,0,1]);return this.away=e[2]<(this.away?.93:.74),this.away?{on:"glass",from:[0,0],by:Ju(t,i=>i([0,0,1])[2],.95),secs:1.4,clear:!0}:{on:"glass",from:[0,0],by:[-1.4,0],secs:1.7}}wheel(){if(this.done||this.phase!=="wait")return null;let t=this.h%24;return{p:pi,r:.178,len:.106,now:this.h+this.sag*12/rs,to:ss,left:this.set?0:(ss-t+24)%24,near:this.set}}level(){return!this.done&&this.phase==="wait"&&this.near?{a:[-.47,-.335+.004,.46],b:[.47,-.335+.004,.46],k:$(this.hold),ok:this.flat}:null}finish(t){this.done=this.aboard=this.hopped=this.set=!0,this.lit=9,this.progress=1,this.h=this.vis=ss,this.red.visible=!1,this.phase="away",this.loop=2,this.maker.look=[-.7,-.335,.1]}clearOf(){return this.phase==="come"||this.phase==="stand"?[{p:this.at(Yr[1]),r:.09}]:[]}focus(){return this.done||!this.red.visible?null:wi(this.red,"bag")}pose(){let t=this.train>=0&&this.phase!=="away",e=l=>{let c=this.train-l,u=this.rail.at($(c,0,this.rail.len)),f=this.rail.tan($(c,.02,this.rail.len-.02));return{p:[u[0],u[1]+.011,u[2]],q:Or([-f[2],0,f[0]],[0,1,0]),v:t&&c>0&&c<this.rail.len,s:ed}},i=e(Yr[1]),n=Ya(this.red.pos,this.red.q),r={p:this.red.pos,q:this.red.q},a=n;if(this.hopIn>0){let l=v=>(v=$(v),v*v*(3-2*v)),c=this.hopIn,u=l((c-.22)/.5),f=Ht(i.q,[.022,.026*ed,0]),m=vn(r.p,[i.p[0]+f[0],i.p[1]+f[1],i.p[2]+f[2]],u),g=Si(r.q,Vt(i.q,Dt([0,1,0],Math.PI)),u);m[1]+=.08*(l(c/.3)-l((c-.68)/.32)),r={p:m,q:g},a=Ya(m,g,.36,.06+.01*l((c-.8)/.2))}let o=this.red.visible,h=l=>Dt([0,0,1],-l/12*rs);return{bag:{...a,v:o},hand:{p:[pi[0],pi[1],pi[2]+.014],q:h(this.h+this.sag*12/rs)},hand2:{p:[Gl[0],Gl[1],Gl[2]+.014*td],q:h(ss),s:td},engine:e(Yr[0]),coach1:i,coach2:e(Yr[2]),red:{...r,v:o},maker:{p:this.maker.pos,q:this.maker.q}}}view(t){t.gate(cm),t.glass.material.uniforms.uBack.value=0;let e=(this.vis%24+24)%24,i=ce(5,8.5,e)*(1-ce(16,19.5,e)),n=Math.exp(-(((e-6.3)/1.7)**2))+Math.exp(-(((e-17.8)/1.9)**2)),r=t.st.u,a=t.sky.material.uniforms,o=(f,m)=>f.value.set(...m),h=1-i,l=vn([.1,.15,.32],[1.3,1.02,.7],i),c=vn(l,[1.15,.52,.26],$(n)*.75);o(r.uKeyCol,c),o(r.uSkyCol,vn(vn([.035,.06,.17],[.24,.4,.62],i),[.26,.2,.34],$(n)*.6)),o(r.uGndCol,vn([.02,.025,.06],[.1,.1,.13],i)),o(a.uTop,vn(vn([.004,.007,.028],[.05,.17,.36],i),[.05,.05,.17],$(n)*.7)),o(a.uLow,vn(vn([.016,.035,.1],[.34,.52,.64],i),[.72,.3,.17],$(n)*.8)),a.uStars.value=ce(.6,1,h)*(1-$(n))*1.1,a.uAlpha.value=Pt(.9,.97,h);let u=ce(.45,.9,h);t.lampK[0]=.25+.75*u,t.lampK[1]=u,t.lampK[2]=.15+.85*u,t.lampK[3]=this.set?.95+1.3*Math.exp(-this.lit*1.4):0,t.relight()}};var Wl=.215,oo=[.4,.135,.2],um=.22,dm=.2,Ks=.118,Js=.1,Zr=64,fm=[0,.9,.22],pm=.8,id=[[.38,-.4,.56],[.22,-.4,.6],[.05,-.4,.5],[0,-.4,.34],[0,-.4,.14],[0,-.4,-.1],[.055,-.4,-.25]],mm=id[0],Kr=[-.055,-.4,-.33];var nd=.42,n_=[[Ks*.8,.004,.007],[Ks*.985,Js,.0085]].flatMap(([s,t,e])=>Array.from({length:16},(i,n)=>[s*Math.sin(n*Math.PI/8),t,s*Math.cos(n*Math.PI/8),e])),lo=class{constructor(t,e){x(this,"done",!1);x(this,"flip",!1);x(this,"progress",0);x(this,"hint","snow");x(this,"low",0);x(this,"v",0);x(this,"d",[0,-1,0]);x(this,"dv",[0,0,0]);x(this,"inn");x(this,"n",0);x(this,"snow");x(this,"red",new ue(mm,0));x(this,"maker",new ue(Kr,0));x(this,"said",0);x(this,"made",!1);x(this,"spill",0);x(this,"loose",0);x(this,"lost",0);x(this,"full",0);x(this,"way",new ji(id,14));x(this,"s",0);x(this,"stop");x(this,"hop",0);x(this,"near",1);x(this,"wave",1);x(this,"hung",new qr(fm,pm));x(this,"gate",!1);x(this,"heap",0);x(this,"down",0);x(this,"upset",0);x(this,"kind",0);for(this.snow=e,e.cling=!0,e.vt=.3,this.inn=new Uint8Array(e.n),this.red.onStep=()=>t.emit("foot",this.red.p),this.maker.maxLean=.4,this.stop=0;this.way.at(this.stop)[2]>.13||this.stop<.1;)this.stop+=.005}get lamp(){return this.hung.lamp}get rope(){return um-Js-.118+.1+this.low*dm}at(t,e,i){let n=this.rope+Js+.118,r=Oi([0,-1,0],this.d),a=Ht(r,[t,e-n,i]);return[oo[0]+a[0],oo[1]+a[1],oo[2]+a[2]]}step(t,e){t.tilt>1.8&&(this.flip=!0),-(t.up[0]*.39+t.up[1]*.9+t.up[2]*.19)>.93?this.down+=e:t.tilt>2.2?this.down=Math.max(this.down,.01):t.tilt<.3&&t.still>3.5&&!this.made&&(this.down=0),t.tilt>2.1?(this.upset+=e,this.upset>2.5&&(this.kind=9)):(this.upset=0,this.kind-=e);let n=this.kind>0?1:0,r=this.d,a=this.dv;for(let d=0;d<3;d++)a[d]+=(t.g[d]*22-a[d]*3.4)*e;let o=a[0]*r[0]+a[1]*r[1]+a[2]*r[2];for(let d=0;d<3;d++)a[d]-=o*r[d],r[d]+=a[d]*e;let h=Math.hypot(...r);for(let d=0;d<3;d++)r[d]/=h;let l=null,c=0;for(let[d,y,M,b]of n_){let E=this.at(d,y,M),w=b-ve(t.grid,...E);w>c&&(l=E,c=w)}if(l){let[d]=Qa(t.grid,...l),y=this.rope+Js*.55+.118,M=ie(he(r,d,c/y)),b=re(a,d);for(let E=0;E<3;E++)r[E]=M[E],b<0&&(a[E]-=d[E]*b*1.2)}let u=this.at(0,0,0),f=this.snow.p,m=[-r[0],-r[1],-r[2]],g=m[0]*t.up[0]+m[1]*t.up[1]+m[2]*t.up[2];if((g<.45||t.up[1]<.05)&&!this.done?this.n&&(this.spill+=e,this.spill>.12&&(this.n>20&&t.emit("undo",u),this.inn.fill(0),this.n=0)):this.spill=0,t.jolt&&(this.loose=t.t+.12),this.n&&!this.made&&t.t<this.loose)for(let d=(t.t*60|0)%9;d<this.inn.length;d+=9)this.inn[d]&&(this.inn[d]=0,this.n--,this.lost=t.t+1.4);for(let d=0;d<this.inn.length;d++){let y=d*3,M=f[y]-u[0],b=f[y+1]-u[1],E=f[y+2]-u[2],w=M*m[0]+b*m[1]+E*m[2];if(this.inn[d]){let _=this.snow.seed[d],S=d*2.4,C=Math.sqrt(_)*Ks*.7,R=this.at(Math.cos(S)*C,.012+_*.02,Math.sin(S)*C);f[y]=R[0],f[y+1]=R[1],f[y+2]=R[2],this.snow.rest[d]=1;continue}if(g>.55&&t.up[1]>.1&&w>0&&w<.24+n*.9&&this.n<Zr*1.3){let _=M*M+b*b+E*E-w*w;if(w>=Js){if(_<.03+n*.55&&t.tilt<1.2+n*.3){let S=e*(n?1.1+.02/(_+.01):1.5),C=n*(.05+.035*this.snow.seed[d]),R=.9+(d%5-2)*.25;f[y]+=(u[0]+m[0]*w+Math.cos(R)*C-f[y])*S,f[y+1]+=(u[1]+m[1]*w-f[y+1])*S,f[y+2]+=(u[2]+m[2]*w+Math.sin(R)*C-f[y+2])*S}}else _<Ks*Ks*1.1&&(this.inn[d]=1,this.n++)}}let v=this.made?1:$(this.n/Zr),p=this.low;if(this.v+=((v-this.low)*9-this.v*5)*e,this.low=$(this.low+this.v*e),Math.floor(this.low*12)!==Math.floor(p*12)&&t.emit("ratchet",oo,.6),Math.floor(this.low*4)>this.said&&(this.said=Math.floor(this.low*4),t.emit("creak",u),t.emit("step",u,this.said)),this.done||(this.progress=this.low*.9,this.full=v>=1&&Math.hypot(...t.w)<1?this.full+e:0,this.full>.6&&!this.made&&(this.made=!0,t.emit("latch",u))),this.hung.step(t,e),this.heap+=($(this.n/Zr)-this.heap)*Math.min(1,e*9),!this.done){let d=this.lamp,y=C=>{let R=this.way.at(C);return Math.hypot(R[0]-d[0],(R[1]-d[1]+.3)*.35,R[2]-d[2])},M=y(this.s),b=this.made&&this.low>.93,E=b?this.way.len:this.stop;this.near=M;let w=0;(this.s>this.stop+.03&&b&&t.tilt<1.2||M<nd&&t.tilt<1.2&&(Math.min(y(this.s+.03),y(this.s+.1),y(this.s+.17))<M-.004&&M>.05||b&&this.s>this.stop-.04))&&(w=1);let _=this.s;this.s=$(this.s+w*.15*e,0,E);let S=this.way.at(this.s);if(this.s!==_){let C=this.way.tan(this.s),R=this.red.gait;this.red.turn(Math.atan2(C[0]*w,C[2]*w),e*8),this.red.gait+=e*5.2,Math.floor(R)!==Math.floor(this.red.gait)&&t.emit("foot",S,.7),this.hop=Math.abs(Math.sin(this.red.gait*Math.PI))*.015}else this.hop=0,this.wave-=e,M>=nd&&M<.85&&t.still>.3&&this.wave<0&&(this.wave=2.4,this.red.play(["wave",1]),t.emit("tick",S,.8));this.red.p=S,!this.gate&&this.s>=this.stop-.01&&(this.gate=!0,t.emit("step",S,2)),this.progress=this.low*.5+.45*this.s/this.way.len,b&&this.s>=this.way.len-.01&&(this.done=!0,this.progress=1,this.hop=0,t.emit("home",Kr),this.red.look=Kr,this.red.cheer=this.maker.cheer=1.3)}this.red.look=this.done?Kr:this.near<.9?[this.lamp[0],-.4,this.lamp[2]]:[0,-.4,-1],this.maker.look=this.red.p,this.done&&!this.red.walking&&t.rnd()<e*.25&&((t.rnd()<.5?this.red:this.maker).cheer=.42),this.red.step(t,e),this.maker.step(t,e)}pool(){let t=this.lamp;return this.done||!this.made?null:{p:[t[0],this.red.p[1]+.005,t[2]],r:.27,on:this.near<nd}}road(){return Array.from({length:120},(t,e)=>this.way.at(this.s+(this.way.len-this.s)*e/119))}mark(t){return this.made||!this.flip?null:{p:this.at(0,.05,0),k:$(this.n/Zr),miss:t.t<this.lost?{it:"snow",way:"still",now:!0}:this.say(t)==="more"?{it:"snow",way:"more"}:null}}say(t){return this.made?"light":this.flip&&this.n>6&&t.tilt<.6&&t.still>1.5?"more":""}nudge(t){if(!this.made)return this.down<4.5?ku(t,[-.39,-.9,-.19],1.4,.2,2.2):Ue(t,0,1,0,1.4,.16,2.3);let e=this.way.at(Math.min(this.s+.16,this.way.len)),i=e[2]-.22;return Ue(t,e[0],i,Math.hypot(e[0],i)*1.1,1.8,.05)}view(t,e){let i=e.toWorld(this.lamp),n=t.st.u,r=.95+.05*Math.sin(e.t*9)*Math.sin(e.t*4.3);n.uPt.value[0].set(i[0],i[1],i[2],.6),n.uPtCol.value[0].set(2.6*r,1.5*r,.62*r),t.halos.l?.position.set(...this.lamp),t.lampK[1]=this.gate||this.done?1:.25,t.relight()}finish(){this.done=this.made=!0,this.low=1,this.n=Zr,this.progress=1,this.said=4,this.s=this.way.len,this.gate=!0,this.red.p=[.055,-.4,-.25],this.red.look=Kr;for(let t=0;t<Math.min(60,this.inn.length);t++)this.inn[t]=1}focus(){return this.done?null:this.made?wi(this.red):{parts:["basket","pile","rope"],a:this.at(0,0,0),b:this.at(0,.07,0),r:Ks*1.05}}pose(){let t=Oi([0,-1,0],this.d),e=this.heap;return{gate:{p:[0,-.4+.012+this.low*Wl,-.1+.02],q:Va()},basket:{p:this.at(0,0,0),q:t},pile:{p:this.at(0,.01+.048*e,0),q:t,s:Pt(.25,1,Math.sqrt(e)),v:e>.004},rope:{p:this.at(0,Js+.118,0),q:t,sy:this.rope},rope2:{p:[0,-.4+.222+this.low*Wl,-.1+.02],q:Va(),sy:Math.max(.01,.2-this.low*Wl*.9)},...this.hung.pose(),red:{p:[this.red.pos[0],this.red.pos[1]+this.hop,this.red.pos[2]],q:this.red.q},maker:{p:this.maker.pos,q:this.maker.q}}}};var je=[-.4,-.385,.3],Es=[.545,.445,.235],co=[.462,.14,.045],as=.135,xm=-.262,Qs=-.352;var Jr=[.352,.14,.075];var sd=[.16,.5],vm=[[.02,.28,.035],[-.1,.02,.04],[-.2,.68,.035],[.08,.6,.04],[-.62,.42,.045],[-.6,.56,.05],[-.7,.02,.04],[-.44,-.1,.04],[-.3,.13,.008]];var Vn=[.038,.0335,.017],ym=s=>{let t=$(s);return t*t*(3-2*t)},uo=class{constructor(t){x(this,"done",!1);x(this,"progress",0);x(this,"hint","up");x(this,"p",[.05,.7,.05]);x(this,"v",[0,0,0]);x(this,"u",[0,1,0]);x(this,"uv",[0,0,0]);x(this,"red",new ue(je,.6));x(this,"maker",new ue(co,-.4));x(this,"ride",0);x(this,"off",0);x(this,"near",0);x(this,"touch",0);x(this,"spin",0);x(this,"hold",0);x(this,"wave",0);x(this,"has",!1);x(this,"bag",[sd[0],-.4,sd[1]]);x(this,"bv",[0,0]);x(this,"byaw",.5);x(this,"fly",new zn(Vn));x(this,"asked",0);x(this,"k",0);x(this,"yard",{open:(t,e)=>Math.hypot(t,e)<.8&&Math.hypot(t+.65,e-.49)>.1&&e>-.12&&Math.hypot(t-.43,e+.01)>.44,top:-.26,to:[-.12,.46],solid:[]});x(this,"turned",Va());x(this,"back",1);x(this,"slope",[0,0]);this.red.onStep=()=>t.emit("foot",this.red.p),this.maker.maxLean=.4,this.red.maxLean=.45}seat(t=xm){return[this.p[0]+this.u[0]*t,this.p[1]+this.u[1]*t,this.p[2]+this.u[2]*t]}get free(){return this.fly.free}slide(t,e){let i=this.bag,n=this.bv;if(this.has){this.k=Math.min(1,this.k+e*1.6);return}let r=this.fly;if(!r.free&&t.up[1]<.29&&(r.q=this.bagQ,r.start([i[0],i[1]+Vn[1],i[2]],[n[0],0,n[1]])),r.free){let p=this.red.p,d=this.p,y=this.u;this.yard.solid=[[[p[0],p[1]+.05,p[2]],.05],[[p[0],p[1]+.14,p[2]],.038],[d,as],[[d[0]+y[0]*(Qs+.03),d[1]+y[1]*(Qs+.03),d[2]+y[2]*(Qs+.03)],.075]];let M=r.step(t,e,this.yard),b=Ht(r.q,[0,1,0]),E=r.c;if(this.bag=[E[0]-b[0]*Vn[1],E[1]-b[1]*Vn[1],E[2]-b[2]*Vn[1]],!M)return;let w=Ht(r.q,[1,0,0]);this.byaw=Math.atan2(-w[2],w[0]),this.turned=r.q,this.back=0,this.bag=[E[0],E[1]-Vn[1],E[2]],this.bv=[r.v[0],r.v[2]]}this.back=Math.min(1,this.back+e*5);let a=t.g[0],o=t.g[2],h=Math.hypot(a,o),l=t.g[1]<-.1,c=l&&h>.2?1.05*(h-.12)/h:0;if(n[0]+=(a*c-n[0]*1.7)*e,n[1]+=(o*c-n[1]*1.7)*e,!c){let p=Math.exp(-e*4.5);n[0]*=p,n[1]*=p}let u=i[0]+n[0]*e,f=i[2]+n[1]*e,m=0,g=(p,d,y)=>{u+=p*y,f+=d*y;let M=n[0]*p+n[1]*d;M<0&&(n[0]-=M*p*1.2,n[1]-=M*d*1.2,m=Math.max(m,-M))};for(let[p,d,y]of vm){let M=u-p,b=f-d,E=Math.hypot(M,b)||1e-6;E<y+.042&&g(M/E,b/E,y+.042-E)}{let p=u-.43,d=f+.01,y=Math.hypot(p,d);y<.44&&g(p/y,d/y,.44-y);let M=Math.hypot(u,f);M>.8&&g(-u/M,-f/M,M-.8),f<-.12&&g(0,1,-.12-f)}m>.08&&t.emit("thud",[...i],m*.7);let v=Math.hypot(n[0],n[1]);if(v>.03){let p=Math.atan2(n[0],n[1])+Math.PI/2-this.byaw;p-=Math.round(p/Math.PI)*Math.PI,this.byaw+=p*e*2.5}if(i[0]=u,i[2]=f,t.grid){let p=Math.cos(this.byaw),d=Math.sin(this.byaw),y=[[0,0],[1,1],[1,-1],[-1,1],[-1,-1],[1,0],[-1,0]].map(([R,I])=>{let U=R*Vn[0],D=I*Vn[2],O=p*U+d*D,B=-d*U+p*D;return[O,B,$(Xa(t.grid,u+O,f+B,-.29),-.44,-.29),R,I]}),M=(y[1][2]+y[2][2]-y[3][2]-y[4][2])/4/Vn[0],b=(y[1][2]+y[3][2]-y[2][2]-y[4][2])/4/Vn[2],E=$(M*p+b*d,-.6,.6),w=$(-M*d+b*p,-.6,.6),_=Math.min(1,e*14),S=this.slope;S[0]+=(E-S[0])*_,S[1]+=(w-S[1])*_;let C=Math.max(...y.map(R=>R[2]-R[0]*S[0]-R[1]*S[1]))-.001;i[1]+=(C-i[1])*(C>i[1]?1:Math.min(1,e*20))}Math.hypot(u-je[0],f-je[2])<.17&&v<.42&&(this.has=!0,this.k=0,t.emit("step",je,1),t.emit("latch",je),this.red.play(["wave",.7]))}step(t,e){this.slide(t,e);let i=this.p,n=this.v,r=t.flow(i),a=this.done;if(a)for(let m=0;m<3;m++)i[m]+=(Es[m]-i[m])*e*2.5;else{for(let m=0;m<3;m++)n[m]+=(t.up[m]*1.25-(n[m]-r[m]*.35)*2.3)*e,i[m]+=n[m]*e;i[0]>.2&&i[2]<.06&&i[1]>-.1&&i[1]<.62&&(n[0]-=e*.9,n[1]+=e*1.6,n[2]+=e*1.4)}let o=0,h=(m,g)=>{let v=n[0]*m[0]+n[1]*m[1]+n[2]*m[2];for(let p=0;p<3;p++)i[p]+=m[p]*g,v<0&&(n[p]-=v*m[p]*1.25);-v>o&&(o=-v)},l=Math.hypot(...i),c=.875-as;if(l>c&&h([-i[0]/l,-i[1]/l,-i[2]/l],l-c),t.grid&&!a){let m=zr(t.grid,...i);for(let g of[m,[0,1,0],[m[0]*.8,.6,m[2]*.8]]){let v=ve(t.grid,i[0]-g[0]*as,i[1]-g[1]*as,i[2]-g[2]*as);v<.004&&h(g,Math.min(.02,(.004-v)*1.5))}}if(!a){for(let[m,g]of[[this.red.p,!this.ride],[this.maker.p,!0]])if(g)for(let v of[.05,.1,.155])for(let[p,d]of[[0,as],[Qs+.03,.08]]){let y=[i[0]+this.u[0]*p-m[0],i[1]+this.u[1]*p-m[1]-v,i[2]+this.u[2]*p-m[2]],M=Math.hypot(...y)||1,b=d+(v>.15?.035:.048)-M;b>0&&h([y[0]/M,y[1]/M,y[2]/M],Math.min(.012,b))}}o>.07&&t.t-this.touch>.35&&(this.touch=t.t,t.emit("thud",[...i],o*.6));for(let m=0;m<3;m++)this.uv[m]+=((t.up[m]-this.u[m])*30-this.uv[m]*4.5)*e,this.u[m]+=this.uv[m]*e;let u=Math.hypot(...this.u);for(let m=0;m<3;m++)this.u[m]/=u;this.spin+=e*.12;let f=this.seat();if(!this.ride&&!this.done){let m=[this.red.p[0],this.red.p[1]+.12,this.red.p[2]],g=On(f,m);if(this.near=g,!this.has&&g<.55&&t.up[1]<0&&this.asked<=0&&(this.asked=9,this.red.play(["no",1.1]),t.emit("ask",this.red.p)),this.asked-=e,this.has&&g<.62&&t.up[1]<.2){let v=e*.9/Math.max(g,.1);for(let p=0;p<3;p++)n[p]+=(m[p]-f[p])*v;this.wave<0&&(this.wave=1.6,this.red.play(["wave",1]))}this.wave-=e,this.has&&g<.38&&Math.hypot(...n)<.24&&(this.ride=.001,t.emit("step",f,2),t.emit("puff",f))}if(this.ride>0&&this.ride<1&&(this.ride=Math.min(1,this.ride+e*1.3),this.ride===1&&t.emit("chime",f)),!this.done){let m=On(i,Es);if(this.ride===1&&m<.22){let g=e*.6;for(let v=0;v<3;v++)n[v]+=(Es[v]-i[v])/Math.max(m,.1)*g;this.wave<0&&(this.wave=1.6,this.maker.play(["wave",1]))}this.ride&&(this.wave-=e),this.progress=this.ride?.6+.35*$(1-m/1.1):this.has?.3+.25*$(1-this.near/1.2):.25*$(1-Math.hypot(this.bag[0]-je[0],this.bag[2]-je[2])),this.hold=this.ride===1&&m<.13&&Math.hypot(...n)<.16?this.hold+e:0,this.hold>1.7&&(this.done=!0,this.progress=1,this.off=.001,t.emit("home",Jr),t.emit("settle",Jr),this.maker.cheer=1.3)}this.off>0&&this.off<1&&(this.off=Math.min(1,this.off+e*.9),this.off===1&&(this.red.p=[...Jr],this.red.look=co,this.red.cheer=this.maker.cheer=1.3)),this.ride||(this.red.look=this.has?[i[0],je[1],i[2]]:[this.bag[0],je[1],this.bag[2]]),this.maker.look=this.done?this.red.p:[i[0],co[1],i[2]],this.off===1&&t.rnd()<e*.25&&((t.rnd()<.5?this.red:this.maker).cheer=.42),this.red.step(t,e),this.maker.step(t,e)}met(){return this.off>=1}clearOf(){return this.done||!this.has?[]:[{p:this.p,r:as},{p:this.seat(),r:.06},...this.ride?[{p:Es,r:as}]:[]]}focus(){if(this.done)return null;if(!this.has){let t=Ht(this.bagQ,[0,.067,0]),e=this.bag;return{parts:["bag"],a:[...e],b:[e[0]+t[0],e[1]+t[1],e[2]+t[2]],r:.038}}return{parts:this.ride?["balloon","red","bag"]:["balloon"],a:this.seat(Qs),b:this.seat(.09),r:.11}}get bagQ(){if(this.free)return this.fly.q;let[t,e]=this.slope,i=Math.hypot(t,e,1),n=Vt(Oi([0,1,0],[-t/i,1/i,-e/i]),Dt([0,1,0],this.byaw));return this.back<1?Si(this.turned,n,this.back):n}mark(){if(!this.has||this.ride>0&&this.ride<1)return null;let t="balloon",e=On(this.p,Es);return this.ride?{miss:e>=.13?{it:t,way:"to",from:[...this.p]}:this.hold?null:{it:t,way:"still"},p:Es,k:.8*$(1-(e-.13)/1)+.2*$(this.hold/1.7)}:{miss:this.near>=.38?{it:t,way:"to",from:this.seat()}:{it:t,way:"still"},p:[je[0],je[1]+.1,je[2]],k:$(1-(this.near-.36)/1)}}say(){return this.has?this.ride<1?"up":"home":""}nudge(t){return this.has?this.ride>0&&this.ride<1?null:this.ride?Uu(t,[.8,.6,.32],1.6,.1):Uu(t,[je[0]-this.p[0],Math.min(-.25,je[1]-this.p[1]),je[2]-this.p[2]],1.6,.15,1.6):Ue(t,je[0]-this.bag[0],je[2]-this.bag[2],.48)}finish(){this.has=!0,this.k=1,this.done=!0,this.progress=1,this.ride=this.off=1,this.p=[...Es],this.red.p=[...Jr],this.red.look=co}hop(t,e,i,n){let r=this.u,a=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],o=Ht(i,[1,0,0]),h=Ht(i,[0,0,1]),l=a[0]*o[0]+a[1]*o[1]+a[2]*o[2],c=a[0]*h[0]+a[1]*h[1]+a[2]*h[2],u=Math.abs(l)>Math.abs(c)?o.map(w=>w*Math.sign(l)):h.map(w=>w*(Math.sign(c)||1)),f=(w,_)=>[0,1,2].map(S=>e[S]+u[S]*w+r[S]*_),m=[t,t,f(.19,.055),f(.085,.052),e,e],g=Math.min(2.9999,n*3),v=Math.floor(g),p=g-v,d=[0,1,2].map(w=>{let[_,S,C,R]=[m[v][w],m[v+1][w],m[v+2][w],m[v+3][w]];return .5*(2*S+(C-_)*p+(2*_-5*S+4*C-R)*p*p+(3*S-_-3*C+R)*p*p*p)}),y=this.p,M=[0,1,2].map(w=>d[w]-e[w]),b=M[0]*u[0]+M[1]*u[1]+M[2]*u[2],E=1-.34*$(1-Math.abs(b-.075)/.11)*ym(n*6)-.1*ym((n-.7)/.3);for(let w=0;w<3;w++)for(let _ of[.03,.08,.145*E]){let S=[d[0]+r[0]*_-y[0],d[1]+r[1]*_-y[1],d[2]+r[2]*_-y[2]],C=Math.hypot(...S),R=.135+.042-C;if(R>0&&b>.1)for(let I=0;I<3;I++)d[I]+=u[I]*R*1.1}return{p:d,sy:E}}pose(){let t=Oi([0,1,0],this.u),e=Vt(t,Dt([0,1,0],this.spin)),i=this.red.pos,n=this.red.q,r=d=>d*d*(3-2*d),a=this.seat(Qs+.012),o=1;if(this.ride>0&&this.off<1){let d=this.off>0,y=d?1-this.off:this.ride,M=r(y),b=this.hop(d?Jr:i,a,e,M);n=Si(n,Vt(t,Dt([0,1,0],this.red.yaw)),r($((M-.35)/.65))),i=b.p,o=b.sy}let h=r($((this.ride-.55)/.45))*(1-r($(this.off/.4))),l=Ya(i,n),c=l.q,u=r(this.k),f=l.p,m=Ht(n,[.103,.012,0]),g=[i[0]+m[0],i[1]+m[1],i[2]+m[2]],v=[0,1,2].map(d=>Pt(f[d],g[d],h)),p=this.has?[Pt(this.bag[0],v[0],u),Pt(this.bag[1],v[1],u)+Math.sin(Math.PI*u)*.05,Pt(this.bag[2],v[2],u)]:[...this.bag];if(this.has&&u<1){let d=p[0]-i[0],y=p[2]-i[2],M=Math.hypot(d,y)||1;M<.106&&(p[0]=i[0]+d/M*.106,p[2]=i[2]+y/M*.106)}return{bag:{p,q:this.has?Si(this.bagQ,c,u):this.bagQ},balloon:{p:this.p,q:e},red:{p:i,q:n,sy:o},maker:{p:this.maker.pos,q:this.maker.q}}}};var js=38*Math.PI/180,tr=1.2,s_=.19,r_=-.13,Gi=.62;var Ti={z:-.075,y:.165,w:.118,h:.118},er={z:.115,w:.09,h:.16},vi=(s,t,e)=>[s_+(s*Math.cos(js)+e*Math.sin(js))*tr,-.385+t*tr,r_+(e*Math.cos(js)-s*Math.sin(js))*tr],a_=vi(-Gi/2-.075,0,er.z),_m=[[-.7,-.385,.02],[-.62,-.385,.22],[-.44,-.385,.38],[-.26,-.385,.42],a_],Mm=vi(.03,0,-.02),As=vi(-Gi/2+.155,0,er.z),rd=vi(-Gi/2+.066,0,er.z),ad=vi(-Gi/2-.044,.004,er.z);var o_=.092,h_=1.25,fo=class{constructor(t,e){x(this,"goal",vi(-Gi/2,Ti.y-.06,Ti.z));x(this,"done",!1);x(this,"progress",0);x(this,"hint","still");x(this,"a",[2.05,2.05]);x(this,"v",[0,0]);x(this,"storm",.75);x(this,"snow");x(this,"way",new ji(_m,14));x(this,"s",0);x(this,"red");x(this,"maker",new ue(Mm,Math.PI+js));x(this,"door",0);x(this,"knock",0);x(this,"rat",1);x(this,"hop",0);x(this,"lx",0);x(this,"lz",0);x(this,"stage",0);x(this,"t",0);x(this,"open",0);x(this,"led",0);x(this,"said",0);x(this,"free",0);x(this,"duck",0);x(this,"wind",.75);x(this,"front",.82);x(this,"pace",0);x(this,"walking",!1);x(this,"touched",!1);x(this,"gust",1.6);x(this,"was",!1);x(this,"top",0);x(this,"stuck",0);x(this,"t10",0);x(this,"path",null);this.snow=e,e.storm=this.storm,this.red=new ue(this.way.at(0),1),this.red.onStep=this.maker.onStep=()=>t.emit("foot",this.red.p,.7),this.maker.maxLean=.35,this.red.maxLean=.45}step(t,e){this.t10+=e;let i=t.hand.held||Math.hypot(...t.w)>1.1;this.gust-=e,i&&!this.done&&(t.hand.held&&(this.touched=!0),this.was||(this.gust=.7)),this.was=i;let n=!this.done&&(i||this.gust>0);n?(this.free>0&&t.emit("puff",this.red.p),this.free=0):this.free+=e;for(let r=0;r<2;r++){let a=this.a[r],o=2.05-(n?.22+.16*Math.sin(this.t10*17+r*2):0);this.v[r]+=((o-a)*90-this.v[r]*9)*e,this.a[r]=$(a+this.v[r]*e,0,2.85)}this.open=$(Math.min(this.a[0],this.a[1])/1.25),this.led+=((n?.35:1)-this.led)*e*(n?7:4),this.touched&&!n&&this.free>.35&&!this.said&&(this.said=1,t.emit("step",vi(-Gi/2,Ti.y,Ti.z),1)),this.wind+=((n?1:0)-this.wind)*e*(n?9:4.5),this.storm+=((n?1:0)-this.storm)*e*(n?8:this.free<.8?2:1.1),this.snow.storm=this.storm>.08?this.storm:0,this.duck+=((n?1:0)-this.duck)*e*(n?14:9),n&&(this.rat-=e,this.rat<0&&(this.rat=.5+t.rnd()*1.4,t.emit("tick",vi(-Gi/2,Ti.y,Ti.z),1)));{let r=!n&&!this.done?Math.max(-.05,this.s/this.way.len-.09):this.done?.55:.82;this.front+=(r-this.front)*e*(n?7:3.2)}if(this.done)this.t+=e,this.stage===1&&(this.red.look=As,this.t>.8&&(this.stage=2,this.maker.speed=.16,this.maker.look=null,this.maker.walk([vi(-.06,0,.1),As],()=>{this.stage=3,this.t=0,t.emit("door",As),t.emit("lamp",As)}))),this.stage===3&&(this.door=Math.min(1,this.door+e*1.1),this.maker.look=this.red.p,this.t>1.1&&(this.stage=4,t.emit("home",As),this.red.speed=.1,this.maker.speed=.11,this.maker.walk([rd]),this.red.walk([ad],()=>{this.stage=5,this.t=0,this.red.look=As,this.maker.look=this.red.p}))),this.stage===5&&t.rnd()<e*.18&&(this.maker.cheer=.42);else{let r=this.way.len,a=t.up[1]>.28,o=this.s;this.walking=this.free>.28&&a,this.pace+=((this.walking?1:0)-this.pace)*e*(this.walking?7:16),n?this.s=Math.max(0,this.s-e*h_):this.walking&&(this.s=Math.min(r,this.s+o_*Math.max(.25,this.pace)*e));let h=this.way.at(this.s),l=this.way.tan(this.s);if(this.s!==o){let f=this.red.gait;this.red.gait+=e*4.8,Math.floor(f)!==Math.floor(this.red.gait)&&t.emit("foot",h,.8),this.hop=Math.abs(Math.sin(this.red.gait*Math.PI))*.013*(n?.4:1)}else this.hop=0;let c=vi(-Gi/2,0,Ti.z),u=this.walking&&this.free>.7||n?Math.atan2(l[0],l[2]):Math.atan2(c[0]-h[0],c[2]-h[2]);this.red.look=null,this.red.turn(u,e*7),this.red.p=h,this.progress=.95*this.s/r,this.progress>this.top+.004?(this.top=this.progress,this.stuck=0):this.stuck+=e,this.s>=r-.004&&(this.done=!0,this.walking=!1,this.progress=1,this.stage=1,this.t=0,this.hop=0,t.emit("tap",h))}this.red.step(t,e),this.maker.step(t,e),this.lx+=(this.red.lx*1.5-this.lx)*e*6,this.lz+=(this.red.lz*1.5-this.lz)*e*6}mark(){return null}say(t){return t.up[1]<=.28?"up":this.touched?"rest":""}calm(){return this.walking?2:this.stuck<10?1:0}nudge(t){return t.up[1]<=.28?Ue(t,0,1,0):null}finish(t){this.done=!0,this.progress=1,this.a=[2.6,2.6],this.open=this.led=1,this.storm=0,this.snow.storm=0,this.stage=5,this.door=1,this.s=this.way.len,this.said=1,this.red.p=[...ad],this.red.look=As,this.maker.p=[...rd],this.maker.look=this.red.p}get low(){return 1-.15*this.duck}get rq(){let t=this.duck;return t<.01?this.red.q:Vt(this.red.q,Dt([1,0,0],.26*t+.03*t*Math.sin(this.t10*21)))}at(t){let e=this.red.pos,i=Ht(this.rq,[t[0],t[1]*this.low,t[2]]);return[e[0]+i[0],e[1]+this.hop+i[1],e[2]+i[2]]}get hand(){let t=this.at($a);return[t[0],t[1]-.013,t[2]]}met(){return this.stage===5}focus(){return this.done?null:wi(this.red,"arm","lan")}pose(){let t=Dt([0,1,0],js),e=this.red.pos,i=this.red,n=Math.hypot(i.lx,i.lz),r=Pt(.38,2.93,ce(0,1,this.duck)),a=Ti.w/2+.002;return{leafA:{p:vi(-Gi/2-.007,Ti.y,Ti.z-a),q:Vt(t,Dt([0,1,0],-this.a[0])),s:tr},leafB:{p:vi(-Gi/2-.007,Ti.y,Ti.z+a),q:Vt(t,Dt([0,1,0],this.a[1])),s:tr},door:{p:vi(-Gi/2+.02,.004,er.z+er.w/2),q:Vt(t,Dt([0,1,0],-this.door*this.door*(3-2*this.door)*1.72)),s:tr},lan:{p:this.hand,q:n>1e-4?Dt([i.lz,0,-i.lx],n*.8):[0,0,0,1]},red:{p:[e[0],e[1]+this.hop,e[2]],q:this.rq,sy:this.low},arm:{p:this.at([-.0325,.0955,.003]),q:Vt(this.rq,Oi([0,-1,0],[-Math.sin(r),-Math.cos(r),.22]))},maker:{p:this.maker.pos,q:this.maker.q}}}sound(){return{storm:this.wind*1.15,fire:.6}}view(t,e){let i=e.toWorld(this.hand),n=t.st.u,r=.93+.07*Math.sin(e.t*9)*Math.sin(e.t*4.3);n.uPt.value[0].set(i[0],i[1]-.02,i[2],.17),n.uPtCol.value[0].set(1.9*r,1.05*r,.4*r);{let a=.94+.06*Math.sin(e.t*2.3);t.way(this.path??=[...[0,.2,.4,.6,.8,1].map(o=>{let h=this.way.at(o*this.way.len);return[h[0],h[2],o*.9]}),(o=>[o[0],o[2],1])(vi(-Gi/2-.09,0,Ti.z))],this.front,this.led*a*(.55+.45*ce(.6,.1,this.storm)))}t.st.u.uMist.value.set(.115,.15,.235,.62*ce(.25,1,this.storm)),t.lampK[0]=1,t.lampK[1]=.85*ce(.1,.75,(Math.min(1.25,this.a[0])+Math.min(1.25,this.a[1]))/2.5)+.15*ce(.6,1,this.led),t.lampK[2]=this.door,t.relight()}};var od=[-.6,-.165,.06],Rs=[.47,-.055,.05],os=[.57,-.055,.09],Ei=.425,ql=s=>s<-.5?-.165:Math.max(-.165-(s+.5)*.92,-.68);var l_=[.462,-.055,.06],c_=1.5,u_=2.6,po=class{constructor(t){x(this,"done",!1);x(this,"progress",0);x(this,"hint","still");x(this,"n",[0,1,0]);x(this,"ice",0);x(this,"hard",!1);x(this,"crack",0);x(this,"soft",0);x(this,"red",new ue(od,1.4));x(this,"maker",new ue(os,-1.4));x(this,"trip","none");x(this,"tried",!1);x(this,"short",0);x(this,"strain",0);x(this,"shaken",0);x(this,"woke",!1);this.red.onStep=()=>t.emit("foot",this.red.p),this.maker.maxLean=.4}y(t,e){return(-.25-this.n[0]*t-this.n[2]*e)/this.n[1]}shore(){let t=-.5;for(;t<.3&&ql(t)>this.y(t,.05);)t+=.004;return t}get ramp(){let t=this.y(Ei,.05);return this.hard&&this.n[1]>.7&&Math.abs(this.n[2])<.3&&t>-.055-.085&&t<-.055+.1}step(t,e){if(this.crack=Math.max(0,this.crack-e*.8),this.hard){if(!this.done){this.strain=$(this.strain+t.jolt*.34-.22*e);let i=this.n[1]>.985;(this.strain>=1||t.tilt>(i?.4:1.2))&&(this.hard=!1,this.crack=1,this.tried=!1,this.ice=0,this.soft=.9,this.strain=0,this.progress=0,t.emit("crack",[0,-.25,0]),t.emit("splash",[0,-.25,0]),this.trip!=="none"&&this.flee())}}else{let i=1-Math.exp(-e*9),n=t.toLocal([-t.slosh[0],1,-t.slosh[1]]);this.n=ie(he(this.n,[n[0]-this.n[0],n[1]-this.n[1],n[2]-this.n[2]],this.soft>0?i*.35:i)),this.soft=Math.max(0,this.soft-e),t.tilt>.12&&(this.woke=!0),t.still>(this.woke?c_:7)&&!t.hand.turning&&t.up[1]>.25&&!this.done?(this.ice===0&&t.emit("freeze",[0,-.25,0]),this.ice=Math.min(1,this.ice+e/u_),this.ice>=1&&(this.hard=!0,this.strain=0,t.emit("chime",[0,-.25,0]),this.ramp&&(t.emit("step",Rs,2),this.progress=.6))):this.ice=Math.max(0,this.ice-e*1.6)}if(this.hard&&!this.done&&t.tilt<.3&&this.trip==="none"){let i=this.shore();if(this.ramp){this.trip="over",this.red.speed=.17;let n=[i,ql(i),.05],r=[Ei-.01,Math.max(this.y(Ei-.01,.05),-.055-.06),.05];this.red.walk([[-.5,-.165,.05],n,r,Rs],()=>{this.done=!0,this.progress=1,t.emit("home",os),this.red.look=os,this.maker.look=this.red.p,this.red.cheer=this.maker.cheer=1.3})}else if(!this.tried&&this.n[1]>.75&&Math.abs(this.n[2])<.4&&this.y(Ei-.07,.05)<-.055){this.trip="out",this.tried=!0,this.maker.walk([l_]),t.emit("ask",this.red.p),this.red.speed=.19;let n=[i,ql(i),.05],r=[Ei-.07,this.y(Ei-.07,.05),.05];this.red.walk([[-.5,-.165,.05],n,r],()=>{this.red.look=os,this.red.play(["reach",1.7],["no",1.2],["droop",3.4]),this.maker.play(["bend",2.8],["droop",1]),this.shaken=3.1,this.short=7})}}this.trip==="out"&&this.shaken>0&&(this.shaken-=e,this.shaken<1.4&&this.shaken+e>=1.4&&t.emit("undo",this.red.p),this.shaken<=0&&this.flee(.15)),this.short-=e,this.done||(this.maker.look=this.red.p),this.trip==="none"&&(this.red.look=[os[0],this.red.p[1],os[2]]),this.done&&t.rnd()<e*.25&&((t.rnd()<.5?this.red:this.maker).cheer=.42),this.red.step(t,e,t.tilt<.8||this.trip==="back"),this.maker.step(t,e)}flee(t=.8){this.trip="back",t>.5&&this.red.play(),this.maker.walk([os]),this.red.speed=t,this.red.walk([[-.45,-.18,.05],od],()=>{this.trip="none"})}rim(){return this.y(Ei,.05)- -.055}mark(t){if(this.hard||t.tilt<.08)return null;let e=this.rim(),i=Math.abs(this.n[2])-.3,n=Math.max(-.085-e,e-.1,Math.abs(this.n[2])-.3,0);return{p:[Ei+.02,-.055+.04,.05],k:n?.6*$(1-n/.22):.62+.38*this.ice,miss:n?i===n?{it:"globe",way:"to",dir:[0,-t.toWorld([0,1,0])[2]]}:{it:"water",way:e<0?"up":"down",big:n>.08}:this.ice?null:{it:"water",way:"still"}}}say(t){let e=this.rim(),i=e>-.085&&e<.1&&Math.abs(this.n[2])<.3;return this.trip==="over"?"go":this.hard?this.ramp?"set":e>0?"over":"short":i?"wait":t.tilt>.2&&e>=.1?"high":t.tilt>.2?"low":""}need(t){if(this.done||this.ramp||!this.hard&&t.tilt<.12||this.hard&&this.trip==="out"&&this.shaken<=0)return null;let e=-.055-.03,i=this.rim();return{a:[Ei-.36,e,.05],b:[Ei-.012,e,.05],from:(this.hard||t.tilt>.12)&&(i<-.085||i>.1)?[Ei-.18,this.y(Ei-.18,.05),.05]:null}}nudge(t){let e=this.say(t),i=t.toWorld([0,1,0]);if(e==="wait"||e==="go")return null;if(e==="set")return{on:"glass",from:[i[0]*.5,0],by:[-i[0],i[2]],secs:1.6};if(this.hard)return{on:"glass",from:[-.3,0],by:[Math.sign(t.hand.gx||1)*1.15-t.hand.gx/1.18,0]};let n=-this.rim()+.01,r=(.49-t.hand.gx)/1.18;return Math.abs(r)>.62?{on:"glass",from:[0,0],by:[$(r,-1.4,1.4),i[2]],secs:1.7}:{on:"glass",from:[-n*.7,0],by:[Math.sign(n)*$(Math.abs(n)*1.7,.2,.55),i[2]],secs:1.5}}finish(){this.done=this.hard=!0,this.ice=this.progress=1;let t=-28*Math.PI/180;this.n=[Math.sin(t),Math.cos(t),0],this.red.p=[...Rs],this.red.look=os,this.maker.look=Rs}clearOf(){return this.done?[]:[{p:[Rs[0],Rs[1]+.06,Rs[2]],r:.08}]}focus(){return this.done?null:wi(this.red)}pose(){return{red:{p:this.red.pos,q:this.red.q,sy:this.red.tall},maker:{p:this.maker.pos,q:this.maker.q,sy:this.maker.tall}}}view(t,e){let i=Ht(e.q,this.n);t.setPlaneN(i,-.25);let n=t.surf.material.uniforms;n.uIce.value=this.hard?1.25:this.ice*1.05,n.uCrack.value=this.strain,n.uIceO.value.x=Ei+.03,this.hard&&(n.uRough.value=0)}sound(){let t={ice:!this.hard&&this.ice>0?.5:0};return this.hard&&(t.slosh=0),t}};var bm=[{id:"g1",make:s=>new Ka(s),snow:1800,turn:.08},{id:"g2",make:s=>new Ja(s),snow:1100,waterH:-.3,turn:.4,turnMin:-2.75},{id:"g3",make:s=>new eo(s),snow:1300,turn:.08},{id:"g4",make:s=>new io(s),snow:1200,turn:.08},{id:"g5",make:s=>new ro(s),snow:1e3,turn:.08},{id:"g6",make:s=>new po(s),snow:1200,waterH:-.25,turn:.08},{id:"g7",make:s=>new ao(s),snow:1e3,turn:.08},{id:"g8",make:(s,t)=>new lo(s,t),snow:900,needsSnow:!0,turn:.1},{id:"g9",make:s=>new uo(s),snow:900,turn:.12},{id:"g10",make:(s,t)=>new fo(s,t),snow:2600,turn:.08}];var d_={g1:{mood:{key:"#ffd9a8",keyI:1.42,sky:"#6f97c4",skyI:.5,gnd:"#4a4560",gndI:.3,top:"#14243c",low:"#54748c",air:.93,band:"#2f5f68",lamps:[["#ffab52",1.7]]}},g2:{mood:{key:"#ffd3a0",keyI:1.35,sky:"#86aebc",skyI:.52,gnd:"#3f4c5c",gndI:.3,top:"#2b4a55",low:"#a9a98f",air:.92,band:"#b8862f",water:"#2a6a78",dim:.8,lamps:[["#ffab52",1.7],["#ffd58a",1.5]]}},g3:{mood:{key:"#ffcf9a",keyI:1.3,sky:"#8f93c4",skyI:.52,gnd:"#54414e",gndI:.32,top:"#2f2a4a",low:"#b08a8c",air:.92,band:"#7a4258",lamps:[["#ffab52",1.7],["#ff8a3a",1.7]]}},g4:{ptShadow:!0,mood:{key:"#8fb0ea",keyI:.3,sky:"#5b78b8",skyI:.24,gnd:"#2a2f4c",gndI:.16,top:"#070b1c",low:"#1c2b4c",air:.97,stars:.9,band:"#2b3a6b",lamps:[["#ffab52",1.8],["#ffbf6a",2.2],["#ffbf6a",2.2],["#ffbf6a",2.2]]},dress:s=>{s.halo("l","#ffb45e",.55,.62),Vr.forEach((t,e)=>s.halo("p"+e,"#ffb45e",.34,.36).position.set(t[0],t[1]+.185,t[2]))}},g5:{mood:{key:"#ffe0b4",keyI:1.4,sky:"#86a9cf",skyI:.52,gnd:"#4f4a5c",gndI:.32,top:"#33506e",low:"#d6b79c",air:.9,band:"#566b3a",lamps:[["#ffab52",1.7],["#ff8a3a",2]]}},g7:{mood:{key:"#ffe0b4",keyI:1.3,sky:"#86a9cf",skyI:.5,gnd:"#4f4a5c",gndI:.3,top:"#33506e",low:"#d6b79c",air:.92,band:"#8c5a2e",lamps:[["#ffb560",1.7],["#ffbf6a",2],["#ffd9a0",1.6],["#ffcf70",1.5]]}},g8:{ptShadow:!0,dress:s=>{s.halo("l","#ffb45e",.5,.58)},mood:{key:"#b9a2c0",keyI:.62,sky:"#6f80b4",skyI:.34,gnd:"#3c3650",gndI:.24,top:"#141a38",low:"#6a5876",air:.94,stars:.5,band:"#8a3f2c",lamps:[["#ffab52",2],["#ffbf6a",1.9]]}},g9:{mood:{key:"#ffdcae",keyI:1.45,sky:"#93b6d6",skyI:.56,gnd:"#5a5262",gndI:.32,top:"#2f6284",low:"#ecc9a2",air:.9,band:"#d08a2c",lamps:[["#ffab52",1.7],["#ffbf6a",1.5]]}},g10:{mood:{key:"#93aede",keyI:.42,sky:"#5872a8",skyI:.3,gnd:"#2b3150",gndI:.18,top:"#0a1226",low:"#31466c",air:.96,band:"#a3271f",lamps:[["#ffab52",2],["#ffb055",2.3],["#ffb055",2.2]]}},g6:{mood:{key:"#ffe2c0",keyI:1.25,sky:"#8fbfe0",skyI:.58,gnd:"#46566e",gndI:.32,top:"#24506e",low:"#a5c4d0",air:.9,band:"#4f7f9c",water:"#1f5c7c",dim:.8,lamps:[["#ffab52",1.7]]}}},Ps=bm.map(s=>({...s,...d_[s.id]}));var Sm="tenth-winter-1",wm=()=>{let s={done:[],mute:!1,seen:!1,spun:!1,ended:!1,bend:!1};try{let t=JSON.parse(localStorage.getItem(Sm)||"{}");for(let e of Object.keys(s))typeof t[e]==typeof s[e]&&(s[e]=t[e]);return Array.isArray(s.done)||(s.done=[]),s}catch{return s}},ir=s=>{try{localStorage.setItem(Sm,JSON.stringify(s))}catch{}};var $l=.3,Tm=s=>s*s*s*(s*(s*6-15)+10),Xl=class{constructor(t,e){x(this,"st");x(this,"room");x(this,"mode","title");x(this,"save");x(this,"tiles",[]);x(this,"cur",null);x(this,"idx",-1);x(this,"k",0);x(this,"time",0);x(this,"hover",-1);x(this,"wobble",[]);x(this,"doneT",0);x(this,"metT",0);x(this,"lampK",0);x(this,"fade",0);x(this,"onEvent");x(this,"onMode");x(this,"tick",0);x(this,"tileBudget",2);x(this,"bgOk",!1);x(this,"heldD",6.2);x(this,"radiusPx",100);x(this,"busy",!1);x(this,"tap",null);x(this,"grab",null);x(this,"endT",-1);x(this,"cap");x(this,"known",!1);x(this,"slow",0);x(this,"slow0",0);x(this,"stocked",!1);x(this,"kept",null);x(this,"peer",0);x(this,"peer0",0);x(this,"win",0);x(this,"sight",0);x(this,"sightT",0);x(this,"px",0);x(this,"py",0);x(this,"ctr",null);x(this,"sledDragged",!1);x(this,"cue","quiet");x(this,"think",0);x(this,"quiet",0);x(this,"best",0);x(this,"catY",0);x(this,"fresh",!1);x(this,"rattle",0);x(this,"drawn",[]);x(this,"born",[]);this.cap=e,this.st=new Sl(t,e),this.save=wm()}get n(){return Ps.length}unlocked(t){let e=0;for(let i=0;i<t;i++)this.save.done.includes(i)||e++;return t===this.n-1&&this.n>1?e===0:e<=1}async start(){let t=innerWidth/innerHeight>1.02;await this.furnish(t),this.resize();let e=this.n-1,i=[...Array(this.n).keys()].sort((r,a)=>+(a===e)-+(r===e)||+this.unlocked(a)-+this.unlocked(r)||r-a);await this.makeTile(i.shift());let n=(async()=>{for(let r of i)await this.makeTile(r).catch(a=>this.miss("globe "+(r+1),a)),await new Promise(a=>setTimeout(a,0))})();this.cap?await n:(n.then(()=>{this.stocked=!0}),await this.warm(0,!1).catch(r=>this.miss("warming",r)),n.then(()=>this.warm(3,!0)).catch(r=>this.miss("warming",r)))}miss(t,e){this.bgOk=!1,console.warn("left out: "+t,e)}async warm(t,e){let i=await this.live(t,!0);for(;this.mode!=="title"&&this.mode!=="shelf";)await new Promise(r=>setTimeout(r,400));let n=this.st;e||this.room.draw(n.roomRT,0),n.soften(n.roomRT.texture,1),this.bgOk=!1,this.held(i,this.heldAt(),n.roomRT.texture,.5),n.present(n.outRT.texture),n.r.clear(!0,!1,!1),e?this.kept=i:i.view.dispose()}async furnish(t){let e=await wl(t?"roomw":"roomt");this.room?.dispose();let i=this.room;this.room=new El(this.st,e,t,Ps.length,320),this.catY=this.room.cat[1].position.y,i?this.room.door=i.door:this.save.ended&&(this.room.door=.34),this.drawn=[],this.born=[],this.room.painted=this.save.ended||this.save.done.length===this.n,this.room.near=this.mode==="title"?1:0}async live(t,e){let i=Ps[t],[n,r]=await Promise.all([wl(i.id),wl("base")]),a=n.grid?{n:n.grid.n,f:new Uint8Array(n.buf,n.grid.o,n.grid.n**3)}:null,o=new Rl(a,1),h=new Cl(e?i.snow??1800:420,a),l=i.make(o,h),c=this.save.done.includes(t);o.hand.turnMax=i.turn??9,o.hand.turnMin=i.turnMin??0,c&&(l.finish(o),e||(h.loop=!0));let u=new Tl(this.st,i.id,n,r,i.mood,{snow:h,waterH:i.waterH,ptShadow:i.ptShadow&&e,year:t+1,lod:!e,star:c});i.dress?.(u);let f={w:o,snow:h,pz:l,view:u};for(let m=0;m<(e?40:400);m++)o.step(Yt),l.step(o,Yt),(!e||m>20)&&h.step(o,Yt);return o.events.length=0,f}async makeTile(t){let e=this.tiles[t],i=await this.live(t,!1);this.tiles[t]=i,this.drawn[t]=!1,e?.view.dispose()}resize(){let t=Math.max(innerWidth,2),e=Math.max(innerHeight,2),i=t/e>1.02,n=this.cap?window.CAPDPR??1:Math.min(devicePixelRatio||1,2,Math.sqrt(26e5/(t*e)))*(this.slow?[1,.75,.58][this.slow]:1);if(this.st.size(t,e,n),this.drawn=[],this.room&&i!==this.room.wide&&this.furnish(i).then(()=>this.resize()),!this.room)return;this.room.frame();let r=t/e;this.heldD=Math.max(5.95,4.95/r),this.radiusPx=1/this.heldD/Math.tan(this.st.cam.fov*Math.PI/360)*e/2,this.bgOk=!1}above(){let t=this.cur.w.toWorld([0,1,0]),e=Math.asin($(-t[2],-1,1)),i=e-.12;return this.cur.w.hand.rise*(Math.hypot(i,.09)+i)/2*$(t[1]*1.6)}heldAt(t=Bi){let e=this.heldD,i=new F(0,-.07+Math.sin(t)*e,Math.cos(t)*e),n=this.st.cam.position.clone().addScaledVector(i,-.31),r=this.cur;if(!r||this.win<.001)return n;let a=r.pz.pose(),o=a.maker?.p??[0,0,0],h=r.pz.rest??(a.red&&a.red.v!==!1?a.red.p:o),l=r.w.toWorld([(o[0]+h[0])/2,(o[1]+h[1])/2+.14,(o[2]+h[2])/2]),c=Tm(this.win),u=e*.66;return n.lerp(this.st.cam.position.clone().addScaledVector(new F(l[0],l[1]+Math.sin(t)*u,l[2]+Math.cos(t)*u),-.31),c*.86)}slotAt(t,e){let i=new F,n=-1,r=1;return this.room.slots.forEach((a,o)=>{i.copy(a.pos).project(this.st.cam);let h=(i.x*.5+.5)*innerWidth,l=(.5-i.y*.5)*innerHeight,c=.31/this.room.dist/Math.tan(this.st.cam.fov*Math.PI/360)*innerHeight/2,u=Math.hypot(h-t,(l+c*.1-e)*.9)/(c*1.3);u<r&&(r=u,n=o)}),n}async pick(t){if(this.busy||this.mode!=="shelf")return;if(!this.unlocked(t)){this.wobble[t]=1,this.onEvent?.({t:0,n:"locked"},!0);return}this.busy=!0;let e;try{e=await this.live(t,!0)}catch(i){this.busy=!1,this.miss("globe "+(t+1),i);return}this.cur=e,this.idx=t,this.sledDragged=!1,this.k=0,this.doneT=0,this.known=e.pz.done,this.metT=0,this.win=0,this.think=this.quiet=this.best=0,this.cue="rule",this.busy=!1,this.set("lift"),this.onEvent?.({t:0,n:"lift"},!0)}putBack(t=!0){if(this.mode!=="held"||!this.cur||t&&this.endT>=0)return;this.release();let e=this.cur.w.hand;e.gx=e.gz=0,e.gyaw=e.home+Math.round((e.gyaw-e.home)/(2*Math.PI))*2*Math.PI,this.set("lower"),this.onEvent?.({t:0,n:"lower"},!0)}async again(){if(this.mode!=="held"||this.busy||this.endT>=0)return;this.busy=!0;let t=this.save.done;this.save.done=t.filter(i=>i!==this.idx);let e;try{e=await this.live(this.idx,!0)}catch(i){this.busy=!1,this.miss("again",i);return}finally{this.save.done=t}if(this.mode!=="held"){e.view.dispose(),this.busy=!1;return}this.cur?.view.dispose(),this.cur=e,this.doneT=this.metT=0,this.known=!1,e.view.star.visible=t.includes(this.idx),this.busy=!1}set(t){this.mode=t,this.onMode?.(t)}where(t,e){let i=this.cur;if(!i)return"glass";let[n,r]=this.ray(t,e),a=i.w.toLocal(n),o=i.w.toLocal(r),h=9,l=!1;for(let c=-1.6;c<1.6;c+=.02){let u=-(a[0]*o[0]+a[1]*o[1]+a[2]*o[2])+c,f=[a[0]+o[0]*u,a[1]+o[1]*u,a[2]+o[2]*u],m=Math.hypot(f[0],f[2]),g=Math.max(m-.95,-1.16-f[1],f[1]+.47),v=Math.hypot(...f)-1,p=Math.min(g,v);if(p<h&&(h=p,l=g<v,p<=0))break}return l?"foot":"glass"}ray(t,e){return this.eyed(i=>{let n=this.st.cam,r=new F(t/innerWidth*2-1,1-e/innerHeight*2,.5).unproject(n).sub(n.position).normalize(),a=n.position.clone().sub(i).divideScalar(.31);return[[a.x,a.y,a.z],[r.x,r.y,r.z]]})}eyed(t){let e=Bi+this.peer,i=this.st.cam;i.rotation.set(-e,0,0),i.updateMatrixWorld();let n=t(this.heldAt(e));return i.rotation.set(-Bi,0,0),i.updateMatrixWorld(),n}screen(t,e=!1){let i=this.cur;if(!i||this.mode!=="held")return null;let n=e?t:i.w.toWorld(t);return this.eyed(r=>{let a=new F(...n).multiplyScalar(.31).add(r).project(this.st.cam);return[(a.x*.5+.5)*innerWidth,(.5-a.y*.5)*innerHeight]})}covered(t,e,i){let n=t.w.grid,r=t.w.toLocal(i),a=ie(Le(r,e.a)),o=Le(e.b,e.a),h=bi(ie(Ve(a,ie(o))),e.r*1.15);for(let l of[.12,.5,.95])for(let c of[-1,0,1]){let u=[e.a[0]+o[0]*l+h[0]*c,e.a[1]+o[1]*l+h[1]*c,e.a[2]+o[2]*l+h[2]*c],f=Le(r,u),m=Math.hypot(...f);if(t.view.blocks(he(u,f,e.r*.8/m),r,e.parts))return!0;if(n)for(let g=e.r*.75;g<1.9;g+=.018){let v=u[0]+f[0]/m*g,p=u[1]+f[1]/m*g,d=u[2]+f[2]/m*g;if(v*v+p*p+d*d>.94)break;if(ve(n,v,p,d)<.002||g>e.r*.75+.03&&t.view.thin(v,p,d))return!0}}return r[1]<e.a[1]-.3&&r[1]<-.9*Math.hypot(r[0],r[2])*.3}pair(t){if(t!==this.cur)return null;let e=t.pz.pose(),i=e.red,n=e.maker;if(!t.pz.done||this.known||this.metT>3.2&&!this.grab&&t.w.toWorld([0,1,0])[1]>.97||!i||!n||i.v===!1||t.pz.rest||!this.metT&&t.pz.met?.()!==!1&&!t.pz.red?.walking)return null;let r=[i.p[0],i.p[1]+.1,i.p[2]],a=[n.p[0],n.p[1]+.1,n.p[2]];return Math.hypot(...Le(r,a))>.34?{parts:["red","maker"],a:i.p,b:[i.p[0],i.p[1]+.175,i.p[2]],r:.052}:{parts:["red","maker"],a:r,b:a,r:.085}}see(t,e){let i=t.pz.focus?.()??this.pair(t),n=$(this.time-this.sightT,0,.2);if(this.sightT=this.time,!i){this.sight=0;return}let r=this.st.cam.position.clone().sub(e).divideScalar(.31),a=this.mode==="held"&&this.covered(t,i,[r.x,r.y,r.z]);this.sight=$(this.sight+(a?n*6:-n*2));let o=this.sight;t.view.see(i.parts,t.w.toWorld(i.a),t.w.toWorld(i.b),i.r,o*o*(3-2*o))}figure(){let t=this.cur&&this.mode==="held"?this.cur.pz.focus?.():null;if(!t)return null;let e=this.screen(t.a),i=this.screen(t.b);if(!e||!i)return null;let n=t.r*this.radiusPx*1.1;return{x:(e[0]+i[0])/2,y:(e[1]+i[1])/2,w:Math.abs(e[0]-i[0])/2+n,h:Math.abs(e[1]-i[1])/2+n}}keep(){let t=this.cur,e=this.figure(),i=e?[{...e,k:5}]:[];if(!t||this.mode!=="held")return i;let n=t.pz.pose();for(let r of["red","maker"]){let a=n[r];if(!a||a.v===!1)continue;let o=Ht(a.q,[0,.19*(a.sy??1),0]),h=this.screen(a.p),l=this.screen([a.p[0]+o[0],a.p[1]+o[1],a.p[2]+o[2]]);if(!h||!l)continue;let c=.062*this.radiusPx;i.push({x:(h[0]+l[0])/2,y:(h[1]+l[1])/2,w:Math.abs(h[0]-l[0])/2+c,h:Math.abs(h[1]-l[1])/2+c*.5,k:r==="red"?5:4})}for(let r of t.pz.clearOf?.()??[]){let a=this.screen(r.p);a&&i.push({x:a[0],y:a[1],w:r.r*this.radiusPx,h:r.r*this.radiusPx,k:2})}return i}footAt(){let t=this.cur.w.toWorld([0,1,0]),e=Math.hypot(t[0],t[1])||1;return[this.screen([-t[0]*.86,-t[1]*.86,-t[2]*.86+.9],!0),t[1]/e,t[0]/e]}down(t,e){if(this.endT>=0){this.tap=null,this.mode==="end"&&this.endT>21&&this.rest();return}if(this.tap={x:t,y:e,t:this.time},this.mode==="held"&&this.cur){let i=this.cur.w.hand;ri.on?(this.grab=this.where(t,e),i.grab()):(this.grab=this.where(t,e),this.ctr=null,this.peer0=this.peer,this.ctr=this.at(0,0),i.take(...this.rel(t,e),this.grab==="foot"),this.px=t,this.py=e)}}rel(t,e){let i=this.grab&&this.ctr||this.screen([0,0,0],!0)||[innerWidth/2,innerHeight/2];return[(t-i[0])/this.radiusPx,(i[1]-e)/this.radiusPx]}at(t,e){let i=this.screen([0,0,0],!0)??[innerWidth/2,innerHeight/2];return[i[0]+t*this.radiusPx,i[1]-e*this.radiusPx]}to(t,e){this.px=t,this.py=e,this.idx===0&&this.grab&&this.tap&&Math.hypot(t-this.tap.x,e-this.tap.y)>9&&(this.sledDragged=!0)}pull(){let t=this.cur.w.hand;t.pl&&this.grab&&t.pull(...this.rel(this.px,this.py))}grip(){return this.cur?.w.hand?.pl&&this.grab?[this.px,this.py]:null}move(t,e,i=0){let n=this.cur?.w.hand;if(this.mode!=="held"||!n||!this.grab)return;let r=1.18/this.radiusPx;if(this.grab==="glass")n.drag(t*r,-e*r);else{let[,a,o]=this.footAt();n.spin((t*a+e*o)*r*1.1)}i&&n.spin(-i)}release(){this.grab=null,this.cur?.w.hand.release()}up(t,e){let i=this.tap;if(this.release(),this.tap=null,!(!i||Math.hypot(t-i.x,e-i.y)>9||this.time-i.t>.5))if(this.mode==="shelf"){let n=this.slotAt(t,e);n>=0&&this.here(n)>.3&&this.pick(n)}else this.mode==="held"&&this.poke(t,e)}redAt(){let t=this.cur,e=t?.pz.pose()?.red?.p;return e?this.screen([e[0],e[1]+.19,e[2]]):null}muse(){let t=this.cur;if(t.pz.done||this.endT>=0){this.think=0;return}t.pz.progress>this.best+.08&&(this.best=t.pz.progress,this.quiet=0),this.quiet+=Yt,this.quiet>13&&t.w.hand.idle>2&&(this.quiet=0,this.think=6,this.cue="quiet"),this.think>0&&(this.think-=Yt)}poke(t,e){let i=this.redAt();if(i&&Math.hypot(i[0]-t,i[1]+this.radiusPx*.09-e)<this.radiusPx*.17&&!this.cur.pz.done){this.think=7,this.cue="asked",this.quiet=0,this.onEvent?.({t:0,n:"think"},!0);return}if(!this.cur)return;let n=(t-innerWidth/2)/this.radiusPx,r=-(e-innerHeight/2)/this.radiusPx+.07;Math.hypot(n,r)<1&&this.onEvent?.({t:0,n:"tink",p:[n,r,0]},!0)}step(){this.time+=Yt,this.tick++;let t=this.cur,e=t?t.w.toWorld([0,1,0]):null;(ri.on||this.mode!=="held"||!this.grab&&t.w.hand.idle>.25)&&(this.peer+=(Math.max(e&&(this.mode==="held"||this.mode==="lift")?$(-e[2]-.06,0,.75)*.8*$(e[1]*3):0,this.mode==="held"?this.above():0)-this.peer)*(ri.on||this.mode!=="held"?.07:.025)),this.grab&&this.mode==="held"&&!ri.on&&(this.peer=Math.max(this.peer0,this.above())),this.mode!=="title"&&this.mode!=="end"&&this.room?.near>0&&(this.room.near=Math.max(0,this.room.near-Yt/2.6),this.room.near===0&&(this.drawn=[]),this.room.frame(),this.bgOk=!1),this.lampK+=((this.mode==="title"?0:1)-this.lampK)*Yt*2.2;for(let i=0;i<this.n;i++)this.wobble[i]>0&&(this.wobble[i]=Math.max(0,this.wobble[i]-Yt*1.6));if(this.tick%2===0)for(let i=0;i<this.n;i++){let n=this.tiles[i];!n||i===this.idx&&this.mode!=="shelf"||this.mode==="held"||this.save.done.includes(i)&&(n.w.step(Yt*2),n.pz.step(n.w,Yt*2),n.snow.step(n.w,Yt*2),n.w.events.length=0)}if(!t&&this.mode==="shelf"&&this.stocked&&this.tiles.every((i,n)=>this.here(n)>.99)&&!this.busy&&!this.save.ended&&this.save.done.length===this.n&&this.room.near===0&&(this.endT=0,this.set("end"),this.onEvent?.({t:0,n:"quiet"},!0)),!t&&this.endT>=0&&this.ending(),t){this.grab&&this.pull(),t.w.step(Yt),t.pz.step(t.w,Yt),t.snow.step(t.w,Yt);for(let i of t.w.events)i.n==="ask"&&(this.think=5,this.cue="rule",this.quiet=0),this.onEvent?.(i,!0);t.w.events.length=0,this.endT>=0&&this.ending(),this.mode==="held"&&this.muse();{let i=t.pz.done&&this.mode==="held"&&!this.grab&&t.w.hand.idle>.6&&this.doneT>1.2&&(this.endT<0||this.endT<10.8);if(i&&this.doneT>(t.pz.met?.()===!1?1:2)){let n=t.w.hand,r=Math.exp(-Yt*.9);n.gx*=r,n.gz*=r}(ri.on||!this.grab)&&(this.win=$(this.win+(i?Yt/3.2:-Yt/(this.mode==="lower"?.5:1.1))))}if(this.mode==="lift"&&(this.k=Math.min(1,this.k+Yt/1.25),this.k>=1&&(this.bgOk=!1,this.set("held"))),this.mode==="lower"&&(this.k=Math.max(0,this.k-Yt/1.15),this.k<=0)){let i=this.idx;this.cur=null,this.idx=-1,t.view.dispose(),this.set("shelf"),this.onEvent?.({t:0,n:"settle"},!0),this.bgOk=!1,this.endT>=0&&(this.endT=0,this.set("end"))}if(t.pz.done&&this.mode==="held"){!this.save.done.includes(this.idx)&&(this.save.done.push(this.idx),ir(this.save),this.makeTile(this.idx),this.fresh=this.idx!==this.n-1,this.fresh?this.onEvent?.({t:0,n:"solved"},!0):(this.endT=0,this.release(),this.onEvent?.({t:0,n:"quiet"},!0))),this.doneT+=Yt;let n=t.pz.red;(this.metT||this.known||this.doneT>7||!n?.walking&&t.pz.met?.()!==!1)&&(this.metT+=Yt),!this.known&&this.metT>=$l&&(t.view.star.visible=!0,this.idx!==this.n-1&&this.metT-Yt<$l&&this.onEvent?.({t:0,n:"star"},!0)),this.fresh&&this.doneT>9&&this.metT>5&&t.w.hand.idle>5&&(this.fresh=!1,this.putBack())}}}ending(){let t=this.endT,e=this.endT+=Yt,i=b=>t<b&&e>=b,n=this.room,r=(b,E=1)=>this.onEvent?.({t:0,n:b,a:E},!0);if(this.mode==="held"){i(10.5)&&(r("doorknock"),n.painted=!0,this.bgOk=!1),i(13)&&this.putBack(!1);return}if(this.mode!=="end")return;i(14.45)&&(this.endT+=1.4),i(17.6)&&(this.endT+=2.3);let a=(b,E)=>ce(b,E,e),[o]=n.L.door,h=n.guest,l=n.host,c=wn.guest==="lantern",u=(b,E,w,..._)=>{let S=_.slice(1).map((B,X)=>Math.hypot(B[0]-_[X][0],B[1]-_[X][1])),C=S.reduce((B,X)=>B+X,0),R=$((e-E)/(w-E))*C,I=0;for(;I<S.length-1&&R>S[I];)R-=S[I++];let U=S[I]?R/S[I]:1;b.p.set(Pt(_[I][0],_[I+1][0],U),0,Pt(_[I][1],_[I+1][1],U));let D=e>E&&e<w,O=(e-E)*3.4;b.rock=D?Math.sin(O*Math.PI)*.05:b.rock*.9,b.hop=D?Math.abs(Math.sin(O*Math.PI))*.06:b.hop*.85,D&&Math.floor(O)!==Math.floor(O-Yt*3.4)&&!(b===h&&c)&&r("foot",1)},f=Math.max(o-.63,n.L.benchX+n.L.benchW/2+.7),m=o+.1,g=.1,v=1.06,p=g+Math.sqrt(v*v-(m-f)**2),d=[f+.1,6.6];n.carry=e>14.4,i(.9)&&r("doorknock",.9),n.pan=$((e-1.4)/4.2)*(1-$((e-21.7)/4.6)),i(4.9)&&r("door"),n.swing=a(4.9,6.6)*(1-a(24.6,26.1)),n.door=a(5.1,8.5)*(1-.66*a(24.6,27)),i(26.1)&&r("settle"),i(21)&&(this.save.ended=!0,ir(this.save)),h.on=e<26.9,l.on=e>1.5&&e<26.9,e<21.9?u(h,6.8,9,[o,-1.15],[o,-.45],[m,g]):u(h,21.9,26.8,[m,g],[m+.02,1.5],[d[0]+.75,5.3]),e<6?u(l,1.6,4.6,[f,5.8],[f,p+.55]):e<20.6?u(l,11.4,12.3,[f,p+.55],[f,p]):u(l,20.6,26.7,[f,p],[f,2.5],d);let y=Math.atan2(f-m,p-g),M=.78;h.yaw=Pt(Pt(Pt(M*a(8.9,9.5),y,a(10.6,11.3)),M,a(20,20.7)),-.14,a(21.9,22.7)),l.yaw=Pt(Pt(3.14,y+Math.PI,a(3.6,4.6)),-.1,a(20.5,21.3)),n.down=c?0:a(9.6,10.4)*(1-a(20.8,21.6)),!c&&i(10.3)&&r("thud",.5),e>12.9&&e<14.2&&(l.hop=Math.abs(Math.sin((e-12.9)*4.83))*.1),e>16.2&&e<17.5&&(h.hop=l.hop=Math.abs(Math.sin((e-16.2)*4.83))*.08),n.cat[1].position.y=this.catY+.03*a(2,2.8),i(2.6)&&r("mew"),i(8)&&r("end"),n.frame();for(let b=0;b<this.n;b++)i(27.6+b*.3)&&(this.stir(b),r("chime",.6));e>31.5&&(n.near=$((e-31.5)/4.5)),i(51.7)&&this.rest()}stir(t){let e=this.tiles[t]?.snow;if(e){for(let i=0;i<e.n;i++)if(i%3){let n=e.seed[i]*40,r=Math.sqrt(i%97/97)*.75;e.p.set([Math.cos(n)*r,.1+.5*(i*7%31/31),Math.sin(n)*r],i*3),e.rest[i]=0}}}rest(){this.endT=-1;let t=this.room;t.door=.34,t.guest.on=t.host.on=!1,t.pan=t.swing=0,t.frame(),t.painted=!0,this.bgOk=!1,this.set("shelf")}hear(){let t=this.cur,e={swirl:0,snow:0,slosh:0,storm:0,purr:0,fire:this.lampK,wind:.25,ice:0,held:0};return t&&this.mode!=="lower"&&(e.held=1,e.swirl=t.w.swirl,e.snow=t.snow.moving,t.view.surf&&(e.slosh=Math.min(1,Math.hypot(t.w.slosh[2],t.w.slosh[3])*.75)),e.wind=.12,Object.assign(e,t.pz.sound?.()??{})),e}tile(t){let e=this.tiles[t],i=this.room,n=i.slots[t];if(!e)return;let r=this.save.done.includes(t),a=this.unlocked(t)||t===9&&i.near>.02,o=e.view,h=this.wobble[t]??0,l=h>0?Vt([0,0,Math.sin(h*26)*.07*h,1],e.w.q):e.w.q;o.lampK[0]=o.lampK[1]=o.lampK[2]=o.lampK[3]=r?1:a?.75+.25*Math.sin(this.time*2.1):0,o.pose(e.pz.pose()),o.light(l,[0,0],e.w.t),e.pz.view?.(o,e.w);let c=this.st.u,u=r?.85:a?.5+(t===9?.45*i.near:0):.15;c.uKeyCol.value.multiplyScalar(u*Pt(.35,1,this.lampK)),c.uSkyCol.value.multiplyScalar(u),c.uGndCol.value.multiplyScalar(u),c.uWin.value=.5,c.uLampOn.value=.5*this.lampK,o.draw(n.rt,this.st.bgRT.texture,f=>{f.setClearColor(0,0),f.clear(!0,!0,!1)},new F,1,i.tileCam(t),t===9?i.tileBig:i.tileIn),c.uWin.value=c.uLampOn.value=1}here(t){let e=this.born[t];return e===void 0?0:ce(0,.7,this.time-e)}drawTiles(t=!1){for(let i=this.cap?this.n:1;i-- >0&&!t;){let n=this.tiles.findIndex((r,a)=>r&&!this.drawn[a]);if(n<0)break;this.drawn[n]=!0,this.born[n]??=this.time,this.tile(n)}if(this.room.near>.02&&!t&&(this.tile(9),this.tiles[9]&&(this.drawn[9]=!0,this.born[9]??=this.time),this.room.near>.5))return;if(t){for(let i=0;i<this.n;i++)this.tiles[i]&&(this.drawn[i]=!0,this.tile(i));return}let e=[];for(let i=0;i<this.n;i++)(this.save.done.includes(i)||this.unlocked(i)||(this.wobble[i]??0)>0)&&e.push(i);for(let i=0;i<Math.min(this.tileBudget,e.length);i++)this.tile(e[(this.tick*this.tileBudget+i)%e.length]);this.tick%40===0&&this.tile((this.tick/40|0)%this.n)}draw(t=!1){let e=this.st,i=this.room,n=this.cur,r=Tm(this.k);i.lamp=this.lampK*Pt(1,.8,r),this.slots();let a=1;if(this.mode==="held"&&n){this.bgOk||(this.drawTiles(t),i.draw(e.roomRT,this.time),e.soften(e.roomRT.texture,1),this.bgOk=!0);let o=Bi+this.peer;e.cam.rotation.set(-o,0,0),this.held(n,this.heldAt(o),null,1),e.cam.rotation.set(-Bi,0,0),e.cam.updateMatrixWorld(),e.present(e.outRT.texture)}else if(n){this.drawTiles(t),i.draw(e.roomRT,this.time),e.soften(e.roomRT.texture,$(r*1.3));let o=Bi+this.peer,h=i.slots[this.idx].pos,l=this.heldAt(o),c=h.clone().lerp(l,r);c.y+=Math.sin(r*Math.PI)*.12,c.z+=Math.sin(Math.min(r*2.5,1)*Math.PI)*.1,e.cam.rotation.set(-o,0,0),this.held(n,c,e.roomRT.texture,r),e.cam.rotation.set(-Bi,0,0),e.cam.updateMatrixWorld(),e.present(e.outRT.texture)}else this.drawTiles(t),i.draw(e.roomRT,this.time),this.bgOk||(e.soften(e.roomRT.texture,1),this.bgOk=!0),e.present(e.roomRT.texture);e.post.uniforms.uFade.value=a}slots(){this.room.slots.forEach((t,e)=>{let i=e===this.idx&&(this.mode==="lift"||this.mode==="lower"||this.mode==="held");this.drawn[e]&&(this.born[e]??=this.time);let n=this.here(e);t.quad.visible=!i&&n>0,t.quad.material.uniforms.uK.value=n,t.blobs.forEach((r,a)=>{r.visible=!i&&n>0,r.material.uniforms.uK.value=(a?.5:.82)*n})})}held(t,e,i,n){let r=t.view;r.pose(t.pz.pose()),r.light(t.w.q,t.w.slosh,t.w.t),t.pz.view?.(r,t.w),this.see(t,e),r.draw(this.st.outRT,this.st.bgRT.texture,a=>{a.setClearColor(0,1),a.clear(!0,!0,!1),this.st.backdrop(i,ce(.05,.5,n),Pt(1,.85,n),this.idx===this.n-1?n*$(t.w.hand.tx*.16,-.3,.3):0)},e,.31)}};var Em={swirl:0,snow:0,slosh:0,storm:0,purr:0,fire:0,wind:0,ice:0,held:0},Hn=s=>440*2**((s-69)/12),f_=[[0,69,2],[2,74,1],[3,73,1],[4,76,2],[6,74,1.5],[7.5,73,.5],[8,71,1],[9,71,1],[10,67,2],[12,69,1],[13,74,1],[14,78,1],[15,79,2],[17,78,1],[18,76,1],[19,73,1],[20,74,1],[21,76,3],[24,78,2],[26,81,1],[27,81,1],[28,73,2],[30,74,1],[31,76,.5],[31.5,74,.5],[32,71,1],[33,70,2],[35,74,1],[36,69,1],[37,74,1],[38,78,1],[39,76,2],[41,73,1],[42,74,4]],p_=[[50,57,62,66],[49,57,61,64],[47,54,62,66],[43,55,59,62],[42,57,62,66],[40,55,59,62],[45,52,57,61],[45,52,55,61],[50,57,62,66],[42,54,57,61],[43,55,59,62],[43,55,58,62],[45,57,62,66],[45,55,57,61],[50,57,62,66],[50,57,62,64]],m_=[[47,54,57,62],[42,57,61,64],[43,55,59,62],[40,55,59,64],[47,54,57,62],[40,55,59,62],[42,57,61,64],[42,54,59,64],[47,54,62,66],[42,57,61,66],[43,55,59,62],[43,55,58,62],[47,54,62,66],[45,55,57,61],[43,55,59,62],[47,54,59,62]],mo=class{constructor(t){x(this,"c");x(this,"out");x(this,"dry");x(this,"wet");x(this,"mus");x(this,"noise");x(this,"loops",{});x(this,"r",$s(3));x(this,"beat",0);x(this,"next",0);x(this,"bpm",88);x(this,"layers",{box:1,pad:1,piano:0,bass:0,bell:0});x(this,"tr",0);x(this,"on",!1);x(this,"phrase",0);x(this,"density",1);x(this,"lonely",!1);x(this,"glint",0);x(this,"motor",[]);x(this,"spin",0);this.c=t;let e=(c,u)=>{let f=t.createGain();return f.gain.value=c,f.connect(u),f},i=t.createDynamicsCompressor();i.threshold.value=-12,i.ratio.value=5,i.attack.value=.004,i.release.value=.2,i.connect(t.destination),this.out=e(1.6,i),this.dry=e(1,this.out);let n=t.sampleRate,r=Math.floor(n*2.8),a=t.createBuffer(2,r,n);for(let c=0;c<2;c++){let u=a.getChannelData(c),f=0;for(let m=0;m<r;m++){let g=m/r,v=.5*(1-g)+.04;f+=(this.r()*2-1-f)*v,u[m]=f*Math.pow(1-g,2.6)*(m<n*.012?m/(n*.012):1)}}let o=t.createConvolver();o.buffer=a,o.connect(e(.55,this.out)),this.wet=e(1,o),this.mus=e(.8,this.dry),this.mus.connect(e(.55,this.wet));let h=this.noise=t.createBuffer(1,n*3,n),l=h.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=this.r()*2-1;for(let[c,u,f,m]of[["swirl","bandpass",320,.7],["snow","bandpass",5200,.6],["slosh","bandpass",480,1.1],["storm","bandpass",420,.9],["wind","bandpass",700,2.2],["fire","bandpass",900,.5],["purr","lowpass",130,.8],["ice","highpass",6500,.7],["fly","bandpass",1450,1.6],["gear","bandpass",210,3.5]]){let g=t.createBufferSource();g.buffer=h,g.loop=!0,g.playbackRate.value=c==="purr"?.5:.9+this.r()*.2;let v=t.createBiquadFilter();v.type=u,v.frequency.value=f,v.Q.value=m;let p=e(0,this.dry);if(p.connect(e(.25,this.wet)),g.connect(v),c==="purr"||c==="fly"||c==="gear"){let d=t.createGain(),y=t.createOscillator(),M=t.createGain();d.gain.value=.55,M.gain.value=.45,y.frequency.value=c==="purr"?24:c==="fly"?19:9.5,c!=="purr"&&(y.type="triangle",this.motor.push(y.frequency)),y.connect(M),M.connect(d.gain),y.start(0),v.connect(d),d.connect(p)}else v.connect(p);g.start(0),this.loops[c]={g:p,f:v}}}env(t,e,i,n,r){t=Math.max(t,0);let a=this.c.createGain();return a.gain.value=0,a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(i,t+e),a.gain.exponentialRampToValueAtTime(Math.max(i*8e-4,1e-5),t+e+n),a.connect(r),a}osc(t,e,i,n,r,a=0){e=Math.max(e,0);let o=this.c.createOscillator();return o.type=n,o.frequency.setValueAtTime(Math.min(t,18e3),e),o.detune.value=a,o.connect(r),o.start(e),o.stop(e+i),o}box(t,e,i=.2,n=this.mus){e=Math.max(e,0);let r=Hn(t),a=1.9-(t-60)*.02,o=this.r();this.hiss(e-.016<0?e:e-.016,.014,2600+o*900,i*.1,n,2.4),this.hiss(e,.007,5200,i*.55,n,.8),this.hiss(e,.022,1350+o*300,i*.42,n,3),this.osc(r,e,a,"sine",this.env(e,.0015,i*.62,a,n),-1.6),this.osc(r,e,a*.8,"sine",this.env(e,.0015,i*.34,a*.75,n),2.4+o*2),this.osc(r*2.004,e,a*.4,"sine",this.env(e,.001,i*.2,a*.34,n)),this.osc(r*6.27,e,.16,"sine",this.env(e,8e-4,i*.2,.1,n)),this.osc(r*3.01,e,.3,"sine",this.env(e,.001,i*.07,.22,n));let h=this.env(e,.002,i*.55,.11,n);this.osc(196+t%5*9,e,.14,"sine",h);let l=this.env(e,.002,i*.3,.07,n);this.osc(410+t%7*12,e,.1,"sine",l),this.osc(r/2,e,a*.5,"triangle",this.env(e,.006,i*.13,a*.42,n))}felt(t,e,i=.16,n=2.4){e=Math.max(e,0);let r=Hn(t),a=this.c.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(Math.min(r*5,5e3),e),a.frequency.exponentialRampToValueAtTime(r*1.6,e+n*.6),a.connect(this.mus);let o=this.env(e,.012,i,n,a);this.osc(r,e,n+.1,"triangle",o,-3),this.osc(r*2,e,n*.5,"sine",this.env(e,.01,i*.25,n*.4,a),4),this.hiss(e,.03,420,i*.25,this.mus)}pad(t,e,i,n=.035){e=Math.max(e,0);let r=this.c.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(420,e),r.frequency.linearRampToValueAtTime(980,e+i*.5),r.frequency.linearRampToValueAtTime(420,e+i*1.3),r.Q.value=.4;let a=this.c.createGain();a.gain.value=0,a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(n,e+i*.45),a.gain.linearRampToValueAtTime(0,e+i*1.35),r.connect(a),a.connect(this.mus);for(let o of t)for(let h of[-7,6])this.osc(Hn(o),e,i*1.4,"sawtooth",r,h+(this.r()-.5)*3)}bell(t,e,i=.2,n=3.2){e=Math.max(e,0);for(let[r,a,o]of[[.5,.5,1],[1,1,.9],[1.19,.5,.7],[1.5,.3,.6],[2,.55,.5],[2.52,.25,.35],[3.01,.18,.3],[4.1,.1,.2]]){let h=this.env(e,.003,i*a*.5,n*o,this.dry);h.connect(this.wet),this.osc(t*r,e,n*o+.05,"sine",h,(this.r()-.5)*4)}}hiss(t,e,i,n,r=this.dry,a=1.2){t=Math.max(t,0);let o=this.c.createBufferSource();o.buffer=this.noise;let h=this.c.createBiquadFilter();h.type="bandpass",h.frequency.value=i,h.Q.value=a,o.connect(h),h.connect(this.env(t,Math.min(.004,e*.2),n,e,r)),o.start(t,this.r()*2,e+.05)}knock(t,e,i,n=.09){e=Math.max(e,0);let r=this.env(e,.001,i,n,this.dry);r.connect(this.wet),this.osc(t*1.6,e,n+.02,"sine",r).frequency.exponentialRampToValueAtTime(t,e+.03),this.hiss(e,.02,t*5,i*.5)}glass(t,e,i=2300){t=Math.max(t,0);for(let[n,r]of[[1,1],[2.32,.5],[4.25,.25]]){let a=this.env(t,.001,e*r,.5/n+.12,this.dry);a.connect(this.wet),this.osc(i*n,t,.7,"sine",a)}}whoosh(t,e,i,n,r){t=Math.max(t,0);let a=this.c.createBufferSource();a.buffer=this.noise,a.loop=!0;let o=this.c.createBiquadFilter();o.type="bandpass",o.Q.value=1.4,o.frequency.setValueAtTime(i,t),o.frequency.exponentialRampToValueAtTime(n,t+e);let h=this.c.createGain();h.gain.value=0,h.gain.setValueAtTime(0,t),h.gain.linearRampToValueAtTime(r,t+e*.4),h.gain.linearRampToValueAtTime(0,t+e),a.connect(o),o.connect(h),h.connect(this.dry),h.connect(this.wet),a.start(t,this.r()),a.stop(t+e+.05)}event(t,e,i){let n=this.tr,r=(o,h,l=.22)=>this.box(o+n,i+h,l,this.wet),a=this.r;switch(t){case"foot":this.knock(560+a()*200,i,.085,.045);break;case"thud":e>.03&&(this.knock(150+a()*30,i,.1+.3*e,.12),this.hiss(i,.1,900,.05+.08*e));break;case"tick":this.knock(1250+a()*200,i,.05*e,.02);break;case"ratchet":this.knock(780,i,.16,.035),this.knock(1900,i+.012,.06,.02);break;case"tink":this.glass(i,.055,2100+a()*500);break;case"lift":this.whoosh(i,.9,260,900,.07),this.glass(i+.05,.02,1700);break;case"lower":this.whoosh(i,.9,800,240,.06);break;case"settle":this.knock(120,i,.32,.14),this.glass(i+.01,.03,1500);break;case"locked":this.knock(210,i,.12,.06),this.knock(190,i+.11,.09,.06);break;case"step":{let o=[69,74,73,76,78,81];r(o[Math.min(Math.max(Math.round(e)-1,0),5)]+12,0,.2),r(o[Math.min(Math.round(e),5)]+12,.16,.2);break}case"undo":r(69,0,.12),r(65,.14,.12);break;case"home":[74,78,81,86,90].forEach((o,h)=>r(o,.1*h,.1));break;case"solved":{this.lonely=!1;let o=i+.8;[[0,74],[.35,78],[.7,81],[1.05,79],[1.75,78],[2.1,76],[2.45,73],[2.8,74]].forEach(([h,l])=>{this.box(l+n,o+h,.088),this.box(l+12+n,o+h,.028)}),this.pad([50,57,62,66].map(h=>h+n),o,1.6,.02),this.pad([45,57,61,64].map(h=>h+n),o+1.7,1.1,.018),this.pad([50,57,62,69].map(h=>h+n),o+2.8,2.6,.022),this.felt(38+n,o,.08,3),this.felt(33+n,o+1.7,.064,2),this.felt(38+n,o+2.8,.08,4),this.hush(o+4.4);break}case"star":this.knock(520,i,.12,.05),this.bell(Hn(81+n),i+.03,.06,2.2),r(86,.1,.09),r(93,.24,.08);break;case"purr":break;case"mew":{let o=this.osc(560,i,.5,"triangle",this.env(i,.06,.09,.4,this.dry));o.frequency.linearRampToValueAtTime(820,i+.16),o.frequency.linearRampToValueAtTime(470,i+.45);break}case"bell":this.bell(Hn(74+n)/2,i,.16*e+.04);break;case"chime":this.bell(Hn(86+n),i,.07*e,1.6);break;case"lamp":this.hiss(i,.16,2400,.1),r(81,.05,.12),r(86,.15,.1);break;case"match":for(let o=0;o<6;o++)this.knock(690+o*22,i+.95+o*.115,.13,.03),this.hiss(i+.95+o*.115,.012,3300,.1);this.next=Math.max(this.next,i+1.9),this.beat=0,this.hiss(i,.35,3600,.16),this.whoosh(i+.08,.5,700,1500,.05);break;case"splash":this.whoosh(i,.28,500,1500,.1*e+.02),this.hiss(i+.03,.2,1700,.05*e);break;case"plop":{this.osc(260,i,.16,"sine",this.env(i,.003,.16*e,.13,this.dry)).frequency.exponentialRampToValueAtTime(720,i+.1);break}case"freeze":for(let o=0;o<9;o++)this.glass(i+o*.05+a()*.03,.018,2600+a()*3200);this.whoosh(i,.8,2600,7e3,.035);break;case"crack":for(let o=0;o<7;o++)this.hiss(i+o*.022*(1+a()),.05,2200+a()*3e3,.16),this.glass(i+a()*.16,.03,1500+a()*2600);this.knock(170,i,.22,.08);break;case"whistle":for(let o of[69,73,76]){let h=this.c.createGain();h.gain.value=0,h.gain.setValueAtTime(0,i),h.gain.linearRampToValueAtTime(.035,i+.08),h.gain.setValueAtTime(.035,i+.75),h.gain.linearRampToValueAtTime(0,i+1.1),h.connect(this.dry),h.connect(this.wet);let l=this.osc(Hn(o+n),i,1.2,"triangle",h,a()*8);l.frequency.setValueAtTime(Hn(o+n)*.97,i),l.frequency.linearRampToValueAtTime(Hn(o+n),i+.12)}this.whoosh(i,1.1,2600,2100,.04);break;case"chuff":this.hiss(i,.15,620+200*e,.11*e,this.dry,.7),this.knock(80,i,.09*e,.08);break;case"latch":this.knock(420,i,.22,.05),this.knock(300,i+.07,.24,.07);break;case"creak":{let o=this.osc(170,i,.5,"sawtooth",this.env(i,.1,.018*e,.38,this.dry));for(let h=0;h<9;h++)o.frequency.linearRampToValueAtTime(150+a()*90,i+.05*h+.05);break}case"puff":this.hiss(i,.22,700,.07*e,this.dry,.6);break;case"think":r(86,0,.06),r(81,.09,.06);break;case"tap":for(let o=0;o<3;o++)this.knock(420,i+o*.26,.16,.06);break;case"door":{let o=this.osc(120,i,1,"sawtooth",this.env(i,.25,.02,.7,this.dry));for(let h=0;h<14;h++)o.frequency.linearRampToValueAtTime(110+h*7+a()*30,i+.06*h+.06);this.knock(260,i,.2,.05);break}case"doorknock":for(let o=0;o<3;o++)this.knock(165,i+o*.34,.5,.13),this.knock(330,i+o*.34,.2,.05);break;case"end":this.finale(i);break}}hush(t){this.next=Math.max(this.next,t+1.2),this.beat=0}finale(t){this.next=t,this.beat=0,this.layers={box:1,pad:1.4,piano:1,bass:1,bell:1},this.density=1,this.bpm=84,this.tr=0,this.lonely=!1}frame(t,e){let i=(r,a,o)=>{let h=this.loops[r];h.g.gain.setTargetAtTime(a,t,.06),o&&h.f.frequency.setTargetAtTime(o,t,.08)},n=r=>Math.min(r,1);i("swirl",n(e.swirl/5)**1.3*.22,220+160*Math.min(e.swirl,5)),i("snow",n(e.snow)*n(e.swirl/3+.12)*.1),i("slosh",n(e.slosh)*.3,330+700*n(e.slosh)),i("storm",e.storm*.16,380+160*Math.sin(t*.7)+120*Math.sin(t*1.9)),i("wind",e.wind*.05,640+220*Math.sin(t*.43)+90*Math.sin(t*1.1)),i("fire",e.fire*.012),i("purr",e.purr*(.55+.45*Math.sin(t*2.6))*1.3),i("ice",e.ice*.05);{let r=this.on&&this.layers.box>0&&this.next<t+1?1:0;this.spin+=(r-this.spin)*(r?.06:.022);let a=this.spin*Math.min(this.layers.box,1)*(e.held?.62:1);i("fly",a*.03,700+850*this.spin*this.bpm/88),i("gear",a*.075,120+95*this.spin),this.motor[0].setTargetAtTime(6+13*this.spin*this.bpm/88,t,.1),this.motor[1].setTargetAtTime(3+6.5*this.spin,t,.1)}if(e.snow>.25&&e.swirl>.5&&(this.glint-=.033*n(e.swirl/3),this.glint<=0)){this.glint=.1+this.r()*.3;let r=[86,88,90,93,95,98][Math.floor(this.r()*6)]+this.tr;this.osc(Math.min(Hn(r+12),9e3),t,.5,"sine",this.env(t,.002,.014+.018*n(e.swirl/4),.4,this.wet))}this.on&&this.music(t,e)}music(t,e){this.next<t-.5&&(this.next=t+.05);let i=60/this.bpm;for(;this.next<t+.25;){let n=this.beat,r=this.next,a=Math.floor(n/3)%16,o=n%3,h=this.tr,l=this.layers,c=(this.lonely?m_:p_)[a],u=e.held;if(o===0&&(l.pad>0&&this.pad(c.slice(1).map(m=>m+h),r,i*3,.03*l.pad),l.bass>0&&this.felt(c[0]-12+h,r,.13*l.bass,2.6)),l.piano>0&&o>0)for(let m of[c[2],c[3]])this.felt(m+h,r+this.r()*.012,.045*l.piano,1.3);let f=u?Math.floor(n/12)%(l.piano>0?2:3)===this.phrase%(l.piano>0?2:3):Math.floor(n/48)%2===0||l.piano>0;if(l.box>0&&f){for(let[m,g,v]of f_)if(m>=n%48&&m<n%48+1){let p=r+(m-n%48)*i+(this.r()-.5)*.014;this.box(g+12+h,p,(u?.075:.115)*l.box*(v>1?1.1:.9)),l.bell>0&&this.box(g+h,p,.06*l.bell)}}l.box>0&&!f&&this.r()<.3*this.density&&this.box(c[1+Math.floor(this.r()*3)]+24+h,r+(this.r()<.5?0:i/2),.04),this.beat=(n+1)%96,this.next+=i*(o===2&&a%8===7?1.06:1),this.beat%48===0&&this.phrase++}}};var Yl=class{constructor(){x(this,"e",null);x(this,"ctx",null);x(this,"mute",!1);x(this,"log",null);x(this,"now",0);x(this,"want",{});x(this,"hold",!1);x(this,"last",-1)}unlock(){if(this.ctx||this.log){this.ctx?.resume();return}try{let t=window.AudioContext||window.webkitAudioContext;this.ctx=new t({latencyHint:"interactive"}),this.e=new mo(this.ctx),this.e.on=!0,Object.assign(this.e,this.want),this.volume(),this.ctx.resume()}catch{this.ctx=null,this.e=null}}setMute(t){this.mute=t,this.volume()}volume(){this.e&&this.ctx&&this.e.out.gain.setTargetAtTime(this.mute?0:1.6,this.ctx.currentTime,.05)}event(t,e=1){this.hold||(this.log?.push([this.now,"e",t,e]),this.e&&this.ctx&&this.e.event(t,e,this.ctx.currentTime+.005))}set(t){this.log?.push([this.now,"s",t]),Object.assign(this.want,t),this.e&&Object.assign(this.e,t)}frame(t=Em){this.hold||this.now-this.last<.032||(this.last=this.now,this.log?.push([this.now,"f",{...t}]),this.e&&this.ctx&&this.e.frame(this.ctx.currentTime+.01,t))}};async function Zl(s,t,e=48e3){let i=new OfflineAudioContext(2,Math.ceil(t*e),e),n=new mo(i);n.on=!0,n.next=.1;for(let[r,a,o,h]of s){if(r>t)break;a==="e"?n.event(o,h,r+.005):a==="s"?Object.assign(n,o):n.frame(r,o)}return i.startRendering()}var Is=(s,t=100)=>`M${s} 0h19q-5 ${t/2} 0 ${t}h-19q5 ${-t/2} 0 ${-t}z`,nr=(s,t,e=5.5)=>`M${s} ${t-e*1.7}l${e} ${e*1.7}l${-e} ${e*1.7}l${-e} ${-e*1.7}z`,g_=(s,t,e,i=1)=>`M${s} ${t}h${e}l2 ${13*i}q-${e*.5} ${-7*i} -${e+2} ${-6*i}z`,hd={T:["M0 0h72l3 19q-36 -13 -78 0z"+Is(26.5),72],H:[Is(0)+Is(47)+"M12 45h44v7h-44z"+nr(33,48.5,11),66],E:[Is(0)+g_(12,0,38)+"M12 46h30v7h-30z"+nr(44,49.5,6)+"M4 100h46l3 -14q-20 8 -49 7z",53],N:[Is(0)+Is(49)+"M3 0h17l46 100h-14z",68],I:[Is(0),19],W:["M-2 0h20l15 70l15 -70h13l15 70l15 -70h15l-24 100h-11l-16 -68l-16 68h-11z",106],R:[Is(0)+"M12 0h22q27 2 27 28q0 24 -28 27l32 45h-20l-29 -45h-4v-8h16q15 -2 15 -19q0 -20 -17 -20h-14z",63]},x_={T:nr(36,56),H:nr(33,48.5,5),E:nr(9.5,49.5,4.5),I:nr(9.5,50),R:nr(9.5,50,4.5)};function Am(s){let t=(e,i,n,r)=>{let a=0;for(let l of e)a+=l===" "?46:hd[l][1]+r;a-=r;let o=320/n-a/2,h="";for(let l of e){if(l===" "){o+=46;continue}h+=`<path transform="translate(${o.toFixed(1)} 0)" d="${hd[l][0]}"/><path fill="#1b1a22" transform="translate(${o.toFixed(1)} 0)" d="${x_[l]??""}"/>`,o+=hd[l][1]+r}return`<g transform="translate(0 ${i}) scale(${n})">${h}</g>`};s.innerHTML=`<g fill="currentColor">${t("THE",6,.34,20)}<path d="M150 22h100v1.800h-100zM390 22h100v1.800h-100z"/>${t("TENTH",58,.68,15)}${t("WINTER",142,.68,15)}</g>`}var Tt=(s,t="")=>`<path d="${s}" ${t}/>`,mi=(s,t,e,i="#4a3524")=>`<circle cx="${s}" cy="${t}" r="${e}" fill="${i}" stroke="none"/>`,ls=(s,t,e,i="")=>`<circle cx="${s}" cy="${t}" r="${e}" ${i}/>`,se="#b0231c",hs="#2f7377",bn="#d9932a",Oe="#6fa3c0",ti=(s,t,e=40,i=33)=>`<g transform="translate(${e} ${i}) rotate(${s})">${ls(0,-3,19)}<path d="M-13 13 L-16 21 H16 L13 13" fill="#b98a3a55"/>${t}</g>`,Se=(...s)=>s.map(([t,e])=>`<circle cx="${t}" cy="${e}" r="2.9" fill="#ffd873" stroke-width="1.7"/>`).join(""),v_=(s,t)=>Tt(s)+Tt(t,'fill="#4a3524"');var Gn=(s,t,e,i=Oe)=>`<g stroke="${i}">${[0,60,120].map(n=>`<path transform="translate(${s} ${t}) rotate(${n})" d="M0 ${-e} V${e}"/>`).join("")}</g>`,vo=(s,t,e=1)=>`<g transform="translate(${s} ${t}) scale(${e})">${Tt("M-14 14 V-2 L0 -15 L14 -2 V14 Z",'fill="#e8c98a"')}<path d="M-4 14 V4 H4 V14" fill="${bn}"/></g>`,me=(s,t,e,i=1)=>`<g transform="translate(${s} ${t}) scale(${i})"><path d="M-8 13 L-4 -2 H4 L8 13 Z" fill="${e}"/><circle cx="0" cy="-7" r="5.5" fill="#e8bd92"/></g>`;var xd=(s,t,e=1)=>`<g transform="translate(${s} ${t}) scale(${e})"><path d="M-14 0 H14 L9 9 H-9 Z" fill="#c79a62"/><path d="M4 -3 V-24 L16 -5 Z" fill="#f7f0dd"/><path d="M-10 0 L-7 -11 H-1 L2 0 Z" fill="${se}"/><circle cx="-4" cy="-15" r="4.5" fill="#e8bd92"/></g>`,Rm=(s,t)=>`<path d="M${s-10} ${t} H${s+14} V58 H${s-10} Z" fill="#9a948a"/>`+me(s+2,t-14,hs,.85),vd=(s,t,e=7)=>ls(s,t,e,`fill="${bn}"`)+Tt(`M${s-e*.7} ${t-e*.4} Q${s} ${t-e*.1} ${s+e*.6} ${t-e*.7} M${s-e*.8} ${t+e*.3} Q${s} ${t+e*.6} ${s+e*.8} ${t}`,'stroke-width="1.6"'),Cm=(s,t)=>Tt(`M${s-13} ${t-6} H${s+13} L${s+9} ${t+9} H${s-9} Z`,'fill="#c79a62"')+Tt(`M${s-11} ${t+1} H${s+11}`,'stroke-width="1.6"'),ld=(s,t,e=!1)=>Tt(`M${s-14} ${t+8} Q${s-14} ${t-5} ${s} ${t-5} Q${s+14} ${t-5} ${s+14} ${t+8} Z`,'fill="#a89d92"')+(e?Tt(`M${s-13} ${t-3} V${t-17} L${s-9} ${t-13} H${s-3} L${s} ${t-17} V${t-3} Z`,'fill="#a89d92"')+mi(s-9,t-9,1.5)+mi(s-3,t-9,1.5):Tt(`M${s-11} ${t-2} L${s-12} ${t-9} L${s-6} ${t-5} M${s-6} ${t-5} L${s-2} ${t-9} L${s} ${t-3}`)+Tt(`M${s+8} ${t-16} H${s+13} L${s+8} ${t-10} H${s+13}`));var cd=(s,t)=>Tt(`M${s} ${t-13} V${t-7} M${s-7} ${t-1} H${s+7} L${s+5} ${t+12} H${s-5} Z M${s-4} ${t-7} H${s+4} L${s+7} ${t-1} H${s-7} Z`,`fill="${bn}"`),ud=(s,t=53,e=15)=>`<ellipse cx="${s}" cy="${t}" rx="${e}" ry="4" fill="#f3c65a" stroke="none"/>`,Pm=(s,t,e=1)=>`<g transform="translate(${s} ${t}) scale(${e})"><path d="M-9 -6 H9 V7 H-9 Z" fill="#8a5a34"/><path d="M-4 -6 V-10 H4 V-6 M-5 -6 V7 M5 -6 V7"/></g>`,mE=[[29,6],[35,14],[42,4],[48,12],[32,22],[45,21]].map(([s,t])=>mi(s,t,2.2,Oe)).join(""),xo=(s,t,e=1,i=!1)=>`<g transform="translate(${s} ${t}) scale(${e})"><path d="M-6 13 L-4 20 M6 13 L4 20" stroke-width="1.8"/><path d="M-6 13 Q-15 6 -15 -3 A15 15 0 0 1 15 -3 Q15 6 6 13 Z" fill="${bn}"/><path d="M-5 12 Q-9 2 -5 -17 M5 12 Q9 2 5 -17" stroke="#f7f0dd" stroke-width="3.4"/>${i?`<circle cx="0" cy="17" r="3.6" fill="${se}" stroke-width="1.8"/>`:""}<path d="M-6 20 H6 L5 28 H-5 Z" fill="#c79a62"/></g>`,dd=(s,t)=>Tt(`M${s-12} 57 L${s-9} ${t} H${s+12} L${s+14} 57 Z`,'fill="#9a948a"')+vo(s+1,t-10,.62),_d=s=>{let t=s[0],e=s[s.length-1],i=Math.hypot(e[0]-t[0],e[1]-t[1]),n=[(t[0]+e[0])/2,(t[1]+e[1])/2],r=i>.05&&i<1.1?1.1/i:1,a=s.map(y=>[(y[0]-n[0])*r+(r>1?n[0]*.4:n[0]),(y[1]-n[1])*r+(r>1?n[1]*.4+(t[1]>e[1]+.2?.2:.08):n[1])]),o=a[0][1]-a[a.length-1][1]>.6,h=o?a[a.length-1]:a[0],l=y=>40+y[0]*23,c=y=>27-y[1]*23,u=a[a.length-3],f=a[a.length-1],m=Math.hypot(l(f)-l(u),c(f)-c(u))||1,g=(l(f)-l(u))/m,v=(c(f)-c(u))/m,p=y=>y.toFixed(1),d=`M${a.map(y=>p(l(y))+" "+p(c(y))).join("L")}M${p(l(f)-(g+v*.8)*8)} ${p(c(f)-(v-g*.8)*8)}L${p(l(f))} ${p(c(f))}L${p(l(f)-(g-v*.8)*8)} ${p(c(f)-(v+g*.8)*8)}`;return ls(40,27,25,'fill="#cfe6f055"')+`<path d="M22 46 L18 57 H62 L58 46" fill="#b98a3a88"/><path d="${d}" stroke-width="7"/><path d="${d}" stroke="#ffd873" stroke-width="3.4"/><g transform="translate(${p(l(h))} ${p(c(h)+(o?3:0))}) scale(.42) translate(-23 -7)"><path d="M18 36V11a5 5 0 0 1 10 0V27l13 3.500q9 2.500 7.500 11l-2.500 12q-2 7-9 7H27q-6 0-9.500-5L7.500 42q-3-5 1-7t7.500 3Z" fill="#f7ead0" stroke-width="5"/></g>`},Mn="@pull",y_=Se([34,38],[41,38],[48,38]),fd=me(20,34,se,1.15)+y_+vo(65,32,.92),yd=(s,t,e,i=10)=>`<path d="M${s} ${e} H${t} V${e+i} H${s} Z" fill="#8fbdd6" stroke="none"/><path d="M${s+1} ${e+1} q3 -3 6 0 t6 0 ${t-s>20?"t6 0 t6 0":""}" stroke="#fff" stroke-width="1.8"/>`,yi=(s,t,e)=>ls(s,t,e,'fill="#fff"')+Tt(`M${s-e*.45} ${t+e*.35} q${e*.4} ${e*.35} ${e*.8} ${e*.05}`,'stroke="#b9c7d3" stroke-width="1.8"'),go=(s,t,e=44)=>yd(s,t,e+5,11)+Tt(`M-2 ${e} H${s} V${e+15} H-2 Z`,'fill="#fff"')+Tt(`M82 ${e} H${t} V${e+15} H82 Z`,'fill="#fff"'),Im=(s,t,e)=>Tt(`M${s} ${t} V${e}`,'stroke-width="6" stroke="#3f5468"'),Lm=(s,t,e)=>Tt(`M${s} ${e+5} H${t} M${s} ${e+12} H${t}`,'stroke-width="1.8"')+Array.from({length:Math.floor((t-s)/5)+1},(i,n)=>Tt(`M${s+n*5} ${e} V${e+17}`,'stroke-width="2.2"')).join(""),Dm=Tt("M-15 2 L-7 7 L-2 1 L5 8 L15 3 M-2 1 L-4 -5 M5 8 L7 14",`stroke="${Oe}"`),pd=Tt("M13 20 Q7 31 13 42 M7 17 Q0 31 7 45 M67 20 Q73 31 67 42 M73 17 Q80 31 73 45",'stroke-width="2.4"'),Kl=(s,t,e=1)=>`<path transform="translate(${s} ${t}) scale(${e})" d="M-8 0 L-2 7 L10 -9" stroke="#4a3524" stroke-width="8"/><path transform="translate(${s} ${t}) scale(${e})" d="M-8 0 L-2 7 L10 -9" stroke="${bn}" stroke-width="4.6"/>`,md=Tt("M44 46 V32 H60 V22 H76 V46 Z",`fill="${bn}"`)+Tt("M49 32 V25 H54 V32",`fill="${bn}"`)+Tt("M64 26 H72 V34 H64 Z",'fill="#fff8e6"')+mi(52,49,4.4)+mi(68,49,4.4)+Tt("M38 55 H82",'stroke-width="2"')+'<path d="M50 20 q-4 -4 1 -7 q-3 -5 3 -7" stroke="#8d857c" stroke-width="2.2"/>',gd=(s,t,e,i,n=!1)=>ls(t,e,i,'fill="#fff8e6"')+Array.from({length:12},(r,a)=>{let o=a*Math.PI/6;return mi(+(t+Math.sin(o)*i*.8).toFixed(1),+(e-Math.cos(o)*i*.8).toFixed(1),a%3?1:1.7,"#35406e")+(n?mi(+(t+Math.sin(o)*i).toFixed(1),+(e-Math.cos(o)*i).toFixed(1),1.9,"#f3b13a"):"")}).join("")+`<g transform="translate(${t} ${e}) rotate(${s*30}) scale(${(i/18).toFixed(2)})"><path d="M0 0 V-6" stroke="${se}" stroke-width="3.4"/><path d="M-4.6 -6 H4.6 L0 -13.5 Z" fill="${se}" stroke="${se}" stroke-width="1"/><circle r="2.8" fill="${se}" stroke="none"/></g>`,__=(s,t)=>Tt(`M${s-14} ${t-25} H${s+14} V${t+17} H${s-14} Z`,'fill="#1d2a5c" stroke="#c9922e"')+`<path d="M${s-5} ${t-23} A5 5 0 1 0 ${s} ${t-16} A4.400 4.400 0 0 1 ${s-5} ${t-23} Z" fill="#ffe9a8" stroke="none"/>`+mi(s+7,t-18,1.6,"#ffe9a8"),M_=Tt("M37 31 H44 M37 37 H44",'stroke-width="3"'),gE=Tt("M58 26 H72 V42 H58 Z M65 26 V42",`fill="${hs}"`),xE=Tt("M50 54 V22 L65 8 L80 22 V54 Z",'fill="#b0483c"'),sr={g1:[fd,ti(26,Tt("M-15 3 L15 3")+`<path d="M-3 -1 H8 M-1 -1 V-5 M5 -1 V-5 M-3 -5 H8" stroke="${se}"/>`),ti(-26,Tt("M-15 3 L15 3")+`<path d="M-9 -1 H2 M-7 -1 V-5 M-1 -1 V-5 M-9 -5 H2" stroke="${se}"/>`)],g2:[`<path d="M0 44 H60" stroke="${Oe}"/>`+xd(16,40,.95)+Se([37,33],[44,33],[51,33])+Rm(66,38),Mn],"g2.lift":[yd(-2,52,37,22)+xd(27,33,.95)+Rm(64,35),Mn],g3:[Tt("M24 56 V20 Q40 6 56 20 V56",'stroke-width="4"')+ld(40,48)+me(11,40,se,.9)+me(69,40,hs,.85),Cm(17,38)+Se([37,39],[45,39],[53,39])+vd(67,36)],"g3.wake":[Cm(16,46)+vd(16,36,6)+Se([34,46],[41,46],[48,46])+ld(66,42,!0),ti(0,ld(0,2).replace(/^/,'<g transform="scale(.62)">')+"</g>")+pd],"g3.go":[Tt("M24 56 V20 Q40 6 56 20 V56",'stroke-width="4"')+me(11,40,se,.9)+me(69,40,hs,.85)+Se([30,46],[40,46],[50,46]),Mn],g4:[fd,'<path d="M26 22 L9 53 H45 Z" fill="#f3c65a77" stroke="none"/>'+ud(27,53,18)+Tt("M27 -2 V4",'stroke-width="2"')+cd(27,14)+me(27,42,se,.78)+Se([48,47],[56,47])+vo(72,40,.6)],"g4.far":['<path d="M57 22 L42 53 H74 Z" fill="#f3c65a77" stroke="none"/>'+ud(58,53,16)+cd(58,14)+me(14,40,se,.9)+Se([25,45],[32,45],[39,45])],g5:[go(30,50)+me(14,31,se,1)+me(66,31,hs,.95)+Se([28,24],[40,19],[52,24]),go(27,53)+yi(40,46,13)+me(40,21,se,.92)+me(70,31,hs,.92),Tt("M4 54 H77")+yi(13,49,4)+Se([21,46])+yi(33,46,7.5)+Se([45,43])+yi(61,40,13)],"g5.small":[go(20,60)+yi(40,50,6)+Tt("M52 14 L66 28 M66 14 L52 28",`stroke="${se}" stroke-width="4.6"`),go(27,53)+yi(40,46,13)+Kl(64,18,1)],"g5.knock":[Tt("M-2 60 H82")+Tt("M62 60 V54 M62 8 L48 30 H54 L42 54 H82 L70 30 H76 Z",'fill="#7fa083"')+yi(24,46,13)+Tt("M4 30 H14 M0 40 H8",'stroke-width="2.6"')+Tt("M38 30 L44 24 M36 26 L38 18",`stroke="${se}" stroke-width="4"`),Tt("M-2 60 H82")+Tt("M66 60 V54 M66 8 L52 30 H58 L46 54 H86 L74 30 H80 Z",'fill="#7fa083"')+yi(20,52,7)+yi(35,56,3)+yi(6,57,2.6)+yi(42,57,2)],"g5.fit":[yd(-2,82,8,13)+Lm(-1,22,18)+Lm(59,82,18)+Im(27,8,40)+Im(53,8,40)+ls(27,6,4,'fill="#fff"')+ls(53,6,4,'fill="#fff"')+Se([40,32],[40,24])+yi(40,48,11)],"g5.level":[go(27,53)+yi(40,46,13)+me(14,31,se,.95)+me(66,31,hs,.92),Mn],g6:[me(13,40,se,.95)+`<path d="M24 52 H52" stroke="${Oe}"/>`+Tt("M54 58 V28 H78")+vo(68,17,.62)+Se([26,42],[35,35],[44,28]),ti(24,`<g transform="rotate(-24)"><path d="M-19 3 H19" stroke="${Oe}"/></g>`),ti(24,`<g transform="rotate(-24)"><path d="M-19 3 H19 Q14 17 0 16 Q-14 17 -19 3 Z" fill="#cfe6f0" stroke="${Oe}"/></g>`,30)+Gn(28,40,6)+Gn(66,20,9)+Gn(70,44,6)],"g6.wait":[ti(24,`<g transform="rotate(-24)"><path d="M-19 3 q5 -4 9.5 0 t9.5 0 t9.5 0 t9.5 0" stroke="${Oe}"/></g>`,30)+Gn(66,20,9)+Gn(70,44,6),ti(24,`<g transform="rotate(-24)"><path d="M-19 3 H19 Q14 17 0 16 Q-14 17 -19 3 Z" fill="#cfe6f0" stroke="${Oe}"/></g>`,30)+Gn(28,40,6)+Gn(66,20,9)+Gn(70,44,6)],"g6.set":[ti(24,`<g transform="rotate(-24)"><path d="M-19 3 H19 Q14 17 0 16 Q-14 17 -19 3 Z" fill="#cfe6f0" stroke="${Oe}"/></g>`),Mn],"g6.low":[Tt("M54 58 V28 H78")+`<path d="M18 56 L54 46" stroke="${Oe}" stroke-width="4"/>`+me(38,34,se,.85)+Se([48,41],[48,34])],"g6.high":[Tt("M54 58 V28 H78")+`<path d="M18 50 L54 12" stroke="${Oe}" stroke-width="4"/>`+me(12,38,se,.85)+Se([48,25])],"g6.short":[Tt("M54 58 V28 H78")+`<path d="M18 56 L54 46" stroke="${Oe}" stroke-width="4"/>`+me(38,34,se,.85)+Se([48,41],[48,34]),ti(0,Dm)+pd],"g6.over":[Tt("M54 58 V28 H78")+`<path d="M18 50 L54 12" stroke="${Oe}" stroke-width="4"/>`+me(12,38,se,.85)+Se([48,25]),ti(0,Dm)+pd],"g6.go":[fd],g7:[__(18,36)+gd(10,18,37,11.5)+M_+gd(10,62,34,16,!0),gd(7,40,40,17)+v_("M66 26 A28 28 0 0 0 18 20","M12 18 L15 28 L23 20 Z")],"g7.come":[me(11,38,se,1)+Se([24,47],[32,47])+md],"g7.stop":[Mn,ti(0,'<g transform="translate(-39.6 -28) scale(.72)">'+md+"</g>")+Kl(68,44,.8)],g8:[me(12,38,se,.95)+Se([25,46],[32,46])+me(70,38,hs,.85)+Tt("M38 56 V26 Q50 12 62 26 V56 M44 24 V56 M50 20 V56 M56 24 V56"),ti(180,"")+[32,36,40,44,48,35,40,45].map((s,t)=>mi(s,t<5?49-Math.abs(s-40)*.4:46,2.2,Oe)).join(""),Tt("M24 34 L40 24 L56 34 M40 24 V-2",'stroke-width="1.8"')+Tt("M24 34 H56 L51 52 H29 Z",'fill="#c79a62"')+[[27,6],[33,14],[47,5],[51,15],[29,23],[52,24]].map(([s,t])=>mi(s,t,2.4,Oe)).join("")],"g8.more":[Tt("M24 28 H56 L51 52 H29 Z",'fill="#c79a62"')+Tt("M28 46 Q40 41 52 46",'stroke="#fff" stroke-width="5"')+Tt("M20 32 H60",`stroke="${se}" stroke-dasharray="4 5"`)+[[33,6],[42,13],[49,5]].map(([s,t])=>mi(s,t,2.4,Oe)).join(""),ti(180,"")+[32,36,40,44,48].map(s=>mi(s,49-Math.abs(s-40)*.4,2.2,Oe)).join("")],"g8.light":['<path d="M23 22 L8 53 H40 Z" fill="#f3c65a77" stroke="none"/>'+ud(24,53,16)+cd(24,14)+me(24,42,se,.78)+Se([45,47],[53,47])+Tt("M60 56 V32 Q69 18 78 32 V56")],g9:[me(14,40,se,.9)+Pm(27,48,.8)+Se([36,35],[42,28],[48,21])+dd(65,32),Pm(62,42)+Se([33,45],[40,45],[47,45])+me(16,36,se,1.05)],"g9.up":[ti(180,"")+xo(40,34,.62),xo(22,20,.9,!0)+Se([39,27],[45,25],[51,23])+dd(67,34)],"g9.home":[dd(62,34)+xo(20,20,.9,!0)+Se([38,24],[45,24]),ti(-30,Tt("M4 9 L6 -2 H14 L16 9 Z",'fill="#9a948a"')+mi(10,-6,3,bn))+xo(40,6,.4)],g10:[me(14,40,se,1.05)+Se([28,48],[36,48],[44,48])+Tt("M52 54 V22 L65 8 L79 22 V54 Z",'fill="#b0483c"')+Tt("M58 26 H72 V42 H58 Z M65 26 V42",`fill="${bn}"`)],"g10.up":[ti(-24,Tt("M-9 9 V-4 L0 -12 L9 -4 V9 Z",'fill="#b0483c"')+`<path d="M-4 -3 H4 V4 H-4 Z" fill="${bn}"/>`,40,28),Mn],"g10.rest":[Tt("M8 22 q8 -7 16 0 t16 0 t16 0 t16 0 M4 40 q8 -7 16 0 t16 0 M50 12 q6 -5 12 0 t12 0 M52 44 q6 -5 12 0 t12 0",`stroke="${Oe}"`)+'<g transform="rotate(16 36 50)">'+me(36,38,se,1.05)+Tt("M29 34 Q24 26 31 22",`stroke="${se}" stroke-width="5"`)+"</g>"+[[14,12],[26,9],[60,28],[70,34],[12,52],[56,56]].map(([s,t])=>mi(s,t,2.6,Oe)).join(""),'<path d="M22 57 L58 44 H70 L48 60 H22 Z" fill="#f3c65a" stroke="none"/>'+me(18,42,se,1.05)+Se([32,50],[40,48],[48,46])+Tt("M52 54 V22 L65 8 L79 22 V54 Z",'fill="#b0483c"')+Tt("M58 26 H72 V42 H58 Z M65 26 V42",`fill="${bn}"`)+[6,14,24,33,43].map((s,t)=>mi(s,59-t%2,2.2,Oe)).join("")],won:[vo(34,32,1.35)+me(24,42,se,.95)+me(43,42,hs,.9)+Kl(68,18,1.05)],"g7.won":[md.replace(/^/,'<g transform="translate(-18 0)">')+"</g>"+mi(50,30,3.4,se)+Kl(70,18,1.05)]},Nm=(s,t,e,i,n,r,a=0)=>{let o=r*1.5%1*3,h=(m,g=e,v=i,p=1)=>`M${(g*(m-7*p)-v*11*p).toFixed(1)} ${(v*(m-7*p)+g*11*p).toFixed(1)}L${(g*m).toFixed(1)} ${(v*m).toFixed(1)}L${(g*(m-7*p)+v*11*p).toFixed(1)} ${(v*(m-7*p)-g*11*p).toFixed(1)}`,l=m=>`<path d="${m}" stroke-width="9"/><path d="${m}" stroke="#ffc83d" stroke-width="4.6"/>`,c=m=>s==="boat"?xd(0,6*m,m):s==="yarn"?vd(0,0,11*m):s==="ball"?yi(0,0,12*m):s==="balloon"?xo(0,-5*m,.8*m):s==="globe"?`<g transform="scale(${m*.82})">${ti(Math.max(-35,Math.min(35,a*57)),"",0,0)}</g>`:s==="snow"?Tt(`M${-15*m} ${-4*m} H${15*m} L${11*m} ${11*m} H${-11*m} Z`,'fill="#c79a62"')+Tt(`M${-9*m} ${-6*m} Q0 ${-13*m} ${9*m} ${-6*m}`,'stroke="#fff" stroke-width="5"'):`<path d="M${-17*m} ${-3*m} q${4.25*m} ${-5*m} ${8.5*m} 0 t${8.5*m} 0 t${8.5*m} 0 t${8.5*m} 0 V${11*m} H${-17*m} Z" fill="#8fbdd6" stroke-width="2.2"/>`,u=(m,g,v)=>`<g transform="translate(${m.toFixed(1)} ${g.toFixed(1)})">${v}</g>`,f=ls(0,0,37,'fill="#f4e7c9" stroke="#ffc45c" stroke-width="4"');if(t==="still")return f+u(-12,0,c(1))+'<path d="M15 -11 V11 M25 -11 V11" stroke-width="8.5"/><path d="M15 -11 V11 M25 -11 V11" stroke="#ffc83d" stroke-width="4.4"/>';if(t==="grow")return f+ls(0,0,21,'stroke="#4a3524" stroke-width="2.4" stroke-dasharray="5 5.2"')+yi(0,0,8.5)+l([[.71,.71],[-.71,.71],[.71,-.71],[-.71,-.71]].map(([m,g])=>h(18+o,m,g,.5)).join(""));if(t==="more")return f+u(0,13,c(.95))+Gn(-13,-20,5)+Gn(13,-20,5)+l(h(-3+o,0,1,.8));if(s==="globe"&&Math.abs(a)>.3){let m=Math.sign(a),g=28,v=(d,y=g)=>`${(m*y*Math.sin(d/57.3)).toFixed(1)} ${(4-y*Math.cos(d/57.3)).toFixed(1)}`,p=4-o;return f+u(0,5,`<g transform="rotate(${m*40}) scale(.78)">${ti(0,"",0,0)}</g>`)+l(`M${v(62)}A${g} ${g} 0 0 ${m>0?0:1} ${v(p)}M${v(p+20,g+7)}L${v(p)}L${v(p+20,g-8)}`)}return f+u(-e*12,-i*12,c(1.06))+l(h(20+o)+(n?h(29+o):""))},Md='<path d="M0 -10 L2.7 -3.6 L9.5 -3.1 L4.3 1.4 L5.9 8.1 L0 4.5 L-5.9 8.1 L-4.3 1.4 L-9.5 -3.1 L-2.7 -3.6 Z" fill="#f0b63f" stroke="#6b4310" stroke-width="1.6" stroke-linejoin="round"/>',Fm='<g fill="none" stroke="#4a3524" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M10 8 Q18 -3 29 2 Q44 -1 49 12 Q58 24 49 36 Q46 50 31 47 Q17 53 9 41 Q-3 34 4 22 Q1 13 10 8 Z" fill="#f4e7c9" stroke="none"/><path d="M28 21 Q41 27 42 43 Q28 48 14 43 Q15 27 28 21 Z" fill="#d2372a"/><circle cx="28" cy="18" r="8.5" fill="#f6d7b0"/><path d="M18 16 Q19 3 30 0 Q39 5 38 16 Q28 11 18 16 Z" fill="#d2372a"/><circle cx="25" cy="19" r=".8" stroke-width="1.6"/><circle cx="32" cy="19" r=".8" stroke-width="1.6"/><circle cx="20" cy="58" r="5" fill="#f4e7c9" stroke="none"/><circle cx="14" cy="69" r="3" fill="#f4e7c9" stroke="none"/></g>',jr=(s,t=!1)=>`<g fill="none" stroke="#4a3524" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 8 Q24 -2 40 1 Q58 -3 69 7 Q81 13 78 29 Q83 46 69 53 Q56 63 40 59 Q22 63 12 53 Q-2 46 2 30 Q-2 15 14 8 Z" fill="#f4e7c9" stroke="none"/><circle cx="${t?54:33}" cy="67" r="4.500" fill="#f4e7c9" stroke="none"/><circle cx="${t?59:29}" cy="76" r="2.800" fill="#f4e7c9" stroke="none"/><g transform="translate(5.5 4) scale(.87)">${s}</g></g>`;var yo=s=>document.getElementById(s),b_={g5:20,"g5.fit":20,"g5.level":20,"g5.small":20,"g5.knock":20,g6:20,"g6.low":20,"g6.high":20,"g6.short":20,"g6.over":20,"g6.set":20,g7:20,"g7.stop":20,"g10.rest":20,"g10.up":20},km=[.12,.28],S_=.4,w_=.75,Um=s=>Array.from({length:13},(t,e)=>ns(s,e/12)),Jl=class{constructor(t){x(this,"drawn",null);x(this,"since",0);x(this,"asked",!1);x(this,"vain",0);x(this,"best",0);x(this,"had",!1);x(this,"app");x(this,"th",yo("think"));x(this,"gh",yo("ghost"));x(this,"line",yo("line"));x(this,"shown","");x(this,"left",!1);x(this,"key","");x(this,"gt",0);x(this,"wait",0);x(this,"did",0);x(this,"t",-1);x(this,"last",[0,0,0]);x(this,"again",0);x(this,"who",null);x(this,"f0",0);x(this,"was",0);x(this,"step",0);x(this,"used",0);x(this,"pulled",!1);x(this,"bent",null);x(this,"calls",0);x(this,"calm",0);x(this,"st",null);x(this,"seen",null);x(this,"track","");x(this,"up",!1);x(this,"over",yo("over"));x(this,"spot",null);x(this,"pos",null);x(this,"ring",0);x(this,"full",0);x(this,"tag",null);x(this,"why","");x(this,"stuck",0);x(this,"top",0);x(this,"seenK",0);x(this,"told",null);x(this,"side",null);x(this,"dir",[0,-1]);x(this,"wh",0);x(this,"from",[0,0]);x(this,"gold",yo("star"));x(this,"sealed",!1);x(this,"pull",null);x(this,"rest",0);x(this,"nos",0);this.app=t}tick(t){this.won();let e=this.app,i=e.cur,n=e.mode==="held"&&!!i&&!i.pz.done&&e.endT<0;if(this.star(),!n){this.over.style.maskImage&&(this.over.style.maskImage=this.over.style.webkitMaskImage=""),this.t=-1,this.who=null,this.sealed||(this.th.style.opacity="0"),this.line.style.opacity="0",this.ring=0,this.told=this.tag=null,this.seenK=0,e.mode==="lift"&&e.idx===0&&!e.save.bend&&!e.save.done.includes(0)&&this.ready(),this.tap(t);return}this.clear(),this.who!==i&&(this.who=i,this.vain=0,this.best=i.pz.progress,this.had=!1,this.t=0,this.key="",this.rest=0,this.pull=null,e.think=Math.max(e.think,7.5),this.f0=e.time),this.t+=t;let r=Ps[e.idx].id,a=i.pz.say?.(i.w)??"",o=a?`${r}.${a}`:r,h=i.w.hand;o!==this.key&&(this.key&&(e.think=Math.max(e.think,5),this.f0=e.time),this.key=o,this.did=0,this.since=0,this.asked=!1,this.wait=this.t<1?.7:1.4,this.gt=0),e.think>this.was+1&&(this.f0=e.time,e.cue!=="quiet"&&(this.since=0,this.asked=e.cue==="asked"),this.t>1&&(this.did=0,this.wait=.8,this.gt=0)),this.was=e.think;{let M=i.pz.calm?.()??0;!M&&this.calm&&(e.think=Math.max(e.think,7),e.cue="quiet",this.f0=e.time),this.calm=M}this.track="";let l=[h.gx,h.gz,h.gyaw],[c,u]=Vl(i.pz,i.w,o,this.up),f=r==="g1"?this.tip(i,c):null;this.thought(o,f??c,!!f),r!=="g1"&&this.path(r,t),u!==this.up&&(this.up=u,this.did=0,this.gt=0);let m=l[0]-this.last[0],g=this.last[1]-l[1],v=l[2]-this.last[2];if(this.last=l,c&&!c.clear&&e.grab){let M=Math.hypot(...c.by)||1,b=c.on==="turn"?v*Math.sign(c.by[0]):(m*c.by[0]+g*c.by[1])/M;this.did=Math.max(0,this.did+b)}if(this.answer(c,m,g,v,t),r==="g1"){if(f){this.seen=null,e.grab?(this.gt=0,this.gh.style.opacity="0"):(this.gt+=t,this.gt>=(f.secs??1.3)+1.3?this.turn():this.finger(f)),this.path(r,t);return}this.seen=null,c&&(!e.sledDragged||!e.grab&&h.idle>=8)?(this.gt+=t,this.finger(c)):(this.gt=0,this.gh.style.opacity="0"),this.path(r,t);return}h.idle>(e.save.done.length<3?4:6)&&this.again<1&&(this.again=1,this.did=0,this.gt=0),h.idle<1&&(this.again=0);let p=!!e.grab;p&&!this.had&&(i.pz.progress>this.best+.01?(this.best=i.pz.progress,this.vain=0):this.vain++),this.had=p;let d=e.idx<3?this.t<3?0:1.6:c?.clear?2:this.vain>=6?3:this.asked?6:b_[o]??6;this.since=Math.min(this.since+t,h.idle);let y=!!c&&!this.calm&&(!e.grab||h.idle>2.4)&&this.did<(c.on==="turn"?.5:.22)&&(e.idx<3||c.clear?h.idle:this.since)>d;if(this.seen=null,!c||!y||(this.wait-=t)>0){this.gh.style.opacity="0",y||(this.gt=0);return}if(this.gt/((c.secs??1.3)+1.1)>4){this.gh.style.opacity="0";return}this.gt+=t,this.finger(c)}tip(t,e){let i=this.app,n=t.pz,r=t.w.hand;if(this.who!==this.bent&&(this.bent=t,this.step=this.used=0),n.past&&!i.save.bend&&(i.save.bend=!0,ir(i.save)),i.save.bend||i.save.done.includes(0))return this.step=0,null;if(!this.step&&n.vain>=this.used+2&&(this.used=n.vain,this.step=1,this.gt=0,this.pulled=!1),!this.step||(i.grab?this.pulled=!0:this.pulled&&(this.pulled=!1,this.step===2&&this.turn()),this.step===1&&!i.grab&&r.gz>.25&&this.turn(),!this.step))return null;if(i.think=Math.max(i.think,1),this.f0=i.time,this.step===1)return{on:"glass",from:[0,0],by:[0,-Math.max(.35,(S_-r.gz)/yn)]};let a=Math.sign(e?.by[0]||-1),o=$((a*.6-r.gx)/yn*a,.4,.9)*a;return{on:"glass",from:[0,0],by:[o,-$((w_-r.gz)/yn,-.5,Math.abs(o)*.7)]}}turn(){this.step=this.step===1?2:0,this.gt=0,this.step||(this.app.think=5,this.f0=this.app.time)}ready(){let t=Math.floor(this.app.k*1.99);this.shown!=="ready"+t&&(this.shown="ready"+t,this.th.innerHTML=jr(_d(Um({from:[t?-.4:0,.2],by:[t?.8:0,-.4],arc:null,secs:1.3})))),this.th.style.opacity=".004"}tap(t){let e=this.app,i=!e.room||e.busy?-1:e.mode==="title"?e.n-1:e.mode==="shelf"&&e.room.near<.05?[...Array(e.n).keys()].findIndex(o=>!e.save.done.includes(o)&&e.unlocked(o)):-1,n="tap"+i;if(n!==this.key&&(this.key=n,this.wait=i===e.n-1?2.2:e.save.done.length<4?1.2:3,this.gt=0),this.lost(i),i>=0&&e.mode==="shelf"&&e.wobble.some(o=>o>.9)&&(this.wait=.5,this.gt=0),i<0||e.here(i)<1||(this.wait-=t)>0||this.gt>11){this.gh.style.opacity="0";return}this.gt+=t;let r=e.room.slots[i].pos.clone().project(e.st.cam),a=this.gt%2.2/2.2;this.put((r.x+1)/2*innerWidth,(1-r.y)/2*innerHeight,a<.25?1.35-a*1.6:a<.35?.95:1+(a-.35)*.9,a<.12?a/.12:a>.6?Math.max(0,(1-a)/.4):1)}lost(t){let e=this.app;if(e.mode!=="shelf"||!e.room){this.calls=0;return}this.calls=Math.min(1,this.calls+.04);let i=innerHeight*.00115,n="";for(let r=0;r<e.n;r++){if(e.save.done.includes(r)&&e.tiles[r]){let o=e.room.slots[r].pos.clone();o.y-=.31*1.3,o.project(e.st.cam),n+=`<g opacity="${e.here(r).toFixed(2)}" transform="translate(${((o.x+1)/2*innerWidth).toFixed(1)} ${((1-o.y)/2*innerHeight).toFixed(1)}) scale(${(i*1.7).toFixed(3)})">${Md}</g>`}if(e.save.done.includes(r)||!e.unlocked(r)||!e.tiles[r])continue;let a=e.room.slots[r].pos.clone();a.y+=.31*.3,a.project(e.st.cam),n+=`<g opacity="${e.here(r).toFixed(2)}" transform="translate(${((a.x+1)/2*innerWidth-i*4).toFixed(1)} ${((1-a.y)/2*innerHeight-i*78+Math.sin(e.time*2+r)*i*2).toFixed(1)}) scale(${i.toFixed(3)})">${Fm}</g>`}this.line.innerHTML=n,this.line.style.opacity=String(this.calls)}put(t,e,i,n){this.gh.style.opacity=String(n),this.gh.style.transform=`translate(${t}px,${e}px) scale(${i})`}aside(t){if(t.arc)return t;let e=this.app,i=e.keep().filter(o=>o.k>=4),n=this.gh.clientWidth||60,r=t,a=1e9;for(let o of[0,.12,-.12,.24,-.24,.36,-.36,.48,-.48])for(let h of[0,.14,-.14,.28,-.28]){let l={...t,from:[t.from[0]+o,t.from[1]+h]},c=Math.hypot(o,h);if(!(c&&[0,1].some(u=>Math.hypot(...ns(l,u))>.66))&&!(t.turn&&Math.hypot(Math.abs(l.from[0])+km[0],Math.abs(l.from[1])+km[1])>Al-.02)){for(let u=0;u<=1;u+=.25){let[f,m]=e.at(...ns(l,u));for(let g of i){let v=Math.min(f+n*.64,g.x+g.w)-Math.max(f-n*.36,g.x-g.w),p=Math.min(m+n*.92,g.y+g.h)-Math.max(m-n*.1,g.y-g.h);v>0&&p>0&&(c+=.2+v*p/(g.w*g.h))}}c<a&&(a=c,r=l)}}return r}finger(t){let e=this.app,i=innerHeight/100;(this.gt<.04||!this.st)&&(this.st=this.aside(Xr(t,e.cur.w)));let n=this.st,r=n.secs+1.3,a=this.gt%r,o=$((a-.35)/n.secs),h=o*o*(3-2*o),l=a<.25?a/.25:a>r-.5?Math.max(0,(r-a)/.5):1;a<.04&&(this.st=this.aside(Xr(t,e.cur.w)));let c=p=>e.at(...ns(n,p)),u=Array.from({length:19},(p,d)=>c(d/18)),f=c(h),m=i*3.2,g=(p,d)=>{let y=Math.hypot(d[0]-p[0],d[1]-p[1])||1,M=(d[0]-p[0])/y,b=(d[1]-p[1])/y;return`M${(d[0]-(M+b*.7)*m).toFixed(1)} ${(d[1]-(b-M*.7)*m).toFixed(1)}L${d[0].toFixed(1)} ${d[1].toFixed(1)}L${(d[0]-(M-b*.7)*m).toFixed(1)} ${(d[1]-(b+M*.7)*m).toFixed(1)}`},v=`M${u.map(p=>p[0].toFixed(1)+" "+p[1].toFixed(1)).join("L")}${g(u[16],u[18])}`;this.seen=[...u[0],...u[18]],this.track=`<g fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${l.toFixed(2)}"><path d="${v}" stroke="#2a1a10aa" stroke-width="${(i*1.9).toFixed(1)}"/><path d="${v}" stroke="#fff3d6" stroke-width="${(i*1.05).toFixed(1)}"/>${a>.3?`<circle cx="${f[0].toFixed(1)}" cy="${f[1].toFixed(1)}" r="${(i*2.4).toFixed(1)}" stroke="#fff3d6" stroke-width="${(i*.5).toFixed(1)}"/>`:""}</g>`,this.put(f[0],f[1],a<.3?1.25-a*.83:1,l)}clear(){let t=this.app.keep().filter(i=>i.k>2).map(i=>`radial-gradient(ellipse ${(i.w*1.6).toFixed(1)}px ${(i.h*1.5).toFixed(1)}px at ${i.x.toFixed(1)}px ${i.y.toFixed(1)}px,transparent 72%,#000 100%)`).join(","),e=this.over.style;t&&(e.webkitMaskComposite="source-in",e.maskComposite="intersect"),e.webkitMaskImage=e.maskImage=t}hides(t,e,i,n){let r=i*.93,a=t+i*.03,o=t+i*.95,h=0;for(let l of n){let c=Math.min(o,l.x+l.w)-Math.max(a,l.x-l.w),u=Math.min(e+r,l.y+l.h)-Math.max(e,l.y-l.h);c>0&&u>0&&(h+=l.k*(.1+c*u/(4*l.w*l.h)))}return h}free(t,e,i,n=t,r=e){let a=this.app,o=a.cur,h=a.keep(),l=o.pz.lamp,c=o.pz.mark?.(o.w),u=(d,y,M)=>{let b=a.screen(d);b&&h.push({x:b[0],y:b[1],w:y*a.radiusPx,h:y*a.radiusPx,k:M})};l&&u(l,.1,3),c&&c.k>.1&&u(c.p,.12,2),o.pz.dial&&u(o.pz.dial,.19,3),this.tag&&h.push({...this.tag,k:3});let f=d=>$(d,6,innerWidth-i-6),m=d=>$(d,6,innerHeight-i*.95-6),g=d=>this.hides(d[0],d[1],i,h)*10+Math.hypot(d[0]-t,d[1]-e)/i+(d[1]>r?.8:0),v=[f(t),m(e)],p=g(v);if(this.spot){let d=[f(n+this.spot[0]),m(r+this.spot[1])],y=g(d)-.7;y<p&&(v=d,p=y)}if(p>.3)for(let d=-8;d<=8;d++)for(let y=-8;y<=7;y++){let M=[f(t+d*i*.22),m(e+y*i*.22)],b=g(M);b<p-.05&&(p=b,v=M)}return this.spot=[v[0]-n,v[1]-r],v}thought(t,e,i=!1){let n=this.app,r=n.think>0&&(!this.calm||n.cue==="asked"&&n.idx!==n.n-1)?n.redAt():null;if(!r){this.th.style.opacity="0",this.pos=this.spot=null;return}let a=n.cur,o=e?Xr(e,a.w):null,h=(i?[Mn]:sr[t]??sr[Ps[n.idx].id]).filter(R=>R!==Mn||o),l=h.length,c=n.time-this.f0,u=Math.floor(Math.max(0,c+.1)/1.8)%l,f=h[u]===Mn,m=f?ns(o,1):[0,0],g=f?ns(o,0):[0,0],v=t+u+(f?[m[0]-g[0],m[1]-g[1]].map(R=>Math.round(R*6)).join():""),p=a.pz.goal??a.pz.pose().maker?.p,d=p?n.screen(p):null;d&&Math.abs(d[0]-r[0])>n.radiusPx*.12&&(this.left=d[0]>r[0]),a.pz.aside!==void 0&&(this.left=a.pz.aside);let y=f?Um(o):null,M=y&&this.drawn&&[6,12].some(R=>{let[I,U]=[y,this.drawn].map(D=>Math.atan2(D[R][1]-D[R-6][1],D[R][0]-D[R-6][0]));return Math.cos(I-U)<.93});(v+this.left!==this.shown||M)&&(this.shown=v+this.left,this.drawn=y,this.th.innerHTML=jr(y?_d(y):h[u],this.left));let b=this.th.clientWidth||120;this.th.style.opacity=n.grab&&c>2.2?"0":"1";let[E,w]=this.free(r[0]-b*(this.left?.72:.34),r[1]-b*.95-n.radiusPx*.02,b,r[0],r[1]),_=this.pos,S=n.keep(),C=_&&Math.hypot(E-_[0],w-_[1])<b*3?this.hides(_[0],_[1],b,S)?.7:.22:1;this.pos=_?[_[0]+(E-_[0])*C,_[1]+(w-_[1])*C]:[E,w],this.hides(this.pos[0],this.pos[1],b,S)>.6&&(this.th.style.opacity="0"),this.th.style.transform=`translate(${this.pos[0].toFixed(1)}px,${this.pos[1].toFixed(1)}px)`}path(t,e){let i=this.app,n=i.cur,r=this.t<4.6?this.t:-1,a=n.pz.pose(),o=n.pz.goal??a.maker?.p,h=i.redAt(),l=o?i.screen([o[0],o[1]+.1,o[2]]):null,c=this.mark(e);if(r<0||!h||!l||t==="g10"){this.line.innerHTML=c,this.line.style.opacity=c?"1":"0";return}let u=innerHeight/100,f=$((r-.25)/1.6),m=f*f*(3-2*f),g=h[1]+i.radiusPx*.04,v=(h[0]+l[0])/2,p=Math.min(g,l[1])-i.radiusPx*.34,d=_=>(1-_)**2*h[0]+2*_*(1-_)*v+_*_*l[0],y=_=>(1-_)**2*g+2*_*(1-_)*p+_*_*l[1],M="",b=Math.max(6,Math.round(Math.hypot(l[0]-h[0],l[1]-g)/i.radiusPx*16)),E=(_,S)=>{M+=`<circle cx="${_.toFixed(1)}" cy="${S.toFixed(1)}" r="${(u*.62).toFixed(1)}" fill="#ffd873" stroke="#3a2417" stroke-width="${(u*.22).toFixed(1)}"/>`},w=n.pz.road?.();if(t!=="g1")if(w){let _=w.map(R=>i.screen([R[0],R[1]+.02,R[2]])),S=i.radiusPx*.065,C=S;for(let R=1;R<_.length*m;R++)C-=Math.hypot(_[R][0]-_[R-1][0],_[R][1]-_[R-1][1]),C<=0&&(E(..._[R]),C+=S)}else for(let _=1;_<b;_++){let S=_/b;if(S>m)break;E(d(S),y(S))}if(m>.97){let _=(r-1.7)%1.2/1.2;M+=`<circle cx="${l[0].toFixed(1)}" cy="${l[1].toFixed(1)}" r="${(i.radiusPx*(.14+.08*_)).toFixed(1)}" fill="none" stroke="#ffe2a0" stroke-width="${(u*.55*(1-_)).toFixed(2)}"/>`}this.line.innerHTML=`<g opacity="${(r>3.8?(4.6-r)/.8:1).toFixed(2)}">${M}</g>${c}`,this.line.style.opacity="1"}mark(t){let e=this.app,i=e.cur,n=i.pz.mark?.(i.w),r=n&&n.k>.1?e.screen(n.p):null;if(this.ring=$(this.ring+(r?t*4:-t*4)),!r||!n)return this.full=0,this.lacks(null,[0,0],0,t),this.under()+this.track+this.whirl(t);this.full+=(n.k-this.full)*Math.min(1,t*10);let a=e.radiusPx*.105,o=innerHeight/100,h=$(this.full,0,.999),l=r[0]+Math.sin(h*6.2832)*a,c=r[1]-Math.cos(h*6.2832)*a;return this.under()+this.track+`<g fill="none" stroke-linecap="round" opacity="${(this.ring*.95).toFixed(2)}"><circle cx="${r[0].toFixed(1)}" cy="${r[1].toFixed(1)}" r="${a.toFixed(1)}" stroke="#2a1a1088" stroke-width="${(o*1.15).toFixed(1)}"/><path d="M${r[0].toFixed(1)} ${(r[1]-a).toFixed(1)} A${a.toFixed(1)} ${a.toFixed(1)} 0 ${h>.5?1:0} 1 ${l.toFixed(1)} ${c.toFixed(1)}" stroke="${h>.7?"#ffe9a8":"#ffc45c"}" stroke-width="${(o*.85).toFixed(1)}"/></g>`+this.lacks(n,r,a,t)}get says(){return this.seenK>.5&&this.told?{...this.told,dir:this.dir,box:this.tag}:null}lacks(t,e,i,n){let r=this.app,a=t?.miss??null,o=a?a.it+a.way:"";if(!t)return this.told=this.tag=this.side=null,this.why="",this.seenK=this.stuck=0,"";o!==this.why?(this.why=o,this.stuck=0,this.top=t.k):t.k>this.top+.03?(this.top=t.k,this.stuck=Math.max(0,this.stuck-.5)):this.stuck+=n,this.told&&a&&this.told.it+this.told.way===o?this.told=a:a&&(a.now||this.stuck>(this.told&&this.seenK>.5?.3:a.way==="still"?1:a.way==="up"||a.way==="down"||a.it==="globe"?.7:1.8))&&(this.told=a,this.side=null);let l=!!this.told&&!!a;this.seenK=$(this.seenK+(l?n*5:-n*4));let c=this.told;if(!c||this.seenK<=0)return this.told=this.tag=this.side=null,"";{let S=c.way==="up"?[0,-1]:c.way==="down"?[0,1]:c.dir??null;if(c.from){let R=r.screen(c.from),I=c.at?r.screen(c.at):e;R&&I&&Math.hypot(I[0]-R[0],I[1]-R[1])>i*.4&&(S=[I[0]-R[0],I[1]-R[1]])}let C=S&&Math.hypot(S[0],S[1]);S&&C&&(this.dir=[S[0]/C,S[1]/C])}let u=Math.max(29,r.radiusPx*.125),f=r.keep().filter(S=>S.k>=4),m=i+u+u*.22;if(this.seen)for(let S of[0,.5,1])f.push({x:this.seen[0]+(this.seen[2]-this.seen[0])*S+u*.2,y:this.seen[1]+(this.seen[3]-this.seen[1])*S+u*.5,w:u*.5,h:u*.6,k:1});let g=(S,C)=>{let R=e[0]+S,I=e[1]+C,U=Math.max(0,u+6-R,R+u+6-innerWidth,u+6-I,I+u+6-innerHeight)*.5;for(let D of f){let O=Math.min(R+u,D.x+D.w)-Math.max(R-u,D.x-D.w),B=Math.min(I+u,D.y+D.h)-Math.max(I-u,D.y-D.h);O>0&&B>0&&(U+=D.k*(.15+O*B/(4*D.w*D.h)))}return U+Math.hypot(S,C)/m*.4-(S>0?.1:0)},v=this.side&&this.side.map(S=>S*m),p=v?g(...v)-.5:1e9;for(let S of[1,1.35,1.8])for(let C=0;C<16;C++){let R=[Math.cos(C*Math.PI/8)*m*S,Math.sin(C*Math.PI/8)*m*S],I=g(...R);I<p-.02&&(p=I,v=R)}this.side=[v[0]/m,v[1]/m];let d=e[0]+v[0],y=e[1]+v[1],M=Math.hypot(...v),b=v[0]/M,E=v[1]/M,w=u*.3,_=(S,C)=>`${(e[0]+b*S-E*C).toFixed(1)} ${(e[1]+E*S+b*C).toFixed(1)}`;return this.tag={x:d,y,w:u,h:u},`<g fill="none" stroke="#4a3524" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" opacity="${this.seenK.toFixed(2)}"><path d="M${_(M-u*.8,w)}L${_(i*1.12,0)}L${_(M-u*.8,-w)}Z" fill="#ffc45c" stroke="none"/><g transform="translate(${d.toFixed(1)} ${y.toFixed(1)}) scale(${(u/39).toFixed(3)})">${Nm(c.it,c.way,...this.dir,!!c.big,r.time,c.tip)}</g></g>`}whirl(t){let e=this.app,i=e.cur;if(!i||e.idx!==e.n-1||i.pz.done)return this.wh=0,"";let n=e.grip();if(n&&(this.from=n),this.wh+=((n?1:0)-this.wh)*Math.min(1,t*(n?14:5)),this.wh<.02)return"";let r=e.screen([0,0,0]),a=e.radiusPx,o=innerHeight/100,h=e.time,l="";if(!r)return"";for(let c=0;c<44;c++){let u=(h*.9+c*.618)%1,f=a*(.05+.62*u),m=c*2.4+h*5.5,g=(w,_)=>[this.from[0]+Math.cos(m-w)*f*_,this.from[1]+Math.sin(m-w)*f*_*.8],[v,p]=g(0,1),[d,y]=g(.38,.93),[M,b]=g(.19,.985);if(Math.hypot(v-r[0],p-r[1])>a*.95||Math.hypot(d-r[0],y-r[1])>a*.95)continue;let E=this.wh*Math.sin(Math.PI*Math.min(1,u*1.15))*.8;E<.03||(l+=`<path d="M${d.toFixed(1)} ${y.toFixed(1)} Q${M.toFixed(1)} ${b.toFixed(1)} ${v.toFixed(1)} ${p.toFixed(1)}" stroke="#eef4ff" stroke-opacity="${(E*.7).toFixed(2)}" stroke-width="${(o*.3).toFixed(1)}"/><circle cx="${v.toFixed(1)}" cy="${p.toFixed(1)}" r="${(o*(.26+.16*(c%3))).toFixed(1)}" fill="#fff" fill-opacity="${E.toFixed(2)}" stroke="none"/>`)}return`<g fill="none" stroke-linecap="round">${l}</g>`}star(){let t=this.app,e=t.metT-$l,i=t.mode==="held"&&!!t.cur?.pz.done&&t.endT<0&&(e>0||t.known),n=i?t.cur.w.toWorld([0,1,0]):null,r=n?t.screen([-n[0]*.7,-n[1]*.7,-n[2]*.7+.9],!0):null;if(!r){this.gold.style.opacity!=="0"&&(this.gold.style.opacity="0");return}this.gold.firstChild||(this.gold.innerHTML=Md);let a=this.gold.clientWidth||60,o=t.known?1:$(e/.45),h=o*(1+.55*Math.sin(o*Math.PI)),l=$(r[0]-a/2,6,innerWidth-a-6),c=$(r[1]-a/2,6,innerHeight-a-6),u=t.keep().filter(g=>g.k>=4),f=g=>u.some(v=>l<v.x+v.w&&l+a>v.x-v.w&&g<v.y+v.h&&g+a>v.y-v.h),m=0;for(let g=0;f(c+m)&&g<60;g++)m=(g>>1)*a*.1*(g&1?-1:1),(c+m<6||c+m>innerHeight-a-6)&&(m=0);this.gold.style.opacity="1",this.gold.style.transform=`translate(${l.toFixed(1)}px,${(c+m).toFixed(1)}px) scale(${h.toFixed(3)})`}won(){let t=this.app,e=t.cur;if(!(t.mode==="held"&&!!e?.pz.done&&t.metT>0&&t.metT<3.4)){this.sealed&&(this.sealed=!1,this.th.style.opacity="0",this.shown="",this.spot=null);return}let n=e.pz.pose(),r=e.pz.rest??(n.red?.v===!1?n.maker.p:n.red.p),a=n.maker.p,o=t.screen([(r[0]+a[0])/2,Math.max(r[1],a[1])+.2,(r[2]+a[2])/2]);if(!o)return;let h=Ps[t.idx].id;this.sealed||(this.sealed=!0,this.shown="won",this.spot=null,this.th.innerHTML=jr((sr[h+".won"]??sr.won)[0]));let l=this.th.clientWidth||120,c=$(t.metT/.28),u=1+.16*Math.sin(c*Math.PI),[f,m]=this.free(o[0]-l*.34,o[1]-l*.97,l,o[0],o[1]);this.th.style.opacity="1",this.th.style.transform=`translate(${f.toFixed(1)}px,${m.toFixed(1)}px) scale(${u.toFixed(3)})`}height(){let t=this.app,e=t.cur.pz.need?.(t.cur.w);if(!e)return"";let i=t.screen(e.a),n=t.screen(e.b),r=innerHeight/100;if(!i||!n)return"";let a=t.time*.6%1,o=i[0]+(n[0]-i[0])*a,h=i[1]+(n[1]-i[1])*a,l=m=>m[0].toFixed(1)+" "+m[1].toFixed(1),c=`<path d="M${l(i)}L${l(n)}" stroke="#2a1a1088" stroke-width="${(r*1.5).toFixed(1)}"/><path d="M${l(i)}L${l(n)}" stroke="#ffe08a" stroke-width="${(r*.85).toFixed(1)}"/><circle cx="${o.toFixed(1)}" cy="${h.toFixed(1)}" r="${(r*1.1).toFixed(1)}" fill="#fffbe8" stroke="none"/>`,u=e.from&&t.screen(e.from),f=[(i[0]+n[0])/2,(i[1]+n[1])/2];if(u){let m=f[1]-u[1],g=Math.floor(Math.abs(m)/(r*2.6));for(let v=1;v<=g;v++)c+=`<circle cx="${(u[0]-r*1.2).toFixed(1)}" cy="${(u[1]+m*(v-.4)/(g+.2)).toFixed(1)}" r="${(r*.75).toFixed(1)}" fill="#ffd873" stroke="#3a2417" stroke-width="${(r*.22).toFixed(1)}"/>`}return`<g fill="none" stroke-linecap="round" stroke-linejoin="round">${c}</g>`}level(){let t=this.app,e=t.cur.pz.level?.();if(!e)return"";let i=t.screen(e.a),n=t.screen(e.b),r=innerHeight/100;if(!i||!n)return"";let a=[(i[0]+n[0])/2,(i[1]+n[1])/2],o=t.radiusPx*.52,h=Math.atan2(n[1]-i[1],n[0]-i[0]),l=h>1.9?h-2*Math.PI:h,c=(v,p)=>`${(a[0]+Math.cos(p)*v).toFixed(1)} ${(a[1]+Math.sin(p)*v).toFixed(1)}`,u=Math.abs(l),f=e.ok,m=(v,p)=>`M${c(v,p+Math.PI)}L${c(v,p)}`,g=`<path d="${m(o*1.12,0)}" stroke="#2a1a1088" stroke-width="${(r*1.3).toFixed(1)}"/><path d="${m(o*1.12,0)}" stroke="#fff6dc" stroke-width="${(r*.55).toFixed(1)}" stroke-dasharray="${(r*.2).toFixed(1)} ${(r*1.6).toFixed(1)}"/><path d="${m(o,l)}" stroke="#2a1a1088" stroke-width="${(r*1.7).toFixed(1)}"/><path d="${m(o,l)}" stroke="${f?"#ffe08a":"#f08a4a"}" stroke-width="${(r*.95).toFixed(1)}"/>`;if(!f)for(let v of u>2?[0]:[0,Math.PI]){let p=l-Math.sign(l)*Math.max(0,u-.14),d=p+Math.sign(l)*.13,y=`M${c(o*.94,l+v)}A${(o*.94).toFixed(1)} ${(o*.94).toFixed(1)} 0 ${u>Math.PI?1:0} ${l>0?0:1} ${c(o*.94,p+v)}M${c(o*.86,d+v)}L${c(o*.94,p+v)}L${c(o*1.03,d+v)}`;g+=`<path d="${y}" stroke="#2a1a1099" stroke-width="${(r*1.4).toFixed(1)}"/><path d="${y}" stroke="#ffe08a" stroke-width="${(r*.7).toFixed(1)}"/>`}return e.k>0&&(g+=`<path d="M${c(o*e.k,l+Math.PI)}L${c(o*e.k,l)}" stroke="#fffbe8" stroke-width="${(r*1.5).toFixed(1)}"/>`),`<g fill="none" stroke-linecap="round" stroke-linejoin="round">${g}</g>`}answer(t,e,i,n,r){let a=this.app,o=a.cur.pz,h=this.pull;if(this.rest-=r,a.grab&&(!h||h.t>0))this.pull=t&&!t.clear?{m:t,p:o.progress,x:0,y:0,s:0,t:0}:null;else if(h){if(a.grab){h.x+=e,h.y+=i,h.s+=n;return}if((h.t+=r)<.45)return;this.pull=null;let l=Math.hypot(...h.m.by)||1,c=h.m.on==="turn"?h.s*Math.sign(h.m.by[0]):(h.x*h.m.by[0]+h.y*h.m.by[1])/l,u=Math.hypot(h.x,h.y,h.s);if(this.rest>0||u<.22||c>.3*Math.min(u,l)||o.progress>h.p+.004||!t)return;this.rest=5;let f=o.red;f&&!f.walking&&!f.act&&f.play(["no",1.2]),a.cur.w.emit("ask",f?.p,.7),a.think=Math.max(a.think,5),a.cue="rule",this.was=a.think,this.f0=a.time-1.8,this.did=0,this.since=0,this.gt=0,this.wait=.5,this.nos++}}wheel(){let t=this.app,e=t.cur,i=e.pz.wheel?.();if(!i||i.near||this.t<1||e.w.toWorld([0,0,1])[2]<.25)return"";let n=innerHeight/100,r=(v,p)=>{let d=v/12*6.28318;return t.screen([i.p[0]+Math.sin(d)*p,i.p[1]+Math.cos(d)*p,i.p[2]+.02])},a=v=>v[0].toFixed(1)+" "+v[1].toFixed(1),o=$(this.t-1),h=i.to,l=.55+.45*Math.sin(this.t*4),c=r(h,i.r),u=`<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${(n*(.95+.35*l)).toFixed(1)}" fill="#fffbe8" stroke="#d2372a" stroke-width="${(n*.32).toFixed(1)}"/>`,f=.5,m=Math.floor((i.left-.3)/f),g=this.t*7%Math.max(4,m+3);for(let v=1;v<=m;v++){let p=r(h-(m+1-v)*f,i.r),d=Math.max(0,1-Math.abs(v-g)/1.5);u+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(n*(.42+.42*d)).toFixed(1)}" fill="${d>.1?"#fffbe8":"#ffd873"}" stroke="#3a2417" stroke-width="${(n*.2).toFixed(1)}"/>`}if(!t.grab){let p=C=>t.at(Math.sin(.42-.84*C)*1.1,Math.cos(.42-.84*C)*1.1),d=Array.from({length:13},(C,R)=>p(R/12)),y=p(1),M=p(.86),b=Math.hypot(y[0]-M[0],y[1]-M[1])||1,E=(y[0]-M[0])/b,w=(y[1]-M[1])/b,_=n*2.4,S=`M${d.map(a).join("L")}M${(y[0]-(E+w*.7)*_).toFixed(1)} ${(y[1]-(w-E*.7)*_).toFixed(1)}L${a(y)}L${(y[0]-(E-w*.7)*_).toFixed(1)} ${(y[1]-(w+E*.7)*_).toFixed(1)}`;u+=`<g opacity="${(.45+.4*l).toFixed(2)}"><path d="${S}" stroke="#2a1a10aa" stroke-width="${(n*1.5).toFixed(1)}"/><path d="${S}" stroke="#ffe08a" stroke-width="${(n*.8).toFixed(1)}"/></g>`}return`<g fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${o.toFixed(2)}">${u}</g>`}under(){return this.trail()+this.pool()+this.wheel()+this.height()+this.level()}round(t,e){return"M"+Array.from({length:28},(i,n)=>this.app.screen([t[0]+Math.cos(n/28*6.2832)*e,t[1],t[2]+Math.sin(n/28*6.2832)*e]).map(r=>r.toFixed(1)).join(" ")).join("L")+"Z"}trail(){let t=this.app,e=t.cur;if(!e.pz.pool?.()||this.t<4.6||!e.pz.road)return"";let i=innerHeight/100,n=e.pz.road().map(c=>t.screen([c[0],c[1]+.02,c[2]])),r=t.radiusPx*.065,a=r,o="",h=0,l=this.t*5%14;for(let c=1;c<n.length;c++)if(a-=Math.hypot(n[c][0]-n[c-1][0],n[c][1]-n[c-1][1]),a<=0){let u=.45+.62*Math.max(0,1-h/6)+.38*Math.max(0,1-Math.abs(h-l)/1.6);o+=`<circle cx="${n[c][0].toFixed(1)}" cy="${n[c][1].toFixed(1)}" r="${(i*u).toFixed(1)}"/>`,a+=r,h++}return`<g fill="#ffd873" stroke="#3a2417" stroke-width="${(i*.18).toFixed(1)}" opacity=".9">${o}</g>`}pool(){let t=this.app.cur.pz.pool?.();if(!t)return"";let e=innerHeight/100,i=t.on?1:.7;return[1,.78,.5].map((n,r)=>`<path d="${this.round(t.p,t.r*n)}" fill="#ffc860" fill-opacity="${(.13*i).toFixed(2)}"${r?"":` stroke="#ffdf9a" stroke-opacity="${(.55*i).toFixed(2)}" stroke-width="${(e*.3).toFixed(1)}"`}/>`).join("")}};var Ql=class{constructor(t,e,i,n){x(this,"done",!1);x(this,"t",0);x(this,"frame",0);x(this,"ready");x(this,"app");x(this,"snd");x(this,"ui");x(this,"fin");x(this,"veil");x(this,"fx",0);x(this,"fy",0);x(this,"fo",0);x(this,"press",0);x(this,"dark",1);x(this,"lead",0);x(this,"ease",new Map);x(this,"g");x(this,"fps");x(this,"inputs",{});x(this,"scenes",[]);this.app=t,this.snd=e,this.ui=n;let r=new URLSearchParams(location.search);this.fps=Math.max(1,Math.min(60,+(r.get("fps")??30)));let a=document.createElement("style");a.textContent="*{transition:none!important;cursor:none!important}#fin{position:fixed;left:0;top:0;width:6vmin;height:6vmin;margin:-3vmin;border-radius:50%;background:#fff3;border:2px solid #fff9;box-shadow:0 0 14px #0006;z-index:9;opacity:0;pointer-events:none}#veil{position:fixed;inset:0;background:#06060a;z-index:10;pointer-events:none}",document.head.append(a);let o=h=>{let l=document.createElement("div");return l.id=h,document.body.append(l),l};this.fin=o("fin"),this.veil=o("veil"),this.ready=i.then(async()=>{await new Promise((l,c)=>{let u=document.createElement("script");u.src="data/film.js",u.onload=()=>l(),u.onerror=()=>c(new Error("no film data")),document.head.append(u)});let h=window.__FILM;this.scenes=h.scenes,this.inputs=h.inputs,t.save.seen=t.save.spun=!0,t.save.done=[],t.save.ended=!1,t.room.painted=!1,t.save.mute=!1,e.mute=!1,t.tileBudget=10,this.g=this.play(),r.get("film")!=="step"?this.live(r.has("auto")):e.log=[[0,"s",{...e.want}]]})}async*play(){for(let[t,e]of this.scenes.entries())yield*this.scene(e,t===0,t===this.scenes.length-1);this.done=!0}step(t=!1){let e=this.snd;e.hold=t,this.app.step(),t||(this.t+=Yt,e.now=this.t,e.frame(this.app.hear())),this.app.tick%2===0&&this.ui()}place(t){let e=this.app;e.cur?.view.dispose(),e.cur=null,e.idx=-1,e.endT=-1,e.save.ended=!1,e.save.done=[...Array(t).keys()],e.set("shelf"),e.room.near=0,e.room.pan=0,e.room.door=0,e.room.swing=0,e.room.painted=!1,e.room.guest.on=e.room.host.on=!1,e.room.frame(),e.lampK=1}async*scene(t,e,i){let n=this.app,r=this.inputs["g"+(t.globe+1)],a=r.input,o={v:0},h=async function*(d,y){for(let M=0;M<d;M++)y?.(M/d),this.step(),o.v++,this.dark=Math.max(0,this.dark-Yt/(e?.8:.35)),yield}.bind(this),l=async function*(d){let y=Math.round(d*60);for(let M=0;M<y;M++)this.step(),this.dark=(M+1)/y,yield;this.dark=1}.bind(this),c=async function*(d,y,M){yield*h(M*60,b=>{this.fx=d+60*(1-b)**2,this.fy=y+50*(1-b)**2,this.fo=Math.min(1,b*3)}),this.press=1}.bind(this);this.dark=1,this.fo=0;let u=0,f=0,m=!1,g=0,v=d=>{let y=n.screen([0,0,0],!0)??[innerWidth/2,innerHeight/2],M=n.radiusPx;return[y[0]+d[2]*M,y[1]-d[3]*M]},p=()=>{for(;f<a.length&&a[f][0]<=u;){let y=a[f++],[M,b]=v(y);this.fx=M,this.fy=b,y[1]===0?(n.down(M,b),m=!0,this.press=1):y[1]===1?n.to(M,b):(n.release(),m=!1,g=u)}if(!m&&f<a.length){let[y,M]=v(a[f]),b=Math.min(1,1/Math.max(1,a[f][0]-u-4));this.fx+=(y-this.fx)*b,this.fy+=(M-this.fy)*b}let d=m||f<a.length&&a[f][0]-u<50;this.fo+=((d?1:0)-this.fo)*.16,u++};if(t.kind==="open"){n.set("title"),n.room.near=1,n.room.frame(),n.lampK=0;for(let y=0;y<30;y++)this.step(!0);n.drawTiles(!0),this.lead=-1,yield*h((t.title??1.6)*60),yield*c(innerWidth*.6,innerHeight*.52,.7),this.snd.event("match"),n.set("shelf"),yield*h((t.shelf??3)*60,()=>{this.fo*=.96});let d=n.room.slots[0].pos.clone().project(n.st.cam);for(yield*c((d.x+1)/2*innerWidth,(1-d.y)/2*innerHeight,.6),await n.pick(0);n.mode!=="held";)yield*h(1,()=>{this.fo*=.92});yield*h(t.to*60,p),yield*l(.3);return}for(this.place(t.globe),await n.pick(t.globe);n.mode!=="held";)this.step(!0);if(t.kind==="play"){for(;u<t.from*60;)p(),this.step(!0);this.lead=-1,yield*h((t.to-t.from)*60,p)}else{for(;u<(r.solvedAt+.5)*60;)p(),this.step(!0);for(n.release(),this.fo=0;n.endT<0||n.mode!=="end"||n.endT<t.from;)this.step(!0);n.drawTiles(!0),this.lead=-1,yield*h((t.to-t.from)*60)}yield*l(i?1.6:.3)}paint(){this.app.draw(this.frame<3),this.press*=.86,this.fin.style.opacity=String(this.fo),this.fin.style.transform=`translate(${this.fx}px,${this.fy}px) scale(${1-.22*this.press})`,this.veil.style.opacity=String(this.dark);let e=1-Math.exp(-(this.lead<0?9:60/this.fps*Yt)*7);this.lead=0;for(let i of["title","think","line"]){let n=document.getElementById(i),r=i==="title"?n.classList.contains("on")?1:0:+n.style.opacity,a=this.ease.get(n)??0,o=a+(r-a)*(i==="title"?e*.35:e);this.ease.set(n,o),n.style.opacity=String(o)}}async next(){await this.ready;let t=Math.round((this.frame+1)*60/this.fps)-Math.round(this.frame*60/this.fps);for(let e=0;e<t;e++)if((await this.g.next()).done)return!1;return this.frame++,this.paint(),!0}async wav(t=0){let e=await Zl(this.snd.log,this.t+t),i=e.getChannelData(0),n=e.getChannelData(1),r=i.length,a=new DataView(new ArrayBuffer(44+r*4)),o=(c,u)=>{for(let f=0;f<u.length;f++)a.setUint8(c+f,u.charCodeAt(f))};o(0,"RIFF"),a.setUint32(4,36+r*4,!0),o(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,1,!0),a.setUint16(22,2,!0),a.setUint32(24,48e3,!0),a.setUint32(28,192e3,!0),a.setUint16(32,4,!0),a.setUint16(34,16,!0),o(36,"data"),a.setUint32(40,r*4,!0);for(let c=0;c<r;c++)a.setInt16(44+c*4,Math.max(-1,Math.min(1,i[c]))*32767,!0),a.setInt16(46+c*4,Math.max(-1,Math.min(1,n[c]))*32767,!0);let h=new Uint8Array(a.buffer),l="";for(let c=0;c<h.length;c+=32768)l+=String.fromCharCode.apply(null,h.subarray(c,c+32768));return btoa(l)}async live(t){let e=this.app;e.set("title"),e.room.near=1,e.room.frame(),this.dark=0,this.paint(),t?addEventListener("pointerdown",()=>this.snd.unlock(),{once:!0}):await new Promise(r=>addEventListener("pointerdown",()=>{this.snd.unlock(),r()},{once:!0}));let i=0,n=0;for(;;){let r=await new Promise(requestAnimationFrame),a=i?(r-i)/1e3:0;i=r,n=Math.min(n+a,.1);let o=0;for(;n>=Yt;){let h=performance.now();if((await this.g.next()).done){this.paint(),document.title="film done";return}n-=Yt,o++,performance.now()-h>60&&(i=0,n=0)}o&&this.paint()}}};ri.on=new URLSearchParams(location.search).get("hand")==="old";ri.look=new URLSearchParams(location.search).get("look")==="1";var oi=s=>document.getElementById(s),_o=new URLSearchParams(location.search).get("film"),Vm=_o!==null||new URLSearchParams(location.search).has("cap"),cs=oi("c"),_t=new Xl(cs,Vm),Ge=new Yl,sn=window;_o!==null&&(sn.CAPDPR=devicePixelRatio);Ge.mute=_t.save.mute;oi("snd").classList.toggle("off",Ge.mute);Am(oi("title"));var T_=[[78,1,.8,0,0,0,0],[74,.8,1,0,0,.7,0],[66,.6,.9,.6,0,0,0],[72,.7,.8,0,.5,1.2,0],[88,.9,.5,.8,.5,0,0],[70,1.1,.6,0,0,0,0],[66,.45,1,.9,.6,0,1],[60,.5,.8,.7,.5,0,1],[82,.8,1.1,.4,.4,.9,0],[56,.35,.6,1,.4,0,1]];_t.onEvent=s=>{s.n==="quiet"?Ge.set({bpm:60,density:.3,layers:{box:.5,pad:.7,piano:0,bass:0,bell:0}}):(s.n==="doorknock"&&Ge.set({density:0,layers:{box:0,pad:0,piano:0,bass:0,bell:0}}),Ge.event(s.n,s.a??1))};var E_=[0,-3,2,-5,0,4,-3,-5,2,0];_t.onMode=s=>{oi("title").classList.toggle("on",s==="title"||s==="end"&&_t.endT>34.5),oi("back").classList.toggle("on",s==="held"&&_t.endT<0),oi("again").classList.toggle("on",s==="held"&&_t.endT<0),oi("snd").classList.toggle("on",s!=="title"&&s!=="end"),oi("back").classList.remove("glow");let t=_t.save.done.length;if(s==="shelf"&&Ge.set({tr:0,bpm:88,density:1,lonely:t>=7&&!_t.save.ended,layers:{box:1,pad:1,piano:t>=2?1:0,bass:t>=4?1:0,bell:t>=7?1:0}}),s==="lift"){let[e,i,n,r,a,o,h]=T_[_t.idx];Ge.set({tr:E_[_t.idx]??0,bpm:e,density:.7,lonely:!!h&&!_t.save.done.includes(_t.idx),layers:{box:i,pad:n,piano:r,bass:a,bell:o}})}};var Hm=new Jl(_t);sn.coach=Hm;var Om=!1,Sd=()=>{let s=_t.mode==="held"&&_t.doneT>3;s!==Om&&(Om=s,oi("back").classList.toggle("glow",s)),_t.endT>=0&&(oi("back").classList.remove("on"),oi("again").classList.remove("on"),oi("title").classList.toggle("on",_t.mode==="end"&&_t.endT>34.5)),Hm.tick(Yt*2)},wd=_t.start();sn.app=_t;sn.snd=Ge;sn.ready=wd.then(()=>_t.onMode(_t.mode));sn.renderLog=Zl;sn.HINTSHEET=[sr,jr];var Gm=()=>{_t.step(),Ge.now=_t.time,Ge.frame(_t.hear()),_t.tick%2===0&&Sd()};sn.uiTick=()=>Sd();sn.run=s=>{for(let t=0;t<s;t++)Gm()};_o!==null&&(sn.film=new Ql(_t,Ge,wd,Sd));addEventListener("resize",()=>_t.resize());Vm||wd.then(()=>{let s=performance.now(),t=0,e=[],i=6,n=0,r=0,a=3,o=()=>{e=[],n=0,i=3};document.addEventListener("visibilitychange",o),addEventListener("focus",o),addEventListener("resize",o);let h=c=>{_t.slow=c,_t.st.samples=c>1?2:4,_t.tileBudget=c?1:2,_t.resize(),o(),r=0},l=c=>{requestAnimationFrame(l);let u=c-s;s=c,t=Math.min(t+u/1e3,.08);let f=0;for(;t>=Yt;)Gm(),t-=Yt,f++;if(f&&!document.hidden&&(_t.draw(),Wm()),document.hidden||u>220){u>900&&o();return}if(i>0){i-=u/1e3;return}if(e.push(u),e.length<90)return;e.sort((v,p)=>v-p);let m=e[45],g=e[75];e=[],n=m>23.5?n+1:0,r=g<18.5?r+1:0,n>=2&&_t.slow<2?(a=Math.min(a*(_t.slow0?2:1),40),_t.slow0=1,h(_t.slow+1)):_t.slow&&r>=a&&h(_t.slow-1)};requestAnimationFrame(l)});var Bm=oi("tip");function Wm(){let s=_t.grip();Bm.style.opacity=s?"1":"0",s&&(Bm.style.transform=`translate(${s[0].toFixed(1)}px,${s[1].toFixed(1)}px)`)}sn.markTip=Wm;sn.MOVE={advise:Vl,along:ns,stroke:Xr};var qm=()=>(Ge.unlock(),_t.mode==="title"?(_t.here(9)<=.3||(Ge.event("match"),_t.set("shelf")),!0):!1),nn=new Map,bd=0,zm=!1;cs.addEventListener("pointerdown",s=>{if(_o===null){s.preventDefault();try{cs.setPointerCapture(s.pointerId)}catch{}if(!qm()){if(nn.set(s.pointerId,{x:s.clientX,y:s.clientY}),zm=s.button===2,nn.size===1)_t.down(s.clientX,s.clientY),zm&&ri.on&&(_t.grab="foot");else if(ri.on){let[t,e]=[...nn.values()];bd=Math.atan2(e.y-t.y,e.x-t.x),_t.tap=null}}}});cs.addEventListener("pointermove",s=>{let t=nn.get(s.pointerId);if(!t){cs.style.cursor=_t.mode==="shelf"&&_t.slotAt(s.clientX,s.clientY)>=0?"pointer":_t.mode==="held"&&ri.on&&_t.where(s.clientX,s.clientY)==="foot"?"ew-resize":"";return}let e=s.clientX-t.x,i=s.clientY-t.y;if(t.x=s.clientX,t.y=s.clientY,!ri.on){nn.keys().next().value===s.pointerId&&_t.to(s.clientX,s.clientY);return}if(nn.size===1)_t.move(e,i);else{let[n,r]=[...nn.values()],a=Math.atan2(r.y-n.y,r.x-n.x),o=a-bd;o>Math.PI&&(o-=2*Math.PI),o<-Math.PI&&(o+=2*Math.PI),bd=a,_t.move(e/2,i/2,o)}});var $m=s=>{let t=nn.keys().next().value===s.pointerId;if(nn.delete(s.pointerId)){if(!ri.on&&t&&nn.size){_t.release(),nn.clear();return}nn.size||_t.up(s.clientX,s.clientY)}};cs.addEventListener("pointerup",$m);cs.addEventListener("pointercancel",$m);cs.addEventListener("contextmenu",s=>s.preventDefault());cs.addEventListener("wheel",s=>{s.preventDefault(),_t.cur&&_t.mode==="held"&&_t.cur.w.hand.spin((Math.abs(s.deltaX)>Math.abs(s.deltaY)?s.deltaX:s.deltaY)*.0022)},{passive:!1});var ta=new Set;addEventListener("keydown",s=>{if(_o!==null||s.metaKey||s.ctrlKey||s.altKey)return;let t=s.key.toLowerCase();if(!qm()){if(t==="escape"&&_t.putBack(),_t.mode==="shelf"&&(t==="enter"||t===" ")){for(let e=0;e<_t.n;e++)if(!_t.save.done.includes(e)&&_t.unlocked(e)){_t.pick(e);break}}/^(arrow|[wasdqe]$)/.test(t)&&(ta.add(t),s.preventDefault())}});addEventListener("keyup",s=>ta.delete(s.key.toLowerCase()));addEventListener("blur",()=>{ta.clear()});setInterval(()=>{let s=_t.cur?.w.hand;if(!s||_t.mode!=="held")return;let t=.034,e=(...a)=>a.some(o=>ta.has(o))?t:0,i=e("arrowright","d")-e("arrowleft","a"),n=e("arrowup","w")-e("arrowdown","s"),r=e("e")-e("q");(i||n)&&s.drag(i,n),r&&s.spin(r),s.held=!!(_t.grab||ta.size),ta.size&&s.pl&&(i||n||r)&&_t.release()},16);oi("back").onclick=()=>_t.putBack();oi("again").onclick=()=>_t.again();oi("snd").onclick=()=>{Ge.unlock(),Ge.setMute(!Ge.mute),_t.save.mute=Ge.mute,oi("snd").classList.toggle("off",Ge.mute),ir(_t.save)};document.addEventListener("visibilitychange",()=>{document.hidden?Ge.ctx?.suspend():Ge.ctx?.resume()});})();
