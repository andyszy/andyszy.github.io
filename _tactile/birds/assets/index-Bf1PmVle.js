(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=t(a);fetch(a.href,s)}})();const Jd="modulepreload",qd=function(n,e){return new URL(n,e).href},jo={},Zd=function(e,t,i){let a=Promise.resolve();if(t&&t.length>0){let c=function(f){return Promise.all(f.map(g=>Promise.resolve(g).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const r=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");a=c(t.map(f=>{if(f=qd(f,i),f in jo)return;jo[f]=!0;const g=f.endsWith(".css"),d=g?'[rel="stylesheet"]':"";if(i)for(let A=r.length-1;A>=0;A--){const _=r[A];if(_.href===f&&(!g||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${d}`))return;const p=document.createElement("link");if(p.rel=g?"stylesheet":Jd,g||(p.as="script"),p.crossOrigin="",p.href=f,l&&p.setAttribute("nonce",l),document.head.appendChild(p),g)return new Promise((A,_)=>{p.addEventListener("load",A),p.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(r){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=r,window.dispatchEvent(o),!o.defaultPrevented)throw r}return a.then(r=>{for(const o of r||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})};const Eo="188",zn={ROTATE:0,DOLLY:1,PAN:2},On={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},jd=0,$o=1,$d=2,cs=1,eh=2,ha=3,mn=0,zt=1,li=2,Hn=0,ga=1,el=2,tl=3,il=4,th=5,Nn=100,ih=101,nh=102,ah=103,sh=104,rh=200,oh=201,lh=202,ch=203,wc=204,vc=205,dh=206,hh=207,fh=208,uh=209,ph=210,gh=211,mh=212,Ah=213,bh=214,vr=0,Mr=1,xr=2,Ea=3,yr=4,Sr=5,Tr=6,Cr=7,Mc=0,Eh=1,_h=2,Li=0,xc=1,yc=2,Sc=3,Tc=4,Cc=5,Bc=6,Dc=7,Rc=300,$i=301,An=302,ds=303,hs=304,Br=1e3,Pi=1001,Dr=1002,bt=1003,Hs=1004,nl=1005,Vt=1006,wh=1007,Wn=1008,jt=1009,kc=1010,Fc=1011,_a=1012,_o=1013,Mi=1014,$t=1015,xi=1016,wo=1017,vo=1018,Yn=1020,Pc=35902,Ic=35899,Lc=1021,Nc=1022,wi=1023,Ui=1026,Fi=1027,Mo=1028,xo=1029,bn=1030,yo=1031,So=1033,fs=33776,us=33777,ps=33778,gs=33779,Rr=35840,kr=35841,Fr=35842,Pr=35843,Ir=36196,Lr=37492,Nr=37496,Ur=37488,Or=37489,bs=37490,Qr=37491,zr=37808,Hr=37809,Gr=37810,Vr=37811,Wr=37812,Yr=37813,Xr=37814,Kr=37815,Jr=37816,qr=37817,Zr=37818,jr=37819,$r=37820,eo=37821,to=36492,io=36494,no=36495,ao=36283,so=36284,Es=36285,ro=36286,_s=2300,oo=2301,Gs=2302,al=2303,sl=2400,rl=2401,ol=2402,vh=2500,Mh=3200,lo=0,xh=1,Ji="",Xt="srgb",wa="srgb-linear",ws="linear",$e="srgb",Vs=7680,yh=519,Sh=512,Th=513,Ch=514,Uc=515,Bh=516,Dh=517,Oc=518,Qc=519,Rh=35044,ll="300 es",ci=2e3,vs=2001;function kh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Fh(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ms(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ph(){const n=Ms("canvas");return n.style.display="block",n}const cl={};function dl(...n){const e="THREE."+n.shift();console.log(e,...n)}function zc(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Le(...n){n=zc(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ie(...n){n=zc(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ii(...n){const e=n.join(" ");e in cl||(cl[e]=!0,Le(...n))}function Ih(n,e,t){return new Promise(function(i,a){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Lh={[vr]:vr,[xr]:Tr,[yr]:yr,[Ea]:Sr,[Mr]:Mr,[Tr]:xr,[Cr]:Cr,[Sr]:Ea};class tn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const a=i[e];if(a!==void 0){const s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}}const Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hl=1234567;const ma=Math.PI/180,va=180/Math.PI;function En(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pt[n&255]+Pt[n>>8&255]+Pt[n>>16&255]+Pt[n>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[i&255]+Pt[i>>8&255]+Pt[i>>16&255]+Pt[i>>24&255]).toLowerCase()}function Ge(n,e,t){return Math.max(e,Math.min(t,n))}function To(n,e){return(n%e+e)%e}function Nh(n,e,t,i,a){return i+(n-e)*(a-i)/(t-e)}function Uh(n,e,t){return n!==e?(t-n)/(e-n):0}function Aa(n,e,t){return(1-t)*n+t*e}function Oh(n,e,t,i){return Aa(n,e,1-Math.exp(-t*i))}function Qh(n,e=1){return e-Math.abs(To(n,e*2)-e)}function zh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Hh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Gh(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Vh(n,e){return n+Math.random()*(e-n)}function Wh(n){return n*(.5-Math.random())}function Yh(n){n!==void 0&&(hl=n);let e=hl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xh(n){return n*ma}function Kh(n){return n*va}function Jh(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function qh(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function xs(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Zh(n,e,t,i,a){const s=Math.cos,r=Math.sin,o=s(t/2),l=r(t/2),c=s((e+i)/2),f=r((e+i)/2),g=s((e-i)/2),d=r((e-i)/2),p=s((i-e)/2),A=r((i-e)/2);switch(a){case"XYX":n.set(o*f,l*g,l*d,o*c);break;case"YZY":n.set(l*d,o*f,l*g,o*c);break;case"ZXZ":n.set(l*g,l*d,o*f,o*c);break;case"XZX":n.set(o*f,l*A,l*p,o*c);break;case"YXY":n.set(l*p,o*f,l*A,o*c);break;case"ZYZ":n.set(l*A,l*p,o*f,o*c);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Co(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hc(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Co(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Gc(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Co(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const jh={DEG2RAD:ma,RAD2DEG:va,generateUUID:En,clamp:Ge,euclideanModulo:To,mapLinear:Nh,inverseLerp:Uh,lerp:Aa,damp:Oh,pingpong:Qh,smoothstep:zh,smootherstep:Hh,randInt:Gh,randFloat:Vh,randFloatSpread:Wh,seededRandom:Yh,degToRad:Xh,radToDeg:Kh,isPowerOfTwo:Jh,ceilPowerOfTwo:qh,floorPowerOfTwo:xs,setQuaternionFromProperEuler:Zh,normalize:Gc,denormalize:Hc},Yo=class Yo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*a+e.x,this.y=s*a+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yo.prototype.isVector2=!0;let ke=Yo;class Oi{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,s,r,o){let l=i[a+0],c=i[a+1],f=i[a+2],g=i[a+3],d=s[r+0],p=s[r+1],A=s[r+2],_=s[r+3];if(g!==_||l!==d||c!==p||f!==A){let u=l*d+c*p+f*A+g*_;u<0&&(d=-d,p=-p,A=-A,_=-_,u=-u);let h=1-o;if(u<.9995){const w=Math.acos(u),S=Math.sin(w);h=Math.sin(h*w)/S,o=Math.sin(o*w)/S,l=l*h+d*o,c=c*h+p*o,f=f*h+A*o,g=g*h+_*o}else{l=l*h+d*o,c=c*h+p*o,f=f*h+A*o,g=g*h+_*o;const w=1/Math.sqrt(l*l+c*c+f*f+g*g);l*=w,c*=w,f*=w,g*=w}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=g}static multiplyQuaternionsFlat(e,t,i,a,s,r){const o=i[a],l=i[a+1],c=i[a+2],f=i[a+3],g=s[r],d=s[r+1],p=s[r+2],A=s[r+3];return e[t]=o*A+f*g+l*p-c*d,e[t+1]=l*A+f*d+c*g-o*p,e[t+2]=c*A+f*p+o*d-l*g,e[t+3]=f*A-o*g-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(a/2),g=o(s/2),d=l(i/2),p=l(a/2),A=l(s/2);switch(r){case"XYZ":this._x=d*f*g+c*p*A,this._y=c*p*g-d*f*A,this._z=c*f*A+d*p*g,this._w=c*f*g-d*p*A;break;case"YXZ":this._x=d*f*g+c*p*A,this._y=c*p*g-d*f*A,this._z=c*f*A-d*p*g,this._w=c*f*g+d*p*A;break;case"ZXY":this._x=d*f*g-c*p*A,this._y=c*p*g+d*f*A,this._z=c*f*A+d*p*g,this._w=c*f*g-d*p*A;break;case"ZYX":this._x=d*f*g-c*p*A,this._y=c*p*g+d*f*A,this._z=c*f*A-d*p*g,this._w=c*f*g+d*p*A;break;case"YZX":this._x=d*f*g+c*p*A,this._y=c*p*g+d*f*A,this._z=c*f*A-d*p*g,this._w=c*f*g-d*p*A;break;case"XZY":this._x=d*f*g-c*p*A,this._y=c*p*g-d*f*A,this._z=c*f*A+d*p*g,this._w=c*f*g+d*p*A;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],a=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],f=t[6],g=t[10],d=i+o+g;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-c)*p,this._z=(r-a)*p}else if(i>o&&i>g){const p=2*Math.sqrt(1+i-o-g);this._w=(f-l)/p,this._x=.25*p,this._y=(a+r)/p,this._z=(s+c)/p}else if(o>g){const p=2*Math.sqrt(1+o-i-g);this._w=(s-c)/p,this._x=(a+r)/p,this._y=.25*p,this._z=(l+f)/p}else{const p=2*Math.sqrt(1+g-i-o);this._w=(r-a)/p,this._x=(s+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,a=e._y,s=e._z,r=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+r*o+a*c-s*l,this._y=a*f+r*l+s*o-i*c,this._z=s*f+r*c+i*l-a*o,this._w=r*f-i*o-a*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,a=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,a=-a,s=-s,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Xo=class Xo{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*a,this.y=s[1]*t+s[4]*i+s[7]*a,this.z=s[2]*t+s[5]*i+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,a=this.z,s=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*a-o*i),f=2*(o*t-s*a),g=2*(s*i-r*t);return this.x=t+l*c+r*g-o*f,this.y=i+l*f+o*c-s*g,this.z=a+l*g+s*f-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*a,this.y=s[1]*t+s[5]*i+s[9]*a,this.z=s[2]*t+s[6]*i+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,a=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=a*l-s*o,this.y=s*r-i*l,this.z=i*o-a*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ws.copy(this).projectOnVector(e),this.sub(Ws)}reflect(e){return this.sub(Ws.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Xo.prototype.isVector3=!0;let Q=Xo;const Ws=new Q,fl=new Oi,Ko=class Ko{constructor(e,t,i,a,s,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,r,o,l,c)}set(e,t,i,a,s,r,o,l,c){const f=this.elements;return f[0]=e,f[1]=a,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],f=i[4],g=i[7],d=i[2],p=i[5],A=i[8],_=a[0],u=a[3],h=a[6],w=a[1],S=a[4],x=a[7],y=a[2],v=a[5],m=a[8];return s[0]=r*_+o*w+l*y,s[3]=r*u+o*S+l*v,s[6]=r*h+o*x+l*m,s[1]=c*_+f*w+g*y,s[4]=c*u+f*S+g*v,s[7]=c*h+f*x+g*m,s[2]=d*_+p*w+A*y,s[5]=d*u+p*S+A*v,s[8]=d*h+p*x+A*m,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*r*f-t*o*c-i*s*f+i*o*l+a*s*c-a*r*l}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],f=e[8],g=f*r-o*c,d=o*l-f*s,p=c*s-r*l,A=t*g+i*d+a*p;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/A;return e[0]=g*_,e[1]=(a*c-f*i)*_,e[2]=(o*i-a*r)*_,e[3]=d*_,e[4]=(f*t-a*l)*_,e[5]=(a*s-o*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(r*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-a*c,a*l,-a*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ys.makeScale(e,t)),this}rotate(e){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ys.makeRotation(-e)),this}translate(e,t){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ys.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ko.prototype.isMatrix3=!0;let Oe=Ko;const Ys=new Oe,ul=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pl=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $h(){const n={enabled:!0,workingColorSpace:wa,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===$e&&(a.r=Ni(a.r),a.g=Ni(a.g),a.b=Ni(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===$e&&(a.r=Gn(a.r),a.g=Gn(a.g),a.b=Gn(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ji?ws:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wa]:{primaries:e,whitePoint:i,transfer:ws,toXYZ:ul,fromXYZ:pl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:i,transfer:$e,toXYZ:ul,fromXYZ:pl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),n}const Xe=$h();function Ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let xn;class ef{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xn===void 0&&(xn=Ms("canvas")),xn.width=e.width,xn.height=e.height;const a=xn.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=xn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ms("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const a=i.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=Ni(s[r]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ni(t[i]/255)*255):t[i]=Ni(t[i]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let tf=0;class Bo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(Xs(a[r].image)):s.push(Xs(a[r]))}else s=Xs(a);i.url=s}return t||(e.images[this.uuid]=i),i}}function Xs(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ef.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}let nf=0;const Ks=new Q;class Lt extends tn{constructor(e=Lt.DEFAULT_IMAGE,t=Lt.DEFAULT_MAPPING,i=Pi,a=Pi,s=Vt,r=Wn,o=wi,l=jt,c=Lt.DEFAULT_ANISOTROPY,f=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=En(),this.name="",this.source=new Bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ks).x}get height(){return this.source.getSize(Ks).y}get depth(){return this.source.getSize(Ks).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Br:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Br:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Rc;Lt.DEFAULT_ANISOTROPY=1;const Jo=class Jo{constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*i+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Ge(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,a,s;const l=e.elements,c=l[0],f=l[4],g=l[8],d=l[1],p=l[5],A=l[9],_=l[2],u=l[6],h=l[10];if(Math.abs(f-d)<.01&&Math.abs(g-_)<.01&&Math.abs(A-u)<.01){if(Math.abs(f+d)<.1&&Math.abs(g+_)<.1&&Math.abs(A+u)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,x=(p+1)/2,y=(h+1)/2,v=(f+d)/4,m=(g+_)/4,M=(A+u)/4;return S>x&&S>y?S<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(S),a=v/i,s=m/i):x>y?x<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(x),i=v/a,s=M/a):y<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(y),i=m/s,a=M/s),this.set(i,a,s,t),this}let w=Math.sqrt((u-A)*(u-A)+(g-_)*(g-_)+(d-f)*(d-f));return Math.abs(w)<.001&&(w=1),this.x=(u-A)/w,this.y=(g-_)/w,this.z=(d-f)/w,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jo.prototype.isVector4=!0;let dt=Jo;class af extends tn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];const a=i.count;for(let s=0;s<a;s++)this.textures[s]=new Lt({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++){const o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const a=this._depthTexture;this.textures.length===0&&a!==null&&a.renderTarget===this&&(a.image.width=e,a.image.height=t,a.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new Bo(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vi extends af{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Vc extends Lt{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=bt,this.minFilter=bt,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class sf extends Lt{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=bt,this.minFilter=bt,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Is=class Is{constructor(e,t,i,a,s,r,o,l,c,f,g,d,p,A,_,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,r,o,l,c,f,g,d,p,A,_,u)}set(e,t,i,a,s,r,o,l,c,f,g,d,p,A,_,u){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=a,h[1]=s,h[5]=r,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=g,h[14]=d,h[3]=p,h[7]=A,h[11]=_,h[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Is().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,a=1/yn.setFromMatrixColumn(e,0).length(),s=1/yn.setFromMatrixColumn(e,1).length(),r=1/yn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,a=e.y,s=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),f=Math.cos(s),g=Math.sin(s);if(e.order==="XYZ"){const d=r*f,p=r*g,A=o*f,_=o*g;t[0]=l*f,t[4]=-l*g,t[8]=c,t[1]=p+A*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=A+p*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*f,p=l*g,A=c*f,_=c*g;t[0]=d+_*o,t[4]=A*o-p,t[8]=r*c,t[1]=r*g,t[5]=r*f,t[9]=-o,t[2]=p*o-A,t[6]=_+d*o,t[10]=r*l}else if(e.order==="ZXY"){const d=l*f,p=l*g,A=c*f,_=c*g;t[0]=d-_*o,t[4]=-r*g,t[8]=A+p*o,t[1]=p+A*o,t[5]=r*f,t[9]=_-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const d=r*f,p=r*g,A=o*f,_=o*g;t[0]=l*f,t[4]=A*c-p,t[8]=d*c+_,t[1]=l*g,t[5]=_*c+d,t[9]=p*c-A,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,p=r*c,A=o*l,_=o*c;t[0]=l*f,t[4]=_-d*g,t[8]=A*g+p,t[1]=g,t[5]=r*f,t[9]=-o*f,t[2]=-c*f,t[6]=p*g+A,t[10]=d-_*g}else if(e.order==="XZY"){const d=r*l,p=r*c,A=o*l,_=o*c;t[0]=l*f,t[4]=-g,t[8]=c*f,t[1]=d*g+_,t[5]=r*f,t[9]=p*g-A,t[2]=A*g-p,t[6]=o*f,t[10]=_*g+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rf,e,of)}lookAt(e,t,i){const a=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),Vi.crossVectors(i,Wt),Vi.lengthSq()===0&&(Math.abs(i.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),Vi.crossVectors(i,Wt)),Vi.normalize(),Ia.crossVectors(Wt,Vi),a[0]=Vi.x,a[4]=Ia.x,a[8]=Wt.x,a[1]=Vi.y,a[5]=Ia.y,a[9]=Wt.y,a[2]=Vi.z,a[6]=Ia.z,a[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],f=i[1],g=i[5],d=i[9],p=i[13],A=i[2],_=i[6],u=i[10],h=i[14],w=i[3],S=i[7],x=i[11],y=i[15],v=a[0],m=a[4],M=a[8],k=a[12],C=a[1],I=a[5],G=a[9],P=a[13],N=a[2],H=a[6],ee=a[10],V=a[14],ie=a[3],X=a[7],ne=a[11],ge=a[15];return s[0]=r*v+o*C+l*N+c*ie,s[4]=r*m+o*I+l*H+c*X,s[8]=r*M+o*G+l*ee+c*ne,s[12]=r*k+o*P+l*V+c*ge,s[1]=f*v+g*C+d*N+p*ie,s[5]=f*m+g*I+d*H+p*X,s[9]=f*M+g*G+d*ee+p*ne,s[13]=f*k+g*P+d*V+p*ge,s[2]=A*v+_*C+u*N+h*ie,s[6]=A*m+_*I+u*H+h*X,s[10]=A*M+_*G+u*ee+h*ne,s[14]=A*k+_*P+u*V+h*ge,s[3]=w*v+S*C+x*N+y*ie,s[7]=w*m+S*I+x*H+y*X,s[11]=w*M+S*G+x*ee+y*ne,s[15]=w*k+S*P+x*V+y*ge,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],a=e[8],s=e[12],r=e[1],o=e[5],l=e[9],c=e[13],f=e[2],g=e[6],d=e[10],p=e[14],A=e[3],_=e[7],u=e[11],h=e[15],w=l*p-c*d,S=o*p-c*g,x=o*d-l*g,y=r*p-c*f,v=r*d-l*f,m=r*g-o*f;return t*(_*w-u*S+h*x)-i*(A*w-u*y+h*v)+a*(A*S-_*y+h*m)-s*(A*x-_*v+u*m)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],a=e[8],s=e[1],r=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(r*f-o*c)-i*(s*f-o*l)+a*(s*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],f=e[8],g=e[9],d=e[10],p=e[11],A=e[12],_=e[13],u=e[14],h=e[15],w=t*o-i*r,S=t*l-a*r,x=t*c-s*r,y=i*l-a*o,v=i*c-s*o,m=a*c-s*l,M=f*_-g*A,k=f*u-d*A,C=f*h-p*A,I=g*u-d*_,G=g*h-p*_,P=d*h-p*u,N=w*P-S*G+x*I+y*C-v*k+m*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/N;return e[0]=(o*P-l*G+c*I)*H,e[1]=(a*G-i*P-s*I)*H,e[2]=(_*m-u*v+h*y)*H,e[3]=(d*v-g*m-p*y)*H,e[4]=(l*C-r*P-c*k)*H,e[5]=(t*P-a*C+s*k)*H,e[6]=(u*x-A*m-h*S)*H,e[7]=(f*m-d*x+p*S)*H,e[8]=(r*G-o*C+c*M)*H,e[9]=(i*C-t*G-s*M)*H,e[10]=(A*v-_*x+h*w)*H,e[11]=(g*x-f*v-p*w)*H,e[12]=(o*k-r*I-l*M)*H,e[13]=(t*I-i*k+a*M)*H,e[14]=(_*S-A*y-u*w)*H,e[15]=(f*y-g*S+d*w)*H,this}scale(e){const t=this.elements,i=e.x,a=e.y,s=e.z;return t[0]*=i,t[4]*=a,t[8]*=s,t[1]*=i,t[5]*=a,t[9]*=s,t[2]*=i,t[6]*=a,t[10]*=s,t[3]*=i,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),a=Math.sin(t),s=1-i,r=e.x,o=e.y,l=e.z,c=s*r,f=s*o;return this.set(c*r+i,c*o-a*l,c*l+a*o,0,c*o+a*l,f*o+i,f*l-a*r,0,c*l-a*o,f*l+a*r,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,s,r){return this.set(1,i,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){const a=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,c=s+s,f=r+r,g=o+o,d=s*c,p=s*f,A=s*g,_=r*f,u=r*g,h=o*g,w=l*c,S=l*f,x=l*g,y=i.x,v=i.y,m=i.z;return a[0]=(1-(_+h))*y,a[1]=(p+x)*y,a[2]=(A-S)*y,a[3]=0,a[4]=(p-x)*v,a[5]=(1-(d+h))*v,a[6]=(u+w)*v,a[7]=0,a[8]=(A+S)*m,a[9]=(u-w)*m,a[10]=(1-(d+_))*m,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let r=yn.set(a[0],a[1],a[2]).length();const o=yn.set(a[4],a[5],a[6]).length(),l=yn.set(a[8],a[9],a[10]).length();s<0&&(r=-r),ni.copy(this);const c=1/r,f=1/o,g=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=f,ni.elements[5]*=f,ni.elements[6]*=f,ni.elements[8]*=g,ni.elements[9]*=g,ni.elements[10]*=g,t.setFromRotationMatrix(ni),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,a,s,r,o=ci,l=!1){const c=this.elements,f=2*s/(t-e),g=2*s/(i-a),d=(t+e)/(t-e),p=(i+a)/(i-a);let A,_;if(l)A=s/(r-s),_=r*s/(r-s);else if(o===ci)A=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===vs)A=-r/(r-s),_=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=g,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=A,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,a,s,r,o=ci,l=!1){const c=this.elements,f=2/(t-e),g=2/(i-a),d=-(t+e)/(t-e),p=-(i+a)/(i-a);let A,_;if(l)A=1/(r-s),_=r/(r-s);else if(o===ci)A=-2/(r-s),_=-(r+s)/(r-s);else if(o===vs)A=-1/(r-s),_=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=g,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=A,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Is.prototype.isMatrix4=!0;let ut=Is;const yn=new Q,ni=new ut,rf=new Q(0,0,0),of=new Q(1,1,1),Vi=new Q,Ia=new Q,Wt=new Q,gl=new ut,ml=new Oi;class en{constructor(e=0,t=0,i=0,a=en.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const a=e.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],f=a[9],g=a[2],d=a[6],p=a[10];switch(t){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-g,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ge(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-g,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ge(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ml.setFromEuler(this),this.setFromQuaternion(ml,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}en.DEFAULT_ORDER="XYZ";class Wc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let lf=0;const Al=new Q,Sn=new Oi,Ti=new ut,La=new Q,na=new Q,cf=new Q,df=new Oi,bl=new Q(1,0,0),El=new Q(0,1,0),_l=new Q(0,0,1),wl={type:"added"},hf={type:"removed"},Tn={type:"childadded",child:null},Js={type:"childremoved",child:null};let qs=!0,Zs=!0;class fi extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fi.DEFAULT_UP.clone();const e=new Q,t=new en,i=new Oi,a=new Q(1,1,1);function s(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ut},normalMatrix:{value:new Oe}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=qs,this.matrixWorldAutoUpdate=Zs,this.matrixWorldNeedsUpdate=!1,this.layers=new Wc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sn.setFromAxisAngle(e,t),this.quaternion.multiply(Sn),this}rotateOnWorldAxis(e,t){return Sn.setFromAxisAngle(e,t),this.quaternion.premultiply(Sn),this}rotateX(e){return this.rotateOnAxis(bl,e)}rotateY(e){return this.rotateOnAxis(El,e)}rotateZ(e){return this.rotateOnAxis(_l,e)}translateOnAxis(e,t){return Al.copy(e).applyQuaternion(this.quaternion),this.position.add(Al.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bl,e)}translateY(e){return this.translateOnAxis(El,e)}translateZ(e){return this.translateOnAxis(_l,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?La.copy(e):La.set(e,t,i);const a=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(na,La,this.up):Ti.lookAt(La,na,this.up),this.quaternion.setFromRotationMatrix(Ti),a&&(Ti.extractRotation(a.matrixWorld),Sn.setFromRotationMatrix(Ti),this.quaternion.premultiply(Sn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ie("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wl),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hf),Js.child=e,this.dispatchEvent(Js),Js.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wl),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,e,cf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,df,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,a=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*a,s[13]+=i-s[1]*t-s[5]*i-s[9]*a,s[14]+=a-s[2]*t-s[6]*i-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const g=l[c];s(e.shapes,g)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(s(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),f=r(e.images),g=r(e.shapes),d=r(e.skeletons),p=r(e.animations),A=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),g.length>0&&(i.shapes=g),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),A.length>0&&(i.nodes=A)}return i.object=a,i;function r(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qs}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qs=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zs}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zs=e}}fi.DEFAULT_UP=new Q(0,1,0);class fa extends fi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ff={type:"move"};class js{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const _ of e.hand.values()){const u=t.getJointPose(_,i),h=this._getHandJoint(c,_);u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=u.radius),h.visible=u!==null}const f=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],d=f.position.distanceTo(g.position),p=.02,A=.005;c.inputState.pinching&&d>p+A?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-A&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ff)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new fa;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Yc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},cn={h:0,s:0,l:0};function $s(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class We{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Xe.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=Xe.workingColorSpace){if(e=To(e,1),t=Ge(t,0,1),i=Ge(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,r=2*i-s;this.r=$s(r,s,e+1/3),this.g=$s(r,s,e),this.b=$s(r,s,e-1/3)}return Xe.colorSpaceToWorking(this,a),this}setStyle(e,t=Xt){function i(s){s!==void 0&&parseFloat(s)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const i=Yc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Xe.workingToColorSpace(It.copy(this),e),Math.round(Ge(It.r*255,0,255))*65536+Math.round(Ge(It.g*255,0,255))*256+Math.round(Ge(It.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(It.copy(this),t);const i=It.r,a=It.g,s=It.b,r=Math.max(i,a,s),o=Math.min(i,a,s);let l,c;const f=(o+r)/2;if(o===r)l=0,c=0;else{const g=r-o;switch(c=f<=.5?g/(r+o):g/(2-r-o),r){case i:l=(a-s)/g+(a<s?6:0);break;case a:l=(s-i)/g+2;break;case s:l=(i-a)/g+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=Xt){Xe.workingToColorSpace(It.copy(this),e);const t=It.r,i=It.g,a=It.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(cn),ai.s===0&&(ai.h=cn.h),cn.s===0&&(cn.h=ai.h);const i=Aa(ai.h,cn.h,t),a=Aa(ai.s,cn.s,t),s=Aa(ai.l,cn.l,t);return this.setHSL(i,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*a,this.g=s[1]*t+s[4]*i+s[7]*a,this.b=s[2]*t+s[5]*i+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const It=new We;We.NAMES=Yc;class Do{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=i}clone(){return new Do(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Xc extends fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const si=new Q,Ci=new Q,er=new Q,Bi=new Q,Cn=new Q,Bn=new Q,vl=new Q,tr=new Q,ir=new Q,nr=new Q,ar=new dt,sr=new dt,rr=new dt;class qi{constructor(e=new Q,t=new Q,i=new Q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),si.subVectors(e,t),a.cross(si);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,i,a,s){si.subVectors(a,t),Ci.subVectors(i,t),er.subVectors(e,t);const r=si.dot(si),o=si.dot(Ci),l=si.dot(er),c=Ci.dot(Ci),f=Ci.dot(er),g=r*c-o*o;if(g===0)return s.set(0,0,0),null;const d=1/g,p=(c*l-o*f)*d,A=(r*f-o*l)*d;return s.set(1-p-A,A,p)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,i,a,s,r,o,l){return this.getBarycoord(e,t,i,a,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Bi.x),l.addScaledVector(r,Bi.y),l.addScaledVector(o,Bi.z),l)}static getInterpolatedAttribute(e,t,i,a,s,r){return ar.setScalar(0),sr.setScalar(0),rr.setScalar(0),ar.fromBufferAttribute(e,t),sr.fromBufferAttribute(e,i),rr.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(ar,s.x),r.addScaledVector(sr,s.y),r.addScaledVector(rr,s.z),r}static isFrontFacing(e,t,i,a){return si.subVectors(i,t),Ci.subVectors(e,t),si.cross(Ci).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),si.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return qi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,s){return qi.getInterpolation(e,this.a,this.b,this.c,t,i,a,s)}containsPoint(e){return qi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,a=this.b,s=this.c;let r,o;Cn.subVectors(a,i),Bn.subVectors(s,i),tr.subVectors(e,i);const l=Cn.dot(tr),c=Bn.dot(tr);if(l<=0&&c<=0)return t.copy(i);ir.subVectors(e,a);const f=Cn.dot(ir),g=Bn.dot(ir);if(f>=0&&g<=f)return t.copy(a);const d=l*g-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return r=l/(l-f),t.copy(i).addScaledVector(Cn,r);nr.subVectors(e,s);const p=Cn.dot(nr),A=Bn.dot(nr);if(A>=0&&p<=A)return t.copy(s);const _=p*c-l*A;if(_<=0&&c>=0&&A<=0)return o=c/(c-A),t.copy(i).addScaledVector(Bn,o);const u=f*A-p*g;if(u<=0&&g-f>=0&&p-A>=0)return vl.subVectors(s,a),o=(g-f)/(g-f+(p-A)),t.copy(a).addScaledVector(vl,o);const h=1/(u+_+d);return r=_*h,o=d*h,t.copy(i).addScaledVector(Cn,r).addScaledVector(Bn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class _n{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,ri):ri.fromBufferAttribute(s,r),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Na.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Na.copy(i.boundingBox)),Na.applyMatrix4(e.matrixWorld),this.union(Na)}const a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(aa),Ua.subVectors(this.max,aa),Dn.subVectors(e.a,aa),Rn.subVectors(e.b,aa),kn.subVectors(e.c,aa),!or(uf,Dn,Rn,kn,Ua)))return!1;Wi.subVectors(Rn,Dn),Yi.subVectors(kn,Rn),dn.subVectors(Dn,kn);let t=[0,-Wi.z,Wi.y,0,-Yi.z,Yi.y,0,-dn.z,dn.y,Wi.z,0,-Wi.x,Yi.z,0,-Yi.x,dn.z,0,-dn.x,-Wi.y,Wi.x,0,-Yi.y,Yi.x,0,-dn.y,dn.x,0];return or(t,Dn,Rn,kn,Ua)?(Oa.crossVectors(Wi,Yi),t=[Oa.x,Oa.y,Oa.z],or(t,Dn,Rn,kn,Ua)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Di=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],ri=new Q,Na=new _n,Dn=new Q,Rn=new Q,kn=new Q,Wi=new Q,Yi=new Q,dn=new Q,aa=new Q,Ua=new Q,Oa=new Q,hn=new Q,uf=[1,0,0,0,1,0,0,0,1];function or(n,e,t,i,a){for(let s=0,r=n.length-3;s<=r;s+=3){hn.fromArray(n,s);const o=a.x*Math.abs(hn.x)+a.y*Math.abs(hn.y)+a.z*Math.abs(hn.z),l=e.dot(hn),c=t.dot(hn),f=i.dot(hn);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const vt=new Q,Qa=new ke;let pf=0;class di extends tn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rh,this.updateRanges=[],this.gpuType=$t,this.version=0,this._normalizationScale=e!==void 0?Co(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qa.fromBufferAttribute(this,t),Qa.applyMatrix3(e),this.setXY(t,Qa.x,Qa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gc(e,this.array)}}class Kc extends di{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Jc extends di{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class wt extends di{constructor(e,t,i){super(new Float32Array(e),t,i)}}const gf=new _n,sa=new Q,lr=new Q;class Ta{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):gf.setFromPoints(e).getCenter(i);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);const t=sa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(sa,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add(lr)),this.expandByPoint(sa.copy(e.center).sub(lr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let mf=0;const qt=new ut,cr=new fi,Fn=new Q,Yt=new _n,ra=new _n,mi=new Q,za=new Q,Ha=new Q;class Kt extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kh(e)?Jc:Kc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Oe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qt.makeRotationFromQuaternion(e),this.applyMatrix4(qt),this}rotateX(e){return qt.makeRotationX(e),this.applyMatrix4(qt),this}rotateY(e){return qt.makeRotationY(e),this.applyMatrix4(qt),this}rotateZ(e){return qt.makeRotationZ(e),this.applyMatrix4(qt),this}translate(e,t,i){return qt.makeTranslation(e,t,i),this.applyMatrix4(qt),this}scale(e,t,i){return qt.makeScale(e,t,i),this.applyMatrix4(qt),this}lookAt(e){return cr.lookAt(e),cr.updateMatrix(),this.applyMatrix4(cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fn).negate(),this.translate(Fn.x,Fn.y,Fn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let a=0,s=e.length;a<s;a++){const r=e[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new wt(i,3))}else{const i=Math.min(e.length,t.count);for(let a=0;a<i;a++){const s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){const s=t[i];Yt.setFromBufferAttribute(s),this.morphTargetsRelative?(za.addVectors(this.boundingBox.min,Yt.min),Ha.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(za),this.boundingBox.expandByPoint(Ha)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ta);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){const i=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const o=t[s];ra.setFromBufferAttribute(o),this.morphTargetsRelative?(za.addVectors(Yt.min,ra.min),Ha.addVectors(Yt.max,ra.max),Yt.expandByPoint(za),Yt.expandByPoint(Ha)):(Yt.expandByPoint(ra.min),Yt.expandByPoint(ra.max))}Yt.getCenter(i);let a=0;for(let s=0,r=e.count;s<r;s++)mi.fromBufferAttribute(e,s),a=Math.max(a,i.distanceToSquared(mi));if(t)for(let s=0,r=t.length;s<r;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)mi.fromBufferAttribute(o,c),l&&(Fn.fromBufferAttribute(e,c),mi.add(Fn)),a=Math.max(a,i.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,a=t.normal,s=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new di(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(i.count);for(let k=0;k<i.count;k++)o[k]=new Q,l[k]=new Q;const f=new Q,g=new Q,d=new Q,p=new ke,A=new ke,_=new ke,u=new Q,h=new Q;function w(k,C,I){c[k]=c[C]=c[I]=1,f.fromBufferAttribute(i,k),g.fromBufferAttribute(i,C),d.fromBufferAttribute(i,I),p.fromBufferAttribute(s,k),A.fromBufferAttribute(s,C),_.fromBufferAttribute(s,I),g.sub(f),d.sub(f),A.sub(p),_.sub(p);const G=1/(A.x*_.y-_.x*A.y);isFinite(G)&&(u.copy(g).multiplyScalar(_.y).addScaledVector(d,-A.y).multiplyScalar(G),h.copy(d).multiplyScalar(A.x).addScaledVector(g,-_.x).multiplyScalar(G),o[k].add(u),o[C].add(u),o[I].add(u),l[k].add(h),l[C].add(h),l[I].add(h))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let k=0,C=S.length;k<C;++k){const I=S[k],G=I.start,P=I.count;for(let N=G,H=Math.min(e.count,G+P);N<H;N+=3)w(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const x=new Q,y=new Q,v=new Q,m=new Q;function M(k){v.fromBufferAttribute(a,k),m.copy(v);const C=o[k];x.copy(C),x.sub(v.multiplyScalar(v.dot(C))).normalize(),x.lengthSq()===0&&(Math.abs(m.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(m,x).normalize()),y.crossVectors(m,C);const G=y.dot(l[k])<0?-1:1;r.setXYZW(k,x.x,x.y,x.z,G)}for(let k=0,C=i.count;k<C;++k)c[k]&&M(k);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new di(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const a=new Q,s=new Q,r=new Q,o=new Q,l=new Q,c=new Q,f=new Q,g=new Q;if(e)for(let d=0,p=e.count;d<p;d+=3){const A=e.getX(d+0),_=e.getX(d+1),u=e.getX(d+2);a.fromBufferAttribute(t,A),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,u),f.subVectors(r,s),g.subVectors(a,s),f.cross(g),o.fromBufferAttribute(i,A),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,u),o.add(f),l.add(f),c.add(f),i.setXYZ(A,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)a.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),f.subVectors(r,s),g.subVectors(a,s),f.cross(g),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)mi.fromBufferAttribute(e,t),mi.normalize(),e.setXYZ(t,mi.x,mi.y,mi.z)}toNonIndexed(){function e(o,l){const c=o.array,f=o.itemSize,g=o.normalized,d=new c.constructor(l.length*f);let p=0,A=0;for(let _=0,u=l.length;_<u;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*f;for(let h=0;h<f;h++)d[A++]=c[p++]}return new di(d,f,g)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Kt,i=this.index.array,a=this.attributes;for(const o in a){const l=a[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let f=0,g=c.length;f<g;f++){const d=c[f],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const a={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let g=0,d=c.length;g<d;g++){const p=c[g];f.push(p.toJSON(e.data))}f.length>0&&(a[l]=f,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const a=e.attributes;for(const c in a){const f=a[c];this.setAttribute(c,f.clone(t))}const s=e.morphAttributes;for(const c in s){const f=[],g=s[c];for(let d=0,p=g.length;d<p;d++)f.push(g[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,f=r.length;c<f;c++){const g=r[c];this.addGroup(g.start,g.count,g.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const dr=new Q,Af=new Q,bf=new Oe;class ki{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const a=dr.subVectors(i,t).cross(Af.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const a=e.delta(dr),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||bf.getNormalMatrix(e),a=this.coplanarPoint(dr).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Ef=0;class Ca extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=En(),this.name="",this.type="Material",this.blending=ga,this.side=mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=vc,this.blendEquation=Nn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(t){const s=a(e.textures),r=a(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ki().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const a=t.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ri=new Q,hr=new Q,Ga=new Q,Va=new Q;class qc{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){hr.copy(e).add(t).multiplyScalar(.5),Ga.copy(t).sub(e).normalize(),Va.copy(this.origin).sub(hr);const s=e.distanceTo(t)*.5,r=-this.direction.dot(Ga),o=Va.dot(this.direction),l=-Va.dot(Ga),c=Va.lengthSq(),f=Math.abs(1-r*r);let g,d,p,A;if(f>0)if(g=r*l-o,d=r*o-l,A=s*f,g>=0)if(d>=-A)if(d<=A){const _=1/f;g*=_,d*=_,p=g*(g+r*d+2*o)+d*(r*g+d+2*l)+c}else d=s,g=Math.max(0,-(r*d+o)),p=-g*g+d*(d+2*l)+c;else d=-s,g=Math.max(0,-(r*d+o)),p=-g*g+d*(d+2*l)+c;else d<=-A?(g=Math.max(0,-(-r*s+o)),d=g>0?-s:Math.min(Math.max(-s,-l),s),p=-g*g+d*(d+2*l)+c):d<=A?(g=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(g=Math.max(0,-(r*s+o)),d=g>0?s:Math.min(Math.max(-s,-l),s),p=-g*g+d*(d+2*l)+c);else d=r>0?-s:s,g=Math.max(0,-(r*d+o)),p=-g*g+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,g),a&&a.copy(hr).addScaledVector(Ga,d),p}intersectSphere(e,t){if(e.radius<0)return null;Ri.subVectors(e.center,this.origin);const i=Ri.dot(this.direction),a=Ri.dot(Ri)-i*i,s=e.radius*e.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,s,r,o,l;const c=1/this.direction.x,f=1/this.direction.y,g=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,a=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,a=(e.min.x-d.x)*c),f>=0?(s=(e.min.y-d.y)*f,r=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,r=(e.min.y-d.y)*f),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),g>=0?(o=(e.min.z-d.z)*g,l=(e.max.z-d.z)*g):(o=(e.max.z-d.z)*g,l=(e.min.z-d.z)*g),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,i,a,s){const r=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,g=e.x-r.x,d=e.y-r.y,p=e.z-r.z,A=t.x-r.x,_=t.y-r.y,u=t.z-r.z,h=i.x-r.x,w=i.y-r.y,S=i.z-r.z,x=Math.abs(l),y=Math.abs(c),v=Math.abs(f);let m,M,k,C,I,G,P,N,H,ee,V,ie;if(x>=y&&x>=v?(k=l,G=g,H=A,ie=h,l>=0?(m=c,M=f,C=d,I=p,P=_,N=u,ee=w,V=S):(m=f,M=c,C=p,I=d,P=u,N=_,ee=S,V=w)):y>=v?(k=c,G=d,H=_,ie=w,c>=0?(m=f,M=l,C=p,I=g,P=u,N=A,ee=S,V=h):(m=l,M=f,C=g,I=p,P=A,N=u,ee=h,V=S)):(k=f,G=p,H=u,ie=S,f>=0?(m=l,M=c,C=g,I=d,P=A,N=_,ee=h,V=w):(m=c,M=l,C=d,I=g,P=_,N=A,ee=w,V=h)),k===0)return null;const X=m/k,ne=M/k,ge=1/k,_e=C-X*G,Qe=I-ne*G,$=P-X*H,ue=N-ne*H,we=ee-X*ie,Be=V-ne*ie,me=we*ue-Be*$,Ue=_e*Be-Qe*we,ot=$*Qe-ue*_e;if(a){if(me<0||Ue<0||ot<0)return null}else if((me<0||Ue<0||ot<0)&&(me>0||Ue>0||ot>0))return null;const De=me+Ue+ot;if(De===0)return null;const qe=ge*(me*G+Ue*H+ot*ie);return(De>0?qe<0:qe>0)?null:this.at(qe/De,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zc extends Ca{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ml=new ut,fn=new qc,Wa=new Ta,xl=new Q,Ya=new Q,Xa=new Q,Ka=new Q,yl=new Q,Sl=new Q,Tl=new Q,Ja=new ke,qa=new ke,Za=new ke,fr=new dt,ja=new dt,Cl=new Q,$a=new Q;class ti extends fi{constructor(e=new Kt,t=new Zc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const a=this.geometry,s=a.attributes[e],r=a.morphAttributes[e],o=a.morphTargetsRelative;i.fromBufferAttribute(s,t);const l=this.morphTargetInfluences;if(r&&l){ja.setScalar(0);for(let c=0,f=r.length;c<f;c++){const g=l[c];g!==0&&(fr.fromBufferAttribute(r[c],t),o?ja.addScaledVector(fr,g):ja.addScaledVector(fr.sub(i),g))}i.add(ja)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wa.copy(i.boundingSphere),Wa.applyMatrix4(s),fn.copy(e.ray).recast(e.near),!(Wa.containsPoint(fn.origin)===!1&&(fn.intersectSphere(Wa,xl)===null||fn.origin.distanceToSquared(xl)>(e.far-e.near)**2))&&(Ml.copy(s).invert(),fn.copy(e.ray).applyMatrix4(Ml),!(i.boundingBox!==null&&fn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fn)))}_computeIntersections(e,t,i){let a;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,g=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let A=0,_=d.length;A<_;A++){const u=d[A],h=r[u.materialIndex],w=Math.max(u.start,p.start),S=Math.min(o.count,Math.min(u.start+u.count,p.start+p.count));for(let x=w,y=S;x<y;x+=3){const v=o.getX(x),m=o.getX(x+1),M=o.getX(x+2);a=es(this,h,e,i,c,f,g,v,m,M),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=u.materialIndex,t.push(a))}}else{const A=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let u=A,h=_;u<h;u+=3){const w=o.getX(u),S=o.getX(u+1),x=o.getX(u+2);a=es(this,r,e,i,c,f,g,w,S,x),a&&(a.faceIndex=Math.floor(u/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let A=0,_=d.length;A<_;A++){const u=d[A],h=r[u.materialIndex],w=Math.max(u.start,p.start),S=Math.min(l.count,Math.min(u.start+u.count,p.start+p.count));for(let x=w,y=S;x<y;x+=3){const v=x,m=x+1,M=x+2;a=es(this,h,e,i,c,f,g,v,m,M),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=u.materialIndex,t.push(a))}}else{const A=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let u=A,h=_;u<h;u+=3){const w=u,S=u+1,x=u+2;a=es(this,r,e,i,c,f,g,w,S,x),a&&(a.faceIndex=Math.floor(u/3),t.push(a))}}}}function _f(n,e,t,i,a,s,r,o){let l;if(e.side===zt?l=i.intersectTriangle(r,s,a,!0,o):l=i.intersectTriangle(a,s,r,e.side===mn,o),l===null)return null;$a.copy(o),$a.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo($a);return c<t.near||c>t.far?null:{distance:c,point:$a.clone(),object:n}}function es(n,e,t,i,a,s,r,o,l,c){n.getVertexAttribute("position",o,Ya),n.getVertexAttribute("position",l,Xa),n.getVertexAttribute("position",c,Ka);const f=_f(n,e,t,i,Ya,Xa,Ka,Cl);if(f){const g=new Q;qi.getBarycoord(Cl,Ya,Xa,Ka,g),a&&(n.getVertexAttribute("uv",o,Ja),n.getVertexAttribute("uv",l,qa),n.getVertexAttribute("uv",c,Za),f.uv=new ke().addScaledVector(Ja,g.x).addScaledVector(qa,g.y).addScaledVector(Za,g.z)),s&&(n.getVertexAttribute("uv1",o,Ja),n.getVertexAttribute("uv1",l,qa),n.getVertexAttribute("uv1",c,Za),f.uv1=new ke().addScaledVector(Ja,g.x).addScaledVector(qa,g.y).addScaledVector(Za,g.z)),r&&(n.getVertexAttribute("normal",o,yl),n.getVertexAttribute("normal",l,Sl),n.getVertexAttribute("normal",c,Tl),f.normal=new Q().addScaledVector(yl,g.x).addScaledVector(Sl,g.y).addScaledVector(Tl,g.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new Q,materialIndex:0};qi.getNormal(Ya,Xa,Ka,d.normal),f.face=d,f.barycoord=g}return f}class jc extends Lt{constructor(e=null,t=1,i=1,a,s,r,o,l,c=bt,f=bt,g,d){super(null,r,o,l,c,f,a,s,g,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ba extends di{constructor(e,t,i,a=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Pn=new ut,Bl=new ut,ts=[],Dl=new _n,wf=new ut,oa=new ti,la=new Ta;class Rl extends ti{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ba(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,wf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Pn),Dl.copy(e.boundingBox).applyMatrix4(Pn),this.boundingBox.union(Dl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ta),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Pn),la.copy(e.boundingSphere).applyMatrix4(Pn),this.boundingSphere.union(la)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,a=this.morphTexture.source.data.data,s=i.length+1,r=e*s+1;for(let o=0;o<i.length;o++)i[o]=a[r+o]}raycast(e,t){const i=this.matrixWorld,a=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(i),e.ray.intersectsSphere(la)!==!1))for(let s=0;s<a;s++){this.getMatrixAt(s,Pn),Bl.multiplyMatrices(i,Pn),oa.matrixWorld=Bl,oa.raycast(e,ts);for(let r=0,o=ts.length;r<o;r++){const l=ts[r];l.instanceId=s,l.object=this,t.push(l)}ts.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ba(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new jc(new Float32Array(a*this.count),a,this.count,Mo,$t));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=a*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const un=new Ta,vf=new ke(.5,.5),is=new Q;class ys{constructor(e=new ki,t=new ki,i=new ki,a=new ki,s=new ki,r=new ki){this.planes=[e,t,i,a,s,r]}set(e,t,i,a,s,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ci,i=!1){const a=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],c=s[3],f=s[4],g=s[5],d=s[6],p=s[7],A=s[8],_=s[9],u=s[10],h=s[11],w=s[12],S=s[13],x=s[14],y=s[15];if(a[0].setComponents(c-r,p-f,h-A,y-w).normalize(),a[1].setComponents(c+r,p+f,h+A,y+w).normalize(),a[2].setComponents(c+o,p+g,h+_,y+S).normalize(),a[3].setComponents(c-o,p-g,h-_,y-S).normalize(),i)a[4].setComponents(l,d,u,x).normalize(),a[5].setComponents(c-l,p-d,h-u,y-x).normalize();else if(a[4].setComponents(c-l,p-d,h-u,y-x).normalize(),t===ci)a[5].setComponents(c+l,p+d,h+u,y+x).normalize();else if(t===vs)a[5].setComponents(l,d,u,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),un.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),un.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(un)}intersectsSprite(e){un.center.set(0,0,0);const t=vf.distanceTo(e.center);return un.radius=.7071067811865476+t,un.applyMatrix4(e.matrixWorld),this.intersectsSphere(un)}intersectsSphere(e){const t=this.planes,i=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const a=t[i];if(is.x=a.normal.x>0?e.max.x:e.min.x,is.y=a.normal.y>0?e.max.y:e.min.y,is.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(is)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const kl=new ut;class Ro{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let a=0;a<t.length;a++){const s=t[a];kl.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[a]===void 0&&(i[a]=new ys),i[a].setFromProjectionMatrix(kl,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new ys),t[a].copy(i[a]);return this._count=e._count,this}clone(){return new Ro().copy(this)}}class P0 extends Lt{constructor(e=[],t,i,a,s,r,o,l,c,f,g,d){super(null,r,o,l,c,f,a,s,g,d),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class $c extends Lt{constructor(e=[],t=$i,i,a,s,r,o,l,c,f){super(e,t,i,a,s,r,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xn extends Lt{constructor(e,t,i=Mi,a,s,r,o=bt,l=bt,c,f=Ui,g=1){if(f!==Ui&&f!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:g};super(d,a,s,r,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ed extends Xn{constructor(e,t=Mi,i=$i,a,s,r=bt,o=bt,l,c=Ui){const f={width:e,height:e,depth:1},g=[f,f,f,f,f,f];super(e,e,t,i,a,s,r,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class td extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ba extends Kt{constructor(e=1,t=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],f=[],g=[];let d=0,p=0;A("z","y","x",-1,-1,i,t,e,r,s,0),A("z","y","x",1,-1,i,t,-e,r,s,1),A("x","z","y",1,1,e,i,t,a,r,2),A("x","z","y",1,-1,e,i,-t,a,r,3),A("x","y","z",1,-1,e,t,i,a,s,4),A("x","y","z",-1,-1,e,t,-i,a,s,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(g,2));function A(_,u,h,w,S,x,y,v,m,M,k){const C=x/m,I=y/M,G=x/2,P=y/2,N=v/2,H=m+1,ee=M+1;let V=0,ie=0;const X=new Q;for(let ne=0;ne<ee;ne++){const ge=ne*I-P;for(let _e=0;_e<H;_e++){const Qe=_e*C-G;X[_]=Qe*w,X[u]=ge*S,X[h]=N,c.push(X.x,X.y,X.z),X[_]=0,X[u]=0,X[h]=v>0?1:-1,f.push(X.x,X.y,X.z),g.push(_e/m),g.push(1-ne/M),V+=1}}for(let ne=0;ne<M;ne++)for(let ge=0;ge<m;ge++){const _e=d+ge+H*ne,Qe=d+ge+H*(ne+1),$=d+(ge+1)+H*(ne+1),ue=d+(ge+1)+H*ne;l.push(_e,Qe,ue),l.push(Qe,$,ue),ie+=6}o.addGroup(p,ie,k),p+=ie,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ba(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ko extends Kt{constructor(e=1,t=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:a},t=Math.max(3,t);const s=[],r=[],o=[],l=[],c=new Q,f=new ke;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let g=0,d=3;g<=t;g++,d+=3){const p=i+g/t*a;c.x=e*Math.cos(p),c.y=e*Math.sin(p),r.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(r[d]/e+1)/2,f.y=(r[d+1]/e+1)/2,l.push(f.x,f.y)}for(let g=1;g<=t;g++)s.push(g,g+1,0);this.setIndex(s),this.setAttribute("position",new wt(r,3)),this.setAttribute("normal",new wt(o,3)),this.setAttribute("uv",new wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ko(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Da extends Kt{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};const s=e/2,r=t/2,o=Math.floor(i),l=Math.floor(a),c=o+1,f=l+1,g=e/o,d=t/l,p=[],A=[],_=[],u=[];for(let h=0;h<f;h++){const w=h*d-r;for(let S=0;S<c;S++){const x=S*g-s;A.push(x,-w,0),_.push(0,0,1),u.push(S/o),u.push(1-h/l)}}for(let h=0;h<l;h++)for(let w=0;w<o;w++){const S=w+c*h,x=w+c*(h+1),y=w+1+c*(h+1),v=w+1+c*h;p.push(S,x,v),p.push(x,y,v)}this.setIndex(p),this.setAttribute("position",new wt(A,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Da(e.width,e.height,e.widthSegments,e.heightSegments)}}class Fo extends Kt{constructor(e=1,t=32,i=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const f=[],g=new Q,d=new Q,p=[],A=[],_=[],u=[];for(let h=0;h<=i;h++){const w=[],S=h/i,x=r+S*o,y=e*Math.cos(x),v=Math.sqrt(e*e-y*y);let m=0;h===0&&r===0?m=.5/t:h===i&&l===Math.PI&&(m=-.5/t);for(let M=0;M<=t;M++){const k=M/t,C=a+k*s;g.x=-v*Math.cos(C),g.y=y,g.z=v*Math.sin(C),A.push(g.x,g.y,g.z),d.copy(g).normalize(),_.push(d.x,d.y,d.z),u.push(k+m,1-S),w.push(c++)}f.push(w)}for(let h=0;h<i;h++)for(let w=0;w<t;w++){const S=f[h][w+1],x=f[h][w],y=f[h+1][w],v=f[h+1][w+1];(h!==0||r>0)&&p.push(S,x,v),(h!==i-1||l<Math.PI)&&p.push(x,y,v)}this.setIndex(p),this.setAttribute("position",new wt(A,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Kn(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const a=n[t][i];if(Fl(a))a.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone();else if(Array.isArray(a))if(Fl(a[0])){const s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();e[t][i]=s}else e[t][i]=a.slice();else e[t][i]=a}}return e}function Qt(n){const e={};for(let t=0;t<n.length;t++){const i=Kn(n[t]);for(const a in i)e[a]=i[a]}return e}function Fl(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Mf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function id(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}const xf={clone:Kn,merge:Qt};var yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yi extends Ca{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yf,this.fragmentShader=Sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Kn(e.uniforms),this.uniformsGroups=Mf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=t[a.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(a.value);break;case"v2":this.uniforms[i].value=new ke().fromArray(a.value);break;case"v3":this.uniforms[i].value=new Q().fromArray(a.value);break;case"v4":this.uniforms[i].value=new dt().fromArray(a.value);break;case"m3":this.uniforms[i].value=new Oe().fromArray(a.value);break;case"m4":this.uniforms[i].value=new ut().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Tf extends yi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Cf extends Ca{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bf extends Ca{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Df extends Ca{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ki(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ua(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Rf(n){function e(a,s){return n[a]-n[s]}const t=n.length,i=new Array(t);for(let a=0;a!==t;++a)i[a]=a;return i.sort(e),i}function Pl(n,e,t){const i=n.length,a=new n.constructor(i);for(let s=0,r=0;r!==i;++s){const o=t[s]*e;for(let l=0;l!==e;++l)a[r++]=n[o+l]}return a}function kf(n,e,t,i){let a=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[a++];if(s===void 0)return;let r=s[i];if(r!==void 0)if(Array.isArray(r))do r=s[i],r!==void 0&&(e.push(s.time),t.push(...r)),s=n[a++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[i],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=n[a++];while(s!==void 0);else do r=s[i],r!==void 0&&(e.push(s.time),t.push(r)),s=n[a++];while(s!==void 0)}class Ra{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,a=t[i],s=t[i-1];i:{e:{let r;t:{n:if(!(e<a)){for(let o=i+2;;){if(a===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=a,a=t[++i],e<a)break e}r=t.length;break t}if(!(e>=s)){const o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(a=s,s=t[--i-1],e>=s)break e}r=i,i=0;break t}break i}for(;i<r;){const o=i+r>>>1;e<t[o]?r=o:i=o+1}if(a=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,a)}return this.interpolate_(i,s,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,s=e*a;for(let r=0;r!==a;++r)t[r]=i[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Ff extends Ra{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sl,endingEnd:sl}}intervalChanged_(e,t,i){const a=this.parameterPositions;let s=e-2,r=e+1,o=a[s],l=a[r];if(o===void 0)switch(this.getSettings_().endingStart){case rl:s=e,o=2*t-i;break;case ol:s=a.length-2,o=t+a[s]-a[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case rl:r=e,l=2*i-t;break;case ol:r=1,l=i+a[1]-a[0];break;default:r=e-1,l=t}const c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*f,this._offsetNext=r*f}interpolate_(e,t,i,a){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,g=this._offsetNext,d=this._weightPrev,p=this._weightNext,A=(i-t)/(a-t),_=A*A,u=_*A,h=-d*u+2*d*_-d*A,w=(1+d)*u+(-1.5-2*d)*_+(-.5+d)*A+1,S=(-1-p)*u+(1.5+p)*_+.5*A,x=p*u-p*_;for(let y=0;y!==o;++y)s[y]=h*r[f+y]+w*r[c+y]+S*r[l+y]+x*r[g+y];return s}}class Pf extends Ra{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(a-t),g=1-f;for(let d=0;d!==o;++d)s[d]=r[c+d]*g+r[l+d]*f;return s}}class If extends Ra{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}}class Lf extends Ra{interpolate_(e,t,i,a){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,g=this.outTangents;if(!f||!g){const A=(i-t)/(a-t),_=1-A;for(let u=0;u!==o;++u)s[u]=r[c+u]*_+r[l+u]*A;return s}const d=o*2,p=e-1;for(let A=0;A!==o;++A){const _=r[c+A],u=r[l+A],h=p*d+A*2,w=g[h],S=g[h+1],x=e*d+A*2,y=f[x],v=f[x+1],m=Uf(i,t,w,y,a);s[A]=nd(m,_,S,v,u)}return s}}function nd(n,e,t,i,a){const s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*a}function Nf(n,e,t,i,a){const s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(a-i)}function Uf(n,e,t,i,a){let s=(n-e)/(a-e);for(let r=0;r<8;r++){const o=nd(s,e,t,i,a)-n;if(Math.abs(o)<1e-10)break;const l=Nf(s,e,t,i,a);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}class ui{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ki(t,this.TimeBufferType),this.values=Ki(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ki(e.times,Array),values:Ki(e.values,Array)};const a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a),ua(e.settings)&&(i.settings={inTangents:Ki(e.settings.inTangents,Array),outTangents:Ki(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new If(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ff(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Lf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _s:t=this.InterpolantFactoryMethodDiscrete;break;case oo:t=this.InterpolantFactoryMethodLinear;break;case Gs:t=this.InterpolantFactoryMethodSmooth;break;case al:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Le("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _s;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return Gs;case this.InterpolantFactoryMethodBezier:return al}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e;ua(this.settings)&&(Il(this.settings.inTangents,e),Il(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e;ua(this.settings)&&(Ll(this.settings.inTangents,e),Ll(this.settings.outTangents,e))}return this}trim(e,t){const i=this.times,a=i.length;let s=0,r=a-1;for(;s!==a&&i[s]<e;)++s;for(;r!==-1&&i[r]>t;)--r;if(++r,s!==0||r!==a){s>=r&&(r=Math.max(r,1),s=r-1);const o=this.getValueSize();this.times=i.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Ie("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,a=this.values,s=i.length;s===0&&(Ie("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){Ie("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Ie("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(a!==void 0&&Fh(a))for(let o=0,l=a.length;o!==l;++o){const c=a[o];if(isNaN(c)){Ie("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===Gs,s=e.length-1;let r=1;for(let o=1;o<s;++o){let l=!1;const c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(a)l=!0;else{const g=o*i,d=g-i,p=g+i;for(let A=0;A!==i;++A){const _=t[g+A];if(_!==t[d+A]||_!==t[p+A]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];const g=o*i,d=r*i;for(let p=0;p!==i;++p)t[d+p]=t[g+p]}++r}}if(s>0){e[r]=e[s];for(let o=s*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,ua(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}}function Il(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Ll(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=oo;class Jn extends ui{constructor(e,t,i){super(e,t,i)}}Jn.prototype.ValueTypeName="bool";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=_s;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;class ad extends ui{constructor(e,t,i,a){super(e,t,i,a)}}ad.prototype.ValueTypeName="color";class Ls extends ui{constructor(e,t,i,a){super(e,t,i,a)}}Ls.prototype.ValueTypeName="number";class Of extends Ra{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-t)/(a-t);let c=e*o;for(let f=c+o;c!==f;c+=4)Oi.slerpFlat(s,0,r,c-o,r,c,l);return s}}class Po extends ui{constructor(e,t,i,a){super(e,t,i,a)}InterpolantFactoryMethodLinear(e){return new Of(this.times,this.values,this.getValueSize(),e)}}Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;class qn extends ui{constructor(e,t,i){super(e,t,i)}}qn.prototype.ValueTypeName="string";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=_s;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;class sd extends ui{constructor(e,t,i,a){super(e,t,i,a)}}sd.prototype.ValueTypeName="vector";class Qf{constructor(e="",t=-1,i=[],a=vh){this.name=e,this.tracks=i,this.duration=t,this.blendMode=a,this.uuid=En(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,a=1/(e.fps||1);for(let r=0,o=i.length;r!==o;++r)t.push(Hf(i[r]).scale(a));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],i=e.tracks,a={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=i.length;s!==r;++s)t.push(ui.toJSON(i[s]));return a}static CreateFromMorphTargetSequence(e,t,i,a){const s=t.length,r=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const f=Rf(l);l=Pl(l,1,f),c=Pl(c,1,f),!a&&l[0]===0&&(l.push(s),c.push(c[0])),r.push(new Ls(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,r)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const a=e;i=a.geometry&&a.geometry.animations||a.animations}for(let a=0;a<i.length;a++)if(i[a].name===t)return i[a];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const a={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],f=c.name.match(s);if(f&&f.length>1){const g=f[1];let d=a[g];d||(a[g]=d=[]),d.push(c)}}const r=[];for(const o in a)r.push(this.CreateFromMorphTargetSequence(o,a[o],t,i));return r}resetDuration(){const e=this.tracks;let t=0;for(let i=0,a=e.length;i!==a;++i){const s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function zf(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ls;case"vector":case"vector2":case"vector3":case"vector4":return sd;case"color":return ad;case"quaternion":return Po;case"bool":case"boolean":return Jn;case"string":return qn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Hf(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=zf(n.type);if(n.times===void 0){const i=[],a=[];kf(n.keys,i,a,"value"),n.times=i,n.values=a}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),ua(n.settings)&&(t.settings={inTangents:Ki(n.settings.inTangents,Float32Array),outTangents:Ki(n.settings.outTangents,Float32Array)}),t}const ns=new Q,as=new Oi,Ai=new Q;class rd extends fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ns,as,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ns,as,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const a=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ns,as,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ns,as,Ai.set(1,1,1)).invert(),a}clone(){return new this.constructor().copy(this)}}const Xi=new Q,Nl=new ke,Ul=new ke;class Zt extends rd{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=va*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return va*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,Nl,Ul),t.subVectors(Ul,Nl)}setViewOffset(e,t,i,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ma*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,t-=r.offsetY*i/c,a*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Gf extends rd{constructor(e=-1,t=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=i-e,r=i+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const In=-90,Ln=1;class Io extends fi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Zt(In,Ln,e,t);a.layers=this.layers,this.add(a);const s=new Zt(In,Ln,e,t);s.layers=this.layers,this.add(s);const r=new Zt(In,Ln,e,t);r.layers=this.layers,this.add(r);const o=new Zt(In,Ln,e,t);o.layers=this.layers,this.add(o);const l=new Zt(In,Ln,e,t);l.layers=this.layers,this.add(l);const c=new Zt(In,Ln,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,a,s,r,o,l]=t;for(const c of t)this.remove(c);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vs)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,f]=this.children,g=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let u=!1;e.isWebGLRenderer===!0?u=e.state.buffers.depth.getReversed():u=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,a),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,a),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,a),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,a),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,a),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(g,d,p),e.xr.enabled=A,i.texture.needsPMREMUpdate=!0}}class Vf extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Lo="\\[\\]\\.:\\/",Wf=new RegExp("["+Lo+"]","g"),No="[^"+Lo+"]",Yf="[^"+Lo.replace("\\.","")+"]",Xf=/((?:WC+[\/:])*)/.source.replace("WC",No),Kf=/(WCOD+)?/.source.replace("WCOD",Yf),Jf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",No),qf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",No),Zf=new RegExp("^"+Xf+Kf+Jf+qf+"$"),jf=["material","materials","bones","map"],ss=["__proto__","constructor","prototype"];class $f{constructor(e,t,i){const a=i||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=i.length;a!==s;++a)i[a].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class it{constructor(e,t,i){this.path=t,this.parsedPath=i||it.parseTrackName(t),this.node=it.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new it.Composite(e,t,i):new it(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wf,"")}static parseTrackName(e){const t=Zf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){const s=i.nodeName.substring(a+1);jf.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(s){for(let r=0;r<s.length;r++){const o=s[r];if(o.name===t||o.uuid===t)return o;const l=i(o.children);if(l)return l}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)e[t++]=i[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,a=t.propertyName;let s=t.propertyIndex;if(e||(e=it.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(ss.includes(i)||ss.includes(t.objectIndex)||ss.includes(a)||ss.includes(s)){Ie("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[a];if(r===void 0){const c=t.nodeName;Ie("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(r[s]===void 0){Ie("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}it.Composite=$f;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Ol{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ge(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ge(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class eu extends tn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Ql(n,e,t,i){const a=tu(i);switch(t){case Lc:return n*e;case Mo:return n*e/a.components*a.byteLength;case xo:return n*e/a.components*a.byteLength;case bn:return n*e*2/a.components*a.byteLength;case yo:return n*e*2/a.components*a.byteLength;case Nc:return n*e*3/a.components*a.byteLength;case wi:return n*e*4/a.components*a.byteLength;case So:return n*e*4/a.components*a.byteLength;case fs:case us:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ps:case gs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kr:case Pr:return Math.max(n,16)*Math.max(e,8)/4;case Rr:case Fr:return Math.max(n,8)*Math.max(e,8)/2;case Ir:case Lr:case Ur:case Or:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nr:case bs:case Qr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hr:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gr:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vr:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wr:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Yr:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Xr:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Kr:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jr:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case qr:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Zr:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case jr:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case $r:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case eo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case to:case io:case no:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ao:case so:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Es:case ro:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tu(n){switch(n){case jt:case kc:return{byteLength:1,components:1};case _a:case Fc:case xi:return{byteLength:2,components:1};case wo:case vo:return{byteLength:2,components:4};case Mi:case _o:case $t:return{byteLength:4,components:1};case Pc:case Ic:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Eo}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Eo);function od(){let n=null,e=!1,t=null,i=null;function a(s,r){i=n.requestAnimationFrame(a),t(s,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function iu(n){const e=new WeakMap;function t(l,c){const f=l.array,g=l.usage,d=f.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,f,g),l.onUploadCallback();let A;if(f instanceof Float32Array)A=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)A=n.HALF_FLOAT;else if(f instanceof Uint16Array)A=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)A=n.SHORT;else if(f instanceof Uint32Array)A=n.UNSIGNED_INT;else if(f instanceof Int32Array)A=n.INT;else if(f instanceof Int8Array)A=n.BYTE;else if(f instanceof Uint8Array)A=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)A=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:A,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,f){const g=c.array,d=c.updateRanges;if(n.bindBuffer(f,l),d.length===0)n.bufferSubData(f,0,g);else{d.sort(a);let p=0;for(let A=1;A<d.length;A++){const _=d[p],u=d[A];u.start<=_.start+_.count+1?_.count=Math.max(_.count,u.start+u.count-_.start):(++p,d[p]=u)}d.length=p+1;for(let A=0,_=d.length;A<_;A++){const u=d[A];n.bufferSubData(f,u.start*g.BYTES_PER_ELEMENT,g,u.start,u.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const g=e.get(l);(!g||g.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:s,remove:r,update:o}}var nu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,au=`#ifdef USE_ALPHAHASH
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
#endif`,su=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ru=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ou=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cu=`#ifdef USE_AOMAP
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
#endif`,du=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hu=`#ifdef USE_BATCHING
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
#endif`,fu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mu=`#ifdef USE_IRIDESCENCE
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
#endif`,Au=`#ifdef USE_BUMPMAP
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
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Eu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Su=`#define PI 3.141592653589793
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
} // validated`,Tu=`vec3 transformedNormal = objectNormal;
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
#endif`,Cu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Du=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ru=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ku="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pu=`#ifdef USE_ENVMAP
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
#endif`,Iu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lu=`#ifdef USE_ENVMAP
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
#endif`,Nu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uu=`#ifdef USE_ENVMAP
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
#endif`,Ou=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gu=`#ifdef USE_GRADIENTMAP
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
}`,Vu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ku=`#ifdef USE_ANISOTROPY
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
#endif`,Ju=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$u=`PhysicalMaterial material;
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
#endif`,ep=`uniform sampler2D dfgLUT;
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
}`,tp=`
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,np=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ap=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fp=`#if defined( USE_POINTS_UV )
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
#endif`,up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yp=`#ifdef USE_NORMALMAP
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
#endif`,Sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Np=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zp=`float getShadowMask() {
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
}`,Hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,Yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ng=`uniform sampler2D t2D;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform float backgroundBlurriness;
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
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
}`,cg=`#if DEPTH_PACKING == 3200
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
}`,dg=`#define DISTANCE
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
}`,hg=`#define DISTANCE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`uniform float scale;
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
}`,gg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,Ag=`uniform vec3 diffuse;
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
}`,bg=`#define LAMBERT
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
}`,Eg=`#define LAMBERT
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
}`,_g=`#define MATCAP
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
}`,wg=`#define MATCAP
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
}`,vg=`#define NORMAL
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
}`,Mg=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,yg=`#define PHONG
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
}`,Sg=`#define STANDARD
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
}`,Tg=`#define STANDARD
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
}`,Cg=`#define TOON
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
}`,Bg=`#define TOON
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
}`,Dg=`uniform float size;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Fg=`uniform vec3 color;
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
}`,Pg=`uniform float rotation;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:nu,alphahash_pars_fragment:au,alphamap_fragment:su,alphamap_pars_fragment:ru,alphatest_fragment:ou,alphatest_pars_fragment:lu,aomap_fragment:cu,aomap_pars_fragment:du,batching_pars_vertex:hu,batching_vertex:fu,begin_vertex:uu,beginnormal_vertex:pu,bsdfs:gu,iridescence_fragment:mu,bumpmap_pars_fragment:Au,clipping_planes_fragment:bu,clipping_planes_pars_fragment:Eu,clipping_planes_pars_vertex:_u,clipping_planes_vertex:wu,color_fragment:vu,color_pars_fragment:Mu,color_pars_vertex:xu,color_vertex:yu,common:Su,defaultnormal_vertex:Tu,displacementmap_pars_vertex:Cu,displacementmap_vertex:Bu,emissivemap_fragment:Du,emissivemap_pars_fragment:Ru,colorspace_fragment:ku,colorspace_pars_fragment:Fu,envmap_fragment:Pu,envmap_common_pars_fragment:Iu,envmap_pars_fragment:Lu,envmap_pars_vertex:Nu,envmap_physical_pars_fragment:Ku,envmap_vertex:Uu,fog_vertex:Ou,fog_pars_vertex:Qu,fog_fragment:zu,fog_pars_fragment:Hu,gradientmap_pars_fragment:Gu,lightmap_pars_fragment:Vu,lights_lambert_fragment:Wu,lights_lambert_pars_fragment:Yu,lights_pars_begin:Xu,lights_toon_fragment:Ju,lights_toon_pars_fragment:qu,lights_phong_fragment:Zu,lights_phong_pars_fragment:ju,lights_physical_fragment:$u,lights_physical_pars_fragment:ep,lights_fragment_begin:tp,lights_fragment_maps:ip,lights_fragment_end:np,lightprobes_pars_fragment:ap,logdepthbuf_fragment:sp,logdepthbuf_pars_fragment:rp,logdepthbuf_pars_vertex:op,logdepthbuf_vertex:lp,map_fragment:cp,map_pars_fragment:dp,map_particle_fragment:hp,map_particle_pars_fragment:fp,metalnessmap_fragment:up,metalnessmap_pars_fragment:pp,morphinstance_vertex:gp,morphcolor_vertex:mp,morphnormal_vertex:Ap,morphtarget_pars_vertex:bp,morphtarget_vertex:Ep,normal_fragment_begin:_p,normal_fragment_maps:wp,normal_pars_fragment:vp,normal_pars_vertex:Mp,normal_vertex:xp,normalmap_pars_fragment:yp,clearcoat_normal_fragment_begin:Sp,clearcoat_normal_fragment_maps:Tp,clearcoat_pars_fragment:Cp,iridescence_pars_fragment:Bp,opaque_fragment:Dp,packing:Rp,premultiplied_alpha_fragment:kp,project_vertex:Fp,dithering_fragment:Pp,dithering_pars_fragment:Ip,roughnessmap_fragment:Lp,roughnessmap_pars_fragment:Np,shadowmap_pars_fragment:Up,shadowmap_pars_vertex:Op,shadowmap_vertex:Qp,shadowmask_pars_fragment:zp,skinbase_vertex:Hp,skinning_pars_vertex:Gp,skinning_vertex:Vp,skinnormal_vertex:Wp,specularmap_fragment:Yp,specularmap_pars_fragment:Xp,tonemapping_fragment:Kp,tonemapping_pars_fragment:Jp,transmission_fragment:qp,transmission_pars_fragment:Zp,uv_pars_fragment:jp,uv_pars_vertex:$p,uv_vertex:eg,worldpos_vertex:tg,background_vert:ig,background_frag:ng,backgroundCube_vert:ag,backgroundCube_frag:sg,cube_vert:rg,cube_frag:og,depth_vert:lg,depth_frag:cg,distance_vert:dg,distance_frag:hg,equirect_vert:fg,equirect_frag:ug,linedashed_vert:pg,linedashed_frag:gg,meshbasic_vert:mg,meshbasic_frag:Ag,meshlambert_vert:bg,meshlambert_frag:Eg,meshmatcap_vert:_g,meshmatcap_frag:wg,meshnormal_vert:vg,meshnormal_frag:Mg,meshphong_vert:xg,meshphong_frag:yg,meshphysical_vert:Sg,meshphysical_frag:Tg,meshtoon_vert:Cg,meshtoon_frag:Bg,points_vert:Dg,points_frag:Rg,shadow_vert:kg,shadow_frag:Fg,sprite_vert:Pg,sprite_frag:Ig};class Uo extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new $c(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Ba(5,5,5),s=new yi({name:"CubemapFromEquirect",uniforms:Kn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zt,blending:Hn});s.uniforms.tEquirect.value=t;const r=new ti(a,s),o=t.minFilter;return t.minFilter===Wn&&(t.minFilter=Vt),new Io(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,a);e.setRenderTarget(s)}}class ld{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Io(1,10,null),this._boxMesh=new ti(new Ba(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===$i||e.mapping===An?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hl(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zl(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const a=this._boxMesh,s=this._cubeCamera;a.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hl(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zl(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ss(n,e,t){return new Uo(n,{minFilter:Wn,generateMipmaps:e,type:xi,colorSpace:wa,depthBuffer:t})}function Zn(n,e,t){return new yi({name:n,uniforms:e,vertexShader:ze.cube_vert,fragmentShader:t,side:zt,blending:Hn,depthTest:!1,depthWrite:!1})}function zl(n){return Zn(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hl(n){return Zn(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Lg=256,Gl=256,Ng=512;class Ug{constructor(e){this._cubeMapGenerator=new ld(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const a=t*9-1,s=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,r=Math.min(Math.max(xs(6/s),16),Lg),o=Math.min(2*r,Gl),l=2/o,c=2/r,f=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=Ss(r,!1,!1),i.texture.minFilter=Vt);const g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Og());const d=this._blurMaterial.uniforms;return d.envMap.value=g.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(g.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,a=e.mapping===$i||e.mapping===An?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(xs(a),Gl),Ng);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ss(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Og(){return Zn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ae={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},_i={basic:{uniforms:Qt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Qt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Qt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Qt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Qt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new We(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Qt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Qt([Ae.points,Ae.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Qt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Qt([Ae.common,Ae.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Qt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Qt([Ae.sprite,Ae.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:Qt([Ae.common,Ae.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:Qt([Ae.lights,Ae.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};_i.physical={uniforms:Qt([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const rs={r:0,b:0,g:0},Qg=new ut,cd=new Oe;cd.set(-1,0,0,0,1,0,0,0,1);function zg(n,e,t,i,a,s){const r=new We(0);let o=a===!0?0:1,l,c,f=null,g=0,d=null,p=new WeakMap,A=null;function _(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){const m=v.mapping;(m===$i||m===An||m===ds||m===hs)&&y.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=u(y):v=e.get(v)}return v}function u(y){const v=y.background;let m=p.get(y);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(y,m));const M=y.backgroundBlurriness;if(m.texture!==v||m.version!==v.pmremVersion||m.blurriness!==M){const k=v.image;if(!(k&&(v.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;A===null&&(A=new Ug(n)),m.renderTarget=A.fromTexture(v,M,m.renderTarget),m.texture!==v&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),v.addEventListener("dispose",m.onTextureDispose),m.texture=v),m.version=v.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function h(y){let v=!1;const m=_(y);m===null?S(r,o):m&&m.isColor&&(S(m,1),v=!0);const M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(y,v){const m=_(v);m&&m.isCubeTexture?(c===void 0&&(c=new ti(new Ba(1,1,1),new yi({name:"BackgroundCubeMaterial",uniforms:Kn(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,k,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(v.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cd),c.material.toneMapped=Xe.getTransfer(m.colorSpace)!==$e,(f!==m||g!==m.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=m,g=m.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ti(new Da(2,2),new yi({name:"BackgroundMaterial",uniforms:Kn(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(m.colorSpace)!==$e,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(f!==m||g!==m.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=m,g=m.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function S(y,v){y.getRGB(rs,id(n)),t.buffers.color.setClear(rs.r,rs.g,rs.b,v,s)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,A!==null&&(A.dispose(),A=null)}return{getClearColor:function(){return r},setClearColor:function(y,v=1){r.set(y),o=v,S(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,S(r,o)},render:h,addToRenderList:w,dispose:x}}function Hg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=d(null);let s=a,r=!1;function o(I,G,P,N,H){let ee=!1;const V=g(I,N,P,G);s!==V&&(s=V,c(s.object)),ee=p(I,N,P,H),ee&&A(I,N,P,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(ee||r)&&(r=!1,x(I,G,P,N),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function f(I){return n.deleteVertexArray(I)}function g(I,G,P,N){const H=N.wireframe===!0;let ee=i[G.id];ee===void 0&&(ee={},i[G.id]=ee);const V=I.isInstancedMesh===!0?I.id:0;let ie=ee[V];ie===void 0&&(ie={},ee[V]=ie);let X=ie[P.id];X===void 0&&(X={},ie[P.id]=X);let ne=X[H];return ne===void 0&&(ne=d(l()),X[H]=ne),ne}function d(I){const G=[],P=[],N=[];for(let H=0;H<t;H++)G[H]=0,P[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:P,attributeDivisors:N,object:I,attributes:{},index:null}}function p(I,G,P,N){const H=s.attributes,ee=G.attributes;let V=0;const ie=P.getAttributes();for(const X in ie)if(ie[X].location>=0){const ge=H[X];let _e=ee[X];if(_e===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(_e=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(_e=I.instanceColor)),ge===void 0||ge.attribute!==_e||_e&&ge.data!==_e.data)return!0;V++}return s.attributesNum!==V||s.index!==N}function A(I,G,P,N){const H={},ee=G.attributes;let V=0;const ie=P.getAttributes();for(const X in ie)if(ie[X].location>=0){let ge=ee[X];ge===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(ge=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(ge=I.instanceColor));const _e={};_e.attribute=ge,ge&&ge.data&&(_e.data=ge.data),H[X]=_e,V++}s.attributes=H,s.attributesNum=V,s.index=N}function _(){const I=s.newAttributes;for(let G=0,P=I.length;G<P;G++)I[G]=0}function u(I){h(I,0)}function h(I,G){const P=s.newAttributes,N=s.enabledAttributes,H=s.attributeDivisors;P[I]=1,N[I]===0&&(n.enableVertexAttribArray(I),N[I]=1),H[I]!==G&&(n.vertexAttribDivisor(I,G),H[I]=G)}function w(){const I=s.newAttributes,G=s.enabledAttributes;for(let P=0,N=G.length;P<N;P++)G[P]!==I[P]&&(n.disableVertexAttribArray(P),G[P]=0)}function S(I,G,P,N,H,ee,V){V===!0?n.vertexAttribIPointer(I,G,P,H,ee):n.vertexAttribPointer(I,G,P,N,H,ee)}function x(I,G,P,N){_();const H=N.attributes,ee=P.getAttributes(),V=G.defaultAttributeValues;for(const ie in ee){const X=ee[ie];if(X.location>=0){let ne=H[ie];if(ne===void 0&&(ie==="instanceMatrix"&&I.instanceMatrix&&(ne=I.instanceMatrix),ie==="instanceColor"&&I.instanceColor&&(ne=I.instanceColor)),ne!==void 0){const ge=ne.normalized,_e=ne.itemSize,Qe=e.get(ne);if(Qe===void 0)continue;const $=Qe.buffer,ue=Qe.type,we=Qe.bytesPerElement,Be=ue===n.INT||ue===n.UNSIGNED_INT||ne.gpuType===_o;if(ne.isInterleavedBufferAttribute){const me=ne.data,Ue=me.isInterleavedBuffer===!0?me.stride:me.itemSize,ot=ne.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let De=0;De<X.locationSize;De++)h(X.location+De,me.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let De=0;De<X.locationSize;De++)u(X.location+De);n.bindBuffer(n.ARRAY_BUFFER,$);for(let De=0;De<X.locationSize;De++)S(X.location+De,_e/X.locationSize,ue,ge,Ue*we,(ot+_e/X.locationSize*De)*we,Be)}else{if(ne.isInstancedBufferAttribute){for(let me=0;me<X.locationSize;me++)h(X.location+me,ne.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let me=0;me<X.locationSize;me++)u(X.location+me);n.bindBuffer(n.ARRAY_BUFFER,$);for(let me=0;me<X.locationSize;me++)S(X.location+me,_e/X.locationSize,ue,ge,_e*we,_e/X.locationSize*me*we,Be)}}else if(V!==void 0){const ge=V[ie];if(ge!==void 0)switch(ge.length){case 2:n.vertexAttrib2fv(X.location,ge);break;case 3:n.vertexAttrib3fv(X.location,ge);break;case 4:n.vertexAttrib4fv(X.location,ge);break;default:n.vertexAttrib1fv(X.location,ge)}}}}w()}function y(){k();for(const I in i){const G=i[I];for(const P in G){const N=G[P];for(const H in N){const ee=N[H];for(const V in ee)f(ee[V].object),delete ee[V];delete N[H]}}delete i[I]}}function v(I){if(i[I.id]===void 0)return;const G=i[I.id];for(const P in G){const N=G[P];for(const H in N){const ee=N[H];for(const V in ee)f(ee[V].object),delete ee[V];delete N[H]}}delete i[I.id]}function m(I){for(const G in i){const P=i[G];for(const N in P){const H=P[N];if(H[I.id]===void 0)continue;const ee=H[I.id];for(const V in ee)f(ee[V].object),delete ee[V];delete H[I.id]}}}function M(I){for(const G in i){const P=i[G],N=I.isInstancedMesh===!0?I.id:0,H=P[N];if(H!==void 0){for(const ee in H){const V=H[ee];for(const ie in V)f(V[ie].object),delete V[ie];delete H[ee]}delete P[N],Object.keys(P).length===0&&delete i[G]}}}function k(){C(),r=!0,s!==a&&(s=a,c(s.object))}function C(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:k,resetDefaultState:C,dispose:y,releaseStatesOfGeometry:v,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:u,disableUnusedAttributes:w}}function Gg(n,e,t){let i;function a(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let d=0;for(let p=0;p<f;p++)d+=c[p];t.update(d,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function Vg(n,e,t,i){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const m=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(m){return!(m!==wi&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){const M=m===xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==jt&&m!==$t&&!M&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(Le("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:g,maxTextures:p,maxVertexTextures:A,maxTextureSize:_,maxCubemapSize:u,maxAttributes:h,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:x,maxSamples:y,samples:v}}function Wg(n){const e=this;let t=null,i=0,a=!1,s=!1;const r=new ki,o=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,d){const p=g.length!==0||d||i!==0||a;return a=d,i=g.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(g,d){t=f(g,d,0)},this.setState=function(g,d,p){const A=g.clippingPlanes,_=g.clipIntersection,u=g.clipShadows,h=n.get(g);if(!a||A===null||A.length===0||s&&!u)s?f(null):c();else{const w=s?0:i,S=w*4;let x=h.clippingState||null;l.value=x,x=f(A,d,S,p);for(let y=0;y!==S;++y)x[y]=t[y];h.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(g,d,p,A){const _=g!==null?g.length:0;let u=null;if(_!==0){if(u=l.value,A!==!0||u===null){const h=p+_*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(u===null||u.length<h)&&(u=new Float32Array(h));for(let S=0,x=p;S!==_;++S,x+=4)r.copy(g[S]).applyMatrix4(w,o),r.normal.toArray(u,x),u[x+3]=r.constant}l.value=u,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,u}}const Vl=256,Yg=3,Xg=20,dd=256,hd=16,Kg=3,Jg=new Q,qg=new We;class Ts{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ld(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,a=100,s={}){const{size:r=256,position:o=Jg}=s,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const g=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,A=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(qg));const u=new Io(i,a,f);return u.position.copy(o),u.update(l,e),l.autoClear=g,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=A,e.background=_,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vl,xs(e))}_fromTexture(e,t){e.mapping===$i||e.mapping===An?this._setSize(e.image.length===0?Vl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Ss(e,!1,!1),i=Math.log2(e)-Yg;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ss(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Zg(),this._integrationMaterial=jg());const t=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/hd);for(let r=0;r<=i;r++){const o=Ts.lodToRoughness(r,i);if(r>i-Kg)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(dd*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$g());const i=this._blurMaterial,a=i.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),a.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}}function Zg(){return Zn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dd}u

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
	`)}function jg(){return Zn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hd}},`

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
	`)}function $g(){return Zn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xg}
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
	`)}function em(n){let e=new WeakMap,t=new WeakMap,i=null;function a(d,p=!1){return d==null?null:p?r(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===ds||p===hs)if(e.has(d)){const A=e.get(d).texture;return o(A,d.mapping)}else{const A=d.image;if(A&&A.height>0){const _=new Uo(A.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,A=p===ds||p===hs,_=p===$i||p===An;if(A||_){let u=t.get(d);const h=u!==void 0?u.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==h)return i===null&&(i=new Ts(n)),u=A?i.fromEquirectangular(d,u):i.fromCubemap(d,u),u.texture.pmremVersion=d.pmremVersion,t.set(d,u),u.texture;if(u!==void 0)return u.texture;{const w=d.image;return A&&w&&w.height>0||_&&w&&l(w)?(i===null&&(i=new Ts(n)),u=A?i.fromEquirectangular(d):i.fromCubemap(d),u.texture.pmremVersion=d.pmremVersion,t.set(d,u),d.addEventListener("dispose",f),u.texture):null}}}return d}function o(d,p){return p===ds?d.mapping=$i:p===hs&&(d.mapping=An),d}function l(d){let p=0;const A=6;for(let _=0;_<A;_++)d[_]!==void 0&&p++;return p===A}function c(d){const p=d.target;p.removeEventListener("dispose",c);const A=e.get(p);A!==void 0&&(e.delete(p),A.dispose())}function f(d){const p=d.target;p.removeEventListener("dispose",f);const A=t.get(p);A!==void 0&&(t.delete(p),A.dispose())}function g(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:g}}function tm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&Ii("WebGLRenderer: "+i+" extension not supported."),a}}}function im(n,e,t,i){const a={},s=new WeakMap,r=new FinalizationRegistry(A=>delete a[A]);function o(A){l(A.target)}function l(A){A.index!==null&&e.remove(A.index);for(const u in A.attributes)e.remove(A.attributes[u]);A.removeEventListener("dispose",o),delete a[A.id],r.unregister(A);const _=s.get(A);_&&(e.remove(_),s.delete(A)),i.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,t.memory.geometries--}function c(A,_){return a[_.id]!==void 0||(_.addEventListener("dispose",o),a[_.id]=new WeakRef(_),r.register(_,_.id,_),t.memory.geometries++),_}function f(A){const _=A.attributes;for(const u in _)e.update(_[u],n.ARRAY_BUFFER)}function g(A){const _=A.index,u=A.attributes.position;let h=0;if(u===void 0)return;const w=_!==null?_.count:u.count-1,S=u.count>=65535?Jc:Kc,x=new S(Math.ceil(w/3)*6,1),y=x.array;if(_!==null){const m=_.array;h=_.version;for(let M=0,k=0;M<w;M+=3){const C=m[M+0],I=m[M+1],G=m[M+2];y[k++]=C,y[k++]=I,y[k++]=I,y[k++]=G,y[k++]=G,y[k++]=C}}else{h=u.version;for(let m=0,M=0;m<w;m+=3){const k=m+0,C=m+1,I=m+2;y[M++]=k,y[M++]=C,y[M++]=C,y[M++]=I,y[M++]=I,y[M++]=k}}x.version=h;const v=s.get(A);v&&e.remove(v),s.set(A,x)}function d(A){const _=s.get(A);if(_){const u=A.index;u!==null&&_.version<u.version&&g(A)}else g(A);return s.get(A)}function p(){for(const A in a){const _=a[A].deref();_!==void 0&&l(_)}}return{get:c,update:f,getWireframeAttribute:d,dispose:p}}function nm(n,e,t){let i;function a(g){i=g}let s,r;function o(g){s=g.type,r=g.bytesPerElement}function l(g,d){n.drawElements(i,d,s,g*r),t.update(d,i,1)}function c(g,d,p){p!==0&&(n.drawElementsInstanced(i,d,s,g*r,p),t.update(d,i,p))}function f(g,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,g,0,p);let _=0;for(let u=0;u<p;u++)_+=d[u];t.update(_,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function am(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Ie("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function sm(n,e,t){const i=new WeakMap,a=new dt;function s(r,o,l){const c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=f!==void 0?f.length:0;let d=i.get(o);if(d===void 0||d.count!==g){let k=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",k)};d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,A=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let S=0;p===!0&&(S=1),A===!0&&(S=2),_===!0&&(S=3);let x=o.attributes.position.count*S,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const v=new Float32Array(x*y*4*g),m=new Vc(v,x,y,g);m.type=$t,m.needsUpdate=!0;const M=S*4;for(let C=0;C<g;C++){const I=u[C],G=h[C],P=w[C],N=x*y*4*C;for(let H=0;H<I.count;H++){const ee=H*M;p===!0&&(a.fromBufferAttribute(I,H),v[N+ee+0]=a.x,v[N+ee+1]=a.y,v[N+ee+2]=a.z,v[N+ee+3]=0),A===!0&&(a.fromBufferAttribute(G,H),v[N+ee+4]=a.x,v[N+ee+5]=a.y,v[N+ee+6]=a.z,v[N+ee+7]=0),_===!0&&(a.fromBufferAttribute(P,H),v[N+ee+8]=a.x,v[N+ee+9]=a.y,v[N+ee+10]=a.z,v[N+ee+11]=P.itemSize===4?a.w:1)}}d={count:g,texture:m,size:new ke(x,y)},i.set(o,d),o.addEventListener("dispose",k)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const A=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",A),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function rm(n,e,t,i,a){let s=new WeakMap;function r(c){const f=a.render.frame,g=c.geometry,d=e.get(c,g);if(s.get(d)!==f&&(e.update(d),s.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==f&&(p.update(),s.set(p,f))}return d}function o(){s=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:r,dispose:o}}const om={[xc]:"LINEAR_TONE_MAPPING",[yc]:"REINHARD_TONE_MAPPING",[Sc]:"CINEON_TONE_MAPPING",[Tc]:"ACES_FILMIC_TONE_MAPPING",[Bc]:"AGX_TONE_MAPPING",[Dc]:"NEUTRAL_TONE_MAPPING",[Cc]:"CUSTOM_TONE_MAPPING"};function lm(n,e,t,i,a,s){const r=new vi(e,t,{type:n,depthBuffer:a,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const f=new Kt;f.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new wt([0,2,0,0,2,0],2));const g=new Tf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ti(f,g),p=new Gf(-1,1,1,-1,0,1);let A=null,_=null,u=!1,h,w=null,S=[],x=!1,y=performance.now();this.setSize=function(v,m){r.setSize(v,m),o!==null&&o.setSize(v,m),l!==null&&l.setSize(v,m);for(let M=0;M<S.length;M++){const k=S[M];k.setSize&&k.setSize(v,m)}},this.setEffects=function(v){S=v,x=S.length>0&&S[0].isRenderPass===!0;const m=r.width,M=r.height;S.length>0&&o===null&&(o=new vi(m,M,{type:xi,depthBuffer:!1,stencilBuffer:!1}),l=new vi(m,M,{type:xi,depthBuffer:!1,stencilBuffer:!1}));const k=a===!0&&S.some(C=>C.needsDepthTexture===!0);k!==(r.depthTexture!==null)&&(k===!0&&c===null&&(c=new Xn(m,M),s===!0&&(c.format=Fi,c.type=Yn)),r.dispose(),r.depthTexture=k?c:null,r.resolveDepthBuffer=k,r.storeMultisampledDepthBuffer=k);for(let C=0;C<S.length;C++){const I=S[C];I.setSize&&I.setSize(m,M),k&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(v,m){if(u||v.toneMapping===Li&&S.length===0)return!1;if(w=m,m!==null){const M=m.width,k=m.height;(r.width!==M||r.height!==k)&&this.setSize(M,k)}return x===!1&&v.setRenderTarget(r),h=v.toneMapping,v.toneMapping=Li,!0},this.hasRenderPass=function(){return x},this.end=function(v){v.toneMapping=h,u=!0;const m=performance.now(),M=(m-y)/1e3;y=m;let k=r,C=o;for(let I=0;I<S.length;I++){const G=S[I];G.enabled!==!1&&(G.render(v,C,k,M),G.needsSwap!==!1&&(k=C,C=C===o?l:o))}if(A!==v.outputColorSpace||_!==v.toneMapping){A=v.outputColorSpace,_=v.toneMapping,g.defines={},Xe.getTransfer(A)===$e&&(g.defines.SRGB_TRANSFER="");const I=om[_];I&&(g.defines[I]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=k.texture,v.setRenderTarget(w),v.render(d,p),w=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),g.dispose()}}const fd=new Lt,ud=new Xn(1,1),pd=new ed(1),gd=new Vc,md=new sf,Ad=new $c,Wl=[],Yl=[],Xl=new Float32Array(16),Kl=new Float32Array(9),Jl=new Float32Array(4);function jn(n,e,t){const i=n[0];if(i<=0||i>0)return n;const a=e*t;let s=Wl[a];if(s===void 0&&(s=new Float32Array(a),Wl[a]=s),e!==0){i.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(s,o)}return s}function St(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Tt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ns(n,e){let t=Yl[e];t===void 0&&(t=new Int32Array(e),Yl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function cm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function dm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2fv(this.addr,e),Tt(t,e)}}function hm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;n.uniform3fv(this.addr,e),Tt(t,e)}}function fm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4fv(this.addr,e),Tt(t,e)}}function um(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,i))return;Jl.set(i),n.uniformMatrix2fv(this.addr,!1,Jl),Tt(t,i)}}function pm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,i))return;Kl.set(i),n.uniformMatrix3fv(this.addr,!1,Kl),Tt(t,i)}}function gm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,i))return;Xl.set(i),n.uniformMatrix4fv(this.addr,!1,Xl),Tt(t,i)}}function mm(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Am(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2iv(this.addr,e),Tt(t,e)}}function bm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;n.uniform3iv(this.addr,e),Tt(t,e)}}function Em(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4iv(this.addr,e),Tt(t,e)}}function _m(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function wm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2uiv(this.addr,e),Tt(t,e)}}function vm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;n.uniform3uiv(this.addr,e),Tt(t,e)}}function Mm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4uiv(this.addr,e),Tt(t,e)}}function Us(n){return n.version===0&&(n.compareFunction=Qc,n.needsUpdate=!0),n}function xm(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_2D_SHADOW?s=Us(ud):s=fd,t.setTexture2D(e||s,a)}function ym(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||md,a)}function Sm(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Us(pd):s=Ad,t.setTextureCube(e||s,a)}function Tm(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||gd,a)}function Cm(n){switch(n){case 5126:return cm;case 35664:return dm;case 35665:return hm;case 35666:return fm;case 35674:return um;case 35675:return pm;case 35676:return gm;case 5124:case 35670:return mm;case 35667:case 35671:return Am;case 35668:case 35672:return bm;case 35669:case 35673:return Em;case 5125:return _m;case 36294:return wm;case 36295:return vm;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return Sm;case 36289:case 36303:case 36311:case 36292:return Tm}}function Bm(n,e){n.uniform1fv(this.addr,e)}function Dm(n,e){const t=jn(e,this.size,2);n.uniform2fv(this.addr,t)}function Rm(n,e){const t=jn(e,this.size,3);n.uniform3fv(this.addr,t)}function km(n,e){const t=jn(e,this.size,4);n.uniform4fv(this.addr,t)}function Fm(n,e){const t=jn(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Pm(n,e){const t=jn(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Im(n,e){const t=jn(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Lm(n,e){n.uniform1iv(this.addr,e)}function Nm(n,e){n.uniform2iv(this.addr,e)}function Um(n,e){n.uniform3iv(this.addr,e)}function Om(n,e){n.uniform4iv(this.addr,e)}function Qm(n,e){n.uniform1uiv(this.addr,e)}function zm(n,e){n.uniform2uiv(this.addr,e)}function Hm(n,e){n.uniform3uiv(this.addr,e)}function Gm(n,e){n.uniform4uiv(this.addr,e)}function Vm(n,e,t){const i=this.cache,a=e.length,s=Ns(t,a);St(i,s)||(n.uniform1iv(this.addr,s),Tt(i,s));let r;this.type===n.SAMPLER_2D_SHADOW?r=Us(ud):r=fd;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||r,s[o])}function Wm(n,e,t){const i=this.cache,a=e.length,s=Ns(t,a);St(i,s)||(n.uniform1iv(this.addr,s),Tt(i,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||md,s[r])}function Ym(n,e,t){const i=this.cache,a=e.length,s=Ns(t,a);St(i,s)||(n.uniform1iv(this.addr,s),Tt(i,s));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Us(pd):r=Ad;for(let o=0;o!==a;++o)t.setTextureCube(e[o]||r,s[o])}function Xm(n,e,t){const i=this.cache,a=e.length,s=Ns(t,a);St(i,s)||(n.uniform1iv(this.addr,s),Tt(i,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||gd,s[r])}function Km(n){switch(n){case 5126:return Bm;case 35664:return Dm;case 35665:return Rm;case 35666:return km;case 35674:return Fm;case 35675:return Pm;case 35676:return Im;case 5124:case 35670:return Lm;case 35667:case 35671:return Nm;case 35668:case 35672:return Um;case 35669:case 35673:return Om;case 5125:return Qm;case 36294:return zm;case 36295:return Hm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return Xm}}class Jm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Cm(t.type)}}class qm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Km(t.type)}}class Zm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(e,t[o.id],i)}}}const ur=/(\w+)(\])?(\[|\.)?/g;function ql(n,e){n.seq.push(e),n.map[e.id]=e}function jm(n,e,t){const i=n.name,a=i.length;for(ur.lastIndex=0;;){const s=ur.exec(i),r=ur.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){ql(t,c===void 0?new Jm(o,n,e):new qm(o,n,e));break}else{let g=t.map[o];g===void 0&&(g=new Zm(o),ql(t,g)),t=g}}}class ms{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);jm(o,l,this)}const a=[],s=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,i,a){const s=this.map[t];s!==void 0&&s.setValue(e,i,a)}setOptional(e,t,i){const a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let s=0,r=t.length;s!==r;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){const i=[];for(let a=0,s=e.length;a!==s;++a){const r=e[a];r.id in t&&i.push(r)}return i}}function Zl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const $m=37297;let eA=0;function tA(n,e){const t=n.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const jl=new Oe;function iA(n){Xe._getMatrix(jl,Xe.workingColorSpace,n);const e=`mat3( ${jl.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(n)){case ws:return[e,"LinearTransferOETF"];case $e:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $l(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+tA(n.getShaderSource(e),o)}else return s}function nA(n,e){const t=iA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const aA={[xc]:"Linear",[yc]:"Reinhard",[Sc]:"Cineon",[Tc]:"ACESFilmic",[Bc]:"AgX",[Dc]:"Neutral",[Cc]:"Custom"};function sA(n,e){const t=aA[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const os=new Q;function rA(){Xe.getLuminanceCoefficients(os);const n=os.x.toFixed(4),e=os.y.toFixed(4),t=os.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function lA(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function cA(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=n.getActiveAttrib(e,a),r=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function pa(n){return n!==""}function ec(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dA=/^[ \t]*#include +<([\w\d./]+)>/gm;function co(n){return n.replace(dA,hA)}function hA(n,e){const t=ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return co(t)}const fA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ic(n){return n.replace(fA,uA)}function uA(n,e,t,i){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function nc(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const pA={[cs]:"SHADOWMAP_TYPE_PCF",[ha]:"SHADOWMAP_TYPE_VSM"};function gA(n){return pA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const mA={[An]:"ENVMAP_MODE_REFRACTION"};function AA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":mA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const bA={[Mc]:"ENVMAP_BLENDING_MULTIPLY",[Eh]:"ENVMAP_BLENDING_MIX",[_h]:"ENVMAP_BLENDING_ADD"};function EA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":bA[n.combine]||"ENVMAP_BLENDING_NONE"}function _A(n,e,t,i){const a=n.getContext(),s=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=gA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=AA(t),g=EA(t),d=oA(t),p=lA(s),A=a.createProgram();let _,u,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(pa).join(`
`),_.length>0&&(_+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(pa).join(`
`),u.length>0&&(u+=`
`)):(_=[nc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),u=[nc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?ze.tonemapping_pars_fragment:"",t.toneMapping!==Li?sA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,nA("linearToOutputTexel",t.outputColorSpace),rA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pa).join(`
`)),r=co(r),r=ec(r,t),r=tc(r,t),o=co(o),o=ec(o,t),o=tc(o,t),r=ic(r),o=ic(o),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,u=["#define varying in",t.glslVersion===ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const w=h+_+r,S=h+u+o,x=Zl(a,a.VERTEX_SHADER,w),y=Zl(a,a.FRAGMENT_SHADER,S);a.attachShader(A,x),a.attachShader(A,y),t.index0AttributeName!==void 0?a.bindAttribLocation(A,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(A,0,"position"),a.linkProgram(A);function v(C){if(n.debug.checkShaderErrors){const I=a.getProgramInfoLog(A)||"",G=a.getShaderInfoLog(x)||"",P=a.getShaderInfoLog(y)||"",N=I.trim(),H=G.trim(),ee=P.trim();let V=!0,ie=!0;if(a.getProgramParameter(A,a.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,A,x,y);else{const X=$l(a,x,"vertex"),ne=$l(a,y,"fragment");Ie("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(A,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+X+`
`+ne)}else N!==""?Le("WebGLProgram: Program Info Log:",N):(H===""||ee==="")&&(ie=!1);ie&&(C.diagnostics={runnable:V,programLog:N,vertexShader:{log:H,prefix:_},fragmentShader:{log:ee,prefix:u}})}a.deleteShader(x),a.deleteShader(y),m=new ms(a,A),M=cA(a,A)}let m;this.getUniforms=function(){return m===void 0&&v(this),m};let M;this.getAttributes=function(){return M===void 0&&v(this),M};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=a.getProgramParameter(A,$m)),k},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eA++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=x,this.fragmentShader=y,this}let wA=0;class vA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new MA(e),t.set(e,i)),i}}class MA{constructor(e){this.id=wA++,this.code=e,this.usedTimes=0}}function xA(n){return n===bn||n===bs||n===Es}function yA(n,e,t,i,a,s){const r=new Wc,o=new vA,l=new Set,c=[],f=new Map,g=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return l.add(m),m===0?"uv":`uv${m}`}function A(m,M,k,C,I,G){const P=C.fog,N=I.geometry,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,ee=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,V=e.get(m.envMap||H,ee),ie=d[m.type];let X=i.precision;m.precision!==null&&(X=i.getMaxPrecision(m.precision),X!==m.precision&&Le("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));const ne=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ge=ne!==void 0?ne.length:0;let _e=0;N.morphAttributes.position!==void 0&&(_e=1),N.morphAttributes.normal!==void 0&&(_e=2),N.morphAttributes.color!==void 0&&(_e=3);let Qe,$,ue,we;if(ie){const se=_i[ie];Qe=se.vertexShader,$=se.fragmentShader}else{Qe=m.vertexShader,$=m.fragmentShader;const se=o.getVertexShaderStage(m),Te=o.getFragmentShaderStage(m);o.update(m,se,Te),ue=se.id,we=Te.id}const Be=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Ue=I.isInstancedMesh===!0,ot=I.isBatchedMesh===!0,De=!!m.map,qe=!!m.matcap,nt=!!V,Ne=nt&&V.isPMREMTexture===!0,Et=!!m.aoMap,lt=!!m.lightMap,Ct=!!m.bumpMap&&m.wireframe===!1,et=!!m.normalMap,Nt=!!m.displacementMap,_t=!!m.emissiveMap,at=!!m.metalnessMap,pt=!!m.roughnessMap,Bt=m.anisotropy>0,F=m.clearcoat>0,Ut=m.diffuseRoughness>0,tt=m.dispersion>0,st=m.retroreflectivity>0,le=m.iridescence>0,gt=m.sheen>0,Re=m.transmission>0,Fe=Bt&&!!m.anisotropyMap,T=F&&!!m.clearcoatMap,b=F&&!!m.clearcoatNormalMap,U=F&&!!m.clearcoatRoughnessMap,ae=Ut&&!!m.diffuseRoughnessMap,te=le&&!!m.iridescenceMap,oe=le&&!!m.iridescenceThicknessMap,de=gt&&!!m.sheenColorMap,Z=gt&&!!m.sheenRoughnessMap,j=!!m.specularMap,ce=!!m.specularColorMap,ve=!!m.specularIntensityMap,D=Re&&!!m.transmissionMap,K=Re&&!!m.thicknessMap,B=!!m.gradientMap,L=!!m.alphaMap,q=m.alphaTest>0,Y=!!m.alphaHash,re=!!m.extensions;let J=Li;m.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(J=n.toneMapping);const ye=Ne?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,pe={shaderID:ie,shaderType:m.type,shaderName:m.name,vertexShader:Qe,fragmentShader:$,defines:m.defines,customVertexShaderID:ue,customFragmentShaderID:we,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:ot,batchingColor:ot&&I._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&I.instanceColor!==null,instancingMorph:Ue&&I.morphTexture!==null,outputColorSpace:Be===null?n.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:De,matcap:qe,envMap:nt,envMapMode:nt&&V.mapping,envMapPMREM:Ne,envMapMaxLod:Ne?ye.length-1:null,envMapSize:Ne?ye[0].width:null,aoMap:Et,lightMap:lt,bumpMap:Ct,normalMap:et,displacementMap:Nt,emissiveMap:_t,normalMapObjectSpace:et&&m.normalMapType===xh,normalMapTangentSpace:et&&m.normalMapType===lo,packedNormalMap:et&&m.normalMapType===lo&&xA(m.normalMap.format),metalnessMap:at,roughnessMap:pt,anisotropy:Bt,anisotropyMap:Fe,clearcoat:F,clearcoatMap:T,clearcoatNormalMap:b,clearcoatRoughnessMap:U,diffuseRoughness:Ut,diffuseRoughnessMap:ae,dispersion:tt,retroreflection:st,iridescence:le,iridescenceMap:te,iridescenceThicknessMap:oe,sheen:gt,sheenColorMap:de,sheenRoughnessMap:Z,specularMap:j,specularColorMap:ce,specularIntensityMap:ve,transmission:Re,transmissionMap:D,thicknessMap:K,gradientMap:B,opaque:m.transparent===!1&&m.blending===ga&&m.alphaToCoverage===!1,alphaMap:L,alphaTest:q,alphaHash:Y,combine:m.combine,mapUv:De&&p(m.map.channel),aoMapUv:Et&&p(m.aoMap.channel),lightMapUv:lt&&p(m.lightMap.channel),bumpMapUv:Ct&&p(m.bumpMap.channel),normalMapUv:et&&p(m.normalMap.channel),displacementMapUv:Nt&&p(m.displacementMap.channel),emissiveMapUv:_t&&p(m.emissiveMap.channel),metalnessMapUv:at&&p(m.metalnessMap.channel),roughnessMapUv:pt&&p(m.roughnessMap.channel),anisotropyMapUv:Fe&&p(m.anisotropyMap.channel),clearcoatMapUv:T&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:te&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:de&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(m.sheenRoughnessMap.channel),specularMapUv:j&&p(m.specularMap.channel),specularColorMapUv:ce&&p(m.specularColorMap.channel),specularIntensityMapUv:ve&&p(m.specularIntensityMap.channel),transmissionMapUv:D&&p(m.transmissionMap.channel),thicknessMapUv:K&&p(m.thicknessMap.channel),alphaMapUv:L&&p(m.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(et||Bt),vertexNormals:!!N.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(De||L),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||N.attributes.normal===void 0&&et===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:me,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:_e,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(se=>se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:J,decodeVideoTexture:De&&m.map.isVideoTexture===!0&&Xe.getTransfer(m.map.colorSpace)===$e,decodeVideoTextureEmissive:_t&&m.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(m.emissiveMap.colorSpace)===$e,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===li,flipSided:m.side===zt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:re&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&m.extensions.multiDraw===!0||ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function _(m){const M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(const k in m.defines)M.push(k),M.push(m.defines[k]);return m.isRawShaderMaterial===!1&&(u(M,m),h(M,m)),M.push(m.customProgramCacheKey),M.join()}function u(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function h(m,M){r.disableAll(),M.instancing&&r.enable(0),M.instancingColor&&r.enable(1),M.instancingMorph&&r.enable(2),M.matcap&&r.enable(3),M.envMap&&r.enable(4),M.normalMapObjectSpace&&r.enable(5),M.normalMapTangentSpace&&r.enable(6),M.clearcoat&&r.enable(7),M.iridescence&&r.enable(8),M.alphaTest&&r.enable(9),M.vertexColors&&r.enable(10),M.vertexAlphas&&r.enable(11),M.vertexUv1s&&r.enable(12),M.vertexUv2s&&r.enable(13),M.vertexUv3s&&r.enable(14),M.vertexTangents&&r.enable(15),M.anisotropy&&r.enable(16),M.alphaHash&&r.enable(17),M.batching&&r.enable(18),M.dispersion&&r.enable(19),M.retroreflection&&r.enable(24),M.diffuseRoughness&&r.enable(25),M.batchingColor&&r.enable(20),M.gradientMap&&r.enable(21),M.packedNormalMap&&r.enable(22),M.vertexNormals&&r.enable(23),m.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reversedDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),M.numLightProbeGrids>0&&r.enable(22),M.hasPositionAttribute&&r.enable(23),m.push(r.mask)}function w(m){const M=d[m.type];let k;if(M){const C=_i[M];k=xf.clone(C.uniforms)}else k=m.uniforms;return k}function S(m,M){let k=f.get(M);return k!==void 0?++k.usedTimes:(k=new _A(n,M,m,a),c.push(k),f.set(M,k)),k}function x(m){if(--m.usedTimes===0){const M=c.indexOf(m);c[M]=c[c.length-1],c.pop(),f.delete(m.cacheKey),m.destroy()}}function y(m){o.remove(m)}function v(){o.dispose()}return{getParameters:A,getProgramCacheKey:_,getUniforms:w,acquireProgram:S,releaseProgram:x,releaseShaderCache:y,programs:c,dispose:v}}function SA(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function a(r,o,l){n.get(r)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:s}}function TA(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ac(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function sc(){const n=[];let e=0;const t=[],i=[],a=[];function s(){e=0,t.length=0,i.length=0,a.length=0}function r(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,A,_,u,h){let w=n[e];return w===void 0?(w={id:d.id,object:d,geometry:p,material:A,materialVariant:r(d),groupOrder:_,renderOrder:d.renderOrder,z:u,group:h},n[e]=w):(w.id=d.id,w.object=d,w.geometry=p,w.material=A,w.materialVariant=r(d),w.groupOrder=_,w.renderOrder=d.renderOrder,w.z=u,w.group=h),e++,w}function l(d,p,A,_,u,h,w){w.reversedDepth===!0&&(u=-u);const S=o(d,p,A,_,u,h);A.transmission>0?i.push(S):A.transparent===!0?a.push(S):t.push(S)}function c(d,p,A,_,u,h){const w=o(d,p,A,_,u,h);A.transmission>0?i.unshift(w):A.transparent===!0?a.unshift(w):t.unshift(w)}function f(d,p){t.length>1&&t.sort(d||TA),i.length>1&&i.sort(p||ac),a.length>1&&a.sort(p||ac)}function g(){for(let d=e,p=n.length;d<p;d++){const A=n[d];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:t,transmissive:i,transparent:a,init:s,push:l,unshift:c,finish:g,sort:f}}function CA(){let n=new WeakMap;function e(i,a){const s=n.get(i);let r;return s===void 0?(r=new sc,n.set(i,[r])):a>=s.length?(r=new sc,s.push(r)):r=s[a],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function BA(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Q,color:new We};break;case"SpotLight":t={position:new Q,direction:new Q,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[e.id]=t,t}}}function DA(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let RA=0;function kA(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function FA(n){const e=new BA,t=DA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new Q,s=new ut,r=new ut;function o(c){let f=0,g=0,d=0,p=0,A=0,_=0,u=0,h=0,w=0,S=0,x=0,y=0,v=0,m=0,M=0,k=0;c.sort(kA);for(let I=0,G=c.length;I<G;I++){const P=c[I],N=P.color,H=P.intensity,ee=P.distance;let V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===bn?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=N.r*H,g+=N.g*H,d+=N.b*H;else if(P.isSunLight){const ie=e.get(P);if(ie.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const X=P.shadow,ne=t.get(P);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[A]=ne,i.sunShadowMap[A]=V;const ge=X.getViewportCount();for(let _e=0;_e<ge;_e++)i.sunShadowMatrix[_+_e]=X.getMatrix(_e),i.sunShadowCascade[_+_e]=X._cascadeData[_e];_+=ge,A++}i.sun[p]=ie,p++}else if(P.isDirectionalLight){const ie=e.get(P);if(ie.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const X=P.shadow,ne=t.get(P);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize=X.mapSize,i.directionalShadow[u]=ne,i.directionalShadowMap[u]=V,i.directionalShadowMatrix[u]=P.shadow.matrix,y++}i.directional[u]=ie,u++}else if(P.isSpotLight){const ie=e.get(P);ie.position.setFromMatrixPosition(P.matrixWorld),ie.color.copy(N).multiplyScalar(H),ie.distance=ee,ie.coneCos=Math.cos(P.angle),ie.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),ie.decay=P.decay,i.spot[w]=ie;const X=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,X.updateMatrices(P),P.castShadow&&k++),i.spotLightMatrix[w]=X.matrix,P.castShadow){const ne=t.get(P);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize=X.mapSize,i.spotShadow[w]=ne,i.spotShadowMap[w]=V,m++}w++}else if(P.isRectAreaLight){const ie=e.get(P);ie.color.copy(N).multiplyScalar(H),ie.halfWidth.set(P.width*.5,0,0),ie.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=ie,S++}else if(P.isPointLight){const ie=e.get(P);if(ie.color.copy(P.color).multiplyScalar(P.intensity),ie.distance=P.distance,ie.decay=P.decay,P.castShadow){const X=P.shadow,ne=t.get(P);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize=X.mapSize,ne.shadowCameraNear=X.camera.near,ne.shadowCameraFar=X.camera.far,i.pointShadow[h]=ne,i.pointShadowMap[h]=V,i.pointShadowMatrix[h]=P.shadow.matrix,v++}i.point[h]=ie,h++}else if(P.isHemisphereLight){const ie=e.get(P);ie.skyColor.copy(P.color).multiplyScalar(H),ie.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[x]=ie,x++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=g,i.ambient[2]=d;const C=i.hash;(C.sunLength!==p||C.directionalLength!==u||C.pointLength!==h||C.spotLength!==w||C.rectAreaLength!==S||C.hemiLength!==x||C.numSunShadows!==A||C.numDirectionalShadows!==y||C.numPointShadows!==v||C.numSpotShadows!==m||C.numSpotMaps!==M)&&(i.sun.length=p,i.directional.length=u,i.spot.length=w,i.rectArea.length=S,i.point.length=h,i.hemi.length=x,i.sunShadow.length=A,i.sunShadowMap.length=A,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+M-k,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=k,C.sunLength=p,C.directionalLength=u,C.pointLength=h,C.spotLength=w,C.rectAreaLength=S,C.hemiLength=x,C.numSunShadows=A,C.numDirectionalShadows=y,C.numPointShadows=v,C.numSpotShadows=m,C.numSpotMaps=M,i.version=RA++)}function l(c,f){let g=0,d=0,p=0,A=0,_=0,u=0;const h=f.matrixWorldInverse;for(let w=0,S=c.length;w<S;w++){const x=c[w];if(x.isSunLight){const y=i.sun[g];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(h),g++}else if(x.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(h),d++}else if(x.isSpotLight){const y=i.spot[A];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(h),y.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(h),A++}else if(x.isRectAreaLight){const y=i.rectArea[_];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(h),r.identity(),s.copy(x.matrixWorld),s.premultiply(h),r.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),_++}else if(x.isPointLight){const y=i.point[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(h),p++}else if(x.isHemisphereLight){const y=i.hemi[u];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(h),u++}}}return{setup:o,setupView:l,state:i}}function rc(n){const e=new FA(n),t=[],i=[],a=[];function s(g){f.camera=g,t.length=0,i.length=0,a.length=0}function r(g){g.isLightProbeGrid?a.push(g):t.push(g)}function o(g){i.push(g)}function l(){e.setup(t),a.sort((g,d)=>g.priority-d.priority||g.id-d.id)}function c(g){e.setupView(t,g)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function PA(n){let e=new WeakMap;function t(a,s=0){const r=e.get(a);let o;return r===void 0?(o=new rc(n),e.set(a,[o])):s>=r.length?(o=new rc(n),r.push(o)):o=r[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const IA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LA=`uniform sampler2D shadow_pass;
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
}`,NA=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],UA=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],oc=new ut,ca=new Q,pr=new Q;function OA(n,e,t){let i=new ys;const a=new ke,s=new ke,r=new dt,o=new Bf,l=new Df,c={},f=t.maxTextureSize,g={[mn]:zt,[zt]:mn,[li]:li},d=new yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:IA,fragmentShader:LA}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const A=new Kt;A.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ti(A,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cs;let h=this.type;this.render=function(v,m,M){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||v.length===0)return;this.type===eh&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cs);const k=n.getRenderTarget(),C=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Hn),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const P=h!==this.type;P&&m.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(H=>H.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,H=v.length;N<H;N++){const ee=v[N],V=ee.shadow;if(V===void 0){Le("WebGLShadowMap:",ee,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);const ie=V.getFrameExtents();a.multiply(ie),s.copy(V.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/ie.x),a.x=s.x*ie.x,V.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/ie.y),a.y=s.y*ie.y,V.mapSize.y=s.y));const X=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||P===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ha){if(ee.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new vi(a.x,a.y,{format:bn,type:xi,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),V.map.texture.name=ee.name+".shadowMap",V.map.depthTexture=new Xn(a.x,a.y,$t),V.map.depthTexture.name=ee.name+".shadowMapDepth",V.map.depthTexture.format=Ui,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=bt,V.map.depthTexture.magFilter=bt}else ee.isPointLight?(V.map=new Uo(a.x),V.map.depthTexture=new ed(a.x,Mi)):(V.map=new vi(a.x,a.y),V.map.depthTexture=new Xn(a.x,a.y,Mi)),V.map.depthTexture.name=ee.name+".shadowMap",V.map.depthTexture.format=Ui,this.type===cs?(V.map.depthTexture.compareFunction=X?Oc:Uc,V.map.depthTexture.minFilter=Vt,V.map.depthTexture.magFilter=Vt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=bt,V.map.depthTexture.magFilter=bt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==a.x||V.map.height!==a.y)&&V.map.setSize(a.x,a.y);const ne=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();ee.isPointLight!==!0&&V.updateMatrices(ee,M);const ge=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let _e=0;_e<ne;_e++){const Qe=V.getCamera(_e);if(ee.isPointLight){const $=V.camera,ue=V.matrix,we=ee.distance||$.far;we!==$.far&&($.far=we,$.updateProjectionMatrix()),ca.setFromMatrixPosition(ee.matrixWorld),$.position.copy(ca),pr.copy($.position),pr.add(NA[_e]),$.up.copy(UA[_e]),$.lookAt(pr),$.updateMatrixWorld(),ue.makeTranslation(-ca.x,-ca.y,-ca.z),oc.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),V._frustum.setFromProjectionMatrix(oc,$.coordinateSystem,$.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,_e),n.clear();else{_e===0&&(n.setRenderTarget(V.map),n.clear());const $=V.getViewport(_e);r.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),G.viewport(r)}i=V.getFrustum(_e),x(m,M,Qe,ee,ge,this.type)}V.isPointLightShadow!==!0&&this.type===ha&&w(V,M),V.needsUpdate=!1}h=this.type,u.needsUpdate=!1,n.setRenderTarget(k,C,I)};function w(v,m){const M=e.update(_);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,p.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),v.mapPass===null?v.mapPass=new vi(a.x,a.y,{format:bn,type:xi}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(m,null,M,d,_,null),p.uniforms.shadow_pass.value=v.mapPass.texture,p.uniforms.resolution.value.set(v.map.width,v.map.height),p.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(m,null,M,p,_,null)}function S(v,m,M,k){let C=null;const I=M.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)C=I;else if(C=M.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const G=C.uuid,P=m.uuid;let N=c[G];N===void 0&&(N={},c[G]=N);let H=N[P];H===void 0&&(H=C.clone(),N[P]=H,m.addEventListener("dispose",y)),C=H}if(C.visible=m.visible,C.wireframe=m.wireframe,k===ha?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:g[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const G=n.properties.get(C);G.light=M}return C}function x(v,m,M,k,C,I){if(v.visible===!1)return;if(v.layers.test(C)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&I===ha)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,v.matrixWorld);const N=e.update(v),H=v.material;if(Array.isArray(H)){const ee=N.groups;for(let V=0,ie=ee.length;V<ie;V++){const X=ee[V],ne=H[X.materialIndex];if(ne&&ne.visible){const ge=S(v,ne,k,I);v.onBeforeShadow(n,v,m,M,N,ge,X),n.renderBufferDirect(M,null,N,ge,v,X),v.onAfterShadow(n,v,m,M,N,ge,X)}}}else if(H.visible){const ee=S(v,H,k,I);v.onBeforeShadow(n,v,m,M,N,ee,null),n.renderBufferDirect(M,null,N,ee,v,null),v.onAfterShadow(n,v,m,M,N,ee,null)}}const P=v.children;for(let N=0,H=P.length;N<H;N++)x(P[N],m,M,k,C,I)}function y(v){v.target.removeEventListener("dispose",y);for(const M in c){const k=c[M],C=v.target.uuid;C in k&&(k[C].dispose(),delete k[C])}}}function QA(n,e){function t(){let D=!1;const K=new dt;let B=null;const L=new dt(0,0,0,0);return{setMask:function(q){B!==q&&!D&&(n.colorMask(q,q,q,q),B=q)},setLocked:function(q){D=q},setClear:function(q,Y,re,J,ye){ye===!0&&(q*=J,Y*=J,re*=J),K.set(q,Y,re,J),L.equals(K)===!1&&(n.clearColor(q,Y,re,J),L.copy(K))},reset:function(){D=!1,B=null,L.set(-1,0,0,0)}}}function i(){let D=!1,K=!1,B=null,L=null,q=null;return{setReversed:function(Y){if(K!==Y){const re=e.get("EXT_clip_control");Y?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),K=Y;const J=q;q=null,this.setClear(J)}},getReversed:function(){return K},setTest:function(Y){Y?me(n.DEPTH_TEST):Ue(n.DEPTH_TEST)},setMask:function(Y){B!==Y&&!D&&(n.depthMask(Y),B=Y)},setFunc:function(Y){if(K&&(Y=Lh[Y]),L!==Y){switch(Y){case vr:n.depthFunc(n.NEVER);break;case Mr:n.depthFunc(n.ALWAYS);break;case xr:n.depthFunc(n.LESS);break;case Ea:n.depthFunc(n.LEQUAL);break;case yr:n.depthFunc(n.EQUAL);break;case Sr:n.depthFunc(n.GEQUAL);break;case Tr:n.depthFunc(n.GREATER);break;case Cr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}L=Y}},setLocked:function(Y){D=Y},setClear:function(Y){q!==Y&&(q=Y,K&&(Y=1-Y),n.clearDepth(Y))},reset:function(){D=!1,B=null,L=null,q=null,K=!1}}}function a(){let D=!1,K=null,B=null,L=null,q=null,Y=null,re=null,J=null,ye=null;return{setTest:function(pe){D||(pe?me(n.STENCIL_TEST):Ue(n.STENCIL_TEST))},setMask:function(pe){K!==pe&&!D&&(n.stencilMask(pe),K=pe)},setFunc:function(pe,se,Te){(B!==pe||L!==se||q!==Te)&&(n.stencilFunc(pe,se,Te),B=pe,L=se,q=Te)},setOp:function(pe,se,Te){(Y!==pe||re!==se||J!==Te)&&(n.stencilOp(pe,se,Te),Y=pe,re=se,J=Te)},setLocked:function(pe){D=pe},setClear:function(pe){ye!==pe&&(n.clearStencil(pe),ye=pe)},reset:function(){D=!1,K=null,B=null,L=null,q=null,Y=null,re=null,J=null,ye=null}}}const s=new t,r=new i,o=new a;let l={};const c=new WeakMap;let f={},g={},d={},p=new WeakMap,A=[],_=null,u=!1,h=null,w=null,S=null,x=null,y=null,v=null,m=null,M=new We(0,0,0),k=0,C=!1,I=null,G=null,P=null,N=null,H=null;const ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,ie=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=ie>=1):X.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=ie>=2);let ne=null,ge={};const _e=n.getParameter(n.SCISSOR_BOX),Qe=n.getParameter(n.VIEWPORT),$=new dt().fromArray(_e),ue=new dt().fromArray(Qe);function we(D,K,B,L){const q=new Uint8Array(4),Y=n.createTexture();n.bindTexture(D,Y),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let re=0;re<B;re++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,L,0,n.RGBA,n.UNSIGNED_BYTE,q):n.texImage2D(K+re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,q);return Y}const Be={};Be[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Be[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Be[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),me(n.DEPTH_TEST),r.setFunc(Ea),et(!1),Nt($o),me(n.CULL_FACE),lt(Hn);function me(D){f[D]!==!0&&(n.enable(D),f[D]=!0)}function Ue(D){f[D]!==!1&&(n.disable(D),f[D]=!1)}function ot(D,K){return D===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===K&&d[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),d[n.DRAW_FRAMEBUFFER]=K,d[n.READ_FRAMEBUFFER]=K,!0):d[D]===K?!1:(n.bindFramebuffer(D,K),d[D]=K,!0)}function De(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),d[D]||null}function qe(D,K){let B=A,L=!1;if(D){B=p.get(K),B===void 0&&(B=[],p.set(K,B));const q=D.textures;if(B.length!==q.length||B[0]!==n.COLOR_ATTACHMENT0){for(let Y=0,re=q.length;Y<re;Y++)B[Y]=n.COLOR_ATTACHMENT0+Y;B.length=q.length,L=!0}}else B[0]!==n.BACK&&(B[0]=n.BACK,L=!0);L&&n.drawBuffers(B)}function nt(D){return _!==D?(n.useProgram(D),_=D,!0):!1}const Ne={[Nn]:n.FUNC_ADD,[ih]:n.FUNC_SUBTRACT,[nh]:n.FUNC_REVERSE_SUBTRACT};Ne[ah]=n.MIN,Ne[sh]=n.MAX;const Et={[rh]:n.ZERO,[oh]:n.ONE,[lh]:n.SRC_COLOR,[wc]:n.SRC_ALPHA,[ph]:n.SRC_ALPHA_SATURATE,[fh]:n.DST_COLOR,[dh]:n.DST_ALPHA,[ch]:n.ONE_MINUS_SRC_COLOR,[vc]:n.ONE_MINUS_SRC_ALPHA,[uh]:n.ONE_MINUS_DST_COLOR,[hh]:n.ONE_MINUS_DST_ALPHA,[gh]:n.CONSTANT_COLOR,[mh]:n.ONE_MINUS_CONSTANT_COLOR,[Ah]:n.CONSTANT_ALPHA,[bh]:n.ONE_MINUS_CONSTANT_ALPHA};function lt(D,K,B,L,q,Y,re,J,ye,pe){if(D===Hn){u===!0&&(Ue(n.BLEND),u=!1);return}if(u===!1&&(me(n.BLEND),u=!0),D!==th){if(D!==h||pe!==C){if((w!==Nn||y!==Nn)&&(n.blendEquation(n.FUNC_ADD),w=Nn,y=Nn),pe)switch(D){case ga:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case el:n.blendFunc(n.ONE,n.ONE);break;case tl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case il:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ie("WebGLState: Invalid blending: ",D);break}else switch(D){case ga:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case el:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case tl:Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case il:Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ie("WebGLState: Invalid blending: ",D);break}S=null,x=null,v=null,m=null,M.set(0,0,0),k=0,h=D,C=pe}return}q=q||K,Y=Y||B,re=re||L,(K!==w||q!==y)&&(n.blendEquationSeparate(Ne[K],Ne[q]),w=K,y=q),(B!==S||L!==x||Y!==v||re!==m)&&(n.blendFuncSeparate(Et[B],Et[L],Et[Y],Et[re]),S=B,x=L,v=Y,m=re),(J.equals(M)===!1||ye!==k)&&(n.blendColor(J.r,J.g,J.b,ye),M.copy(J),k=ye),h=D,C=!1}function Ct(D,K){D.side===li?Ue(n.CULL_FACE):me(n.CULL_FACE);let B=D.side===zt;K&&(B=!B),et(B),D.blending===ga&&D.transparent===!1?lt(Hn):lt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),s.setMask(D.colorWrite);const L=D.stencilWrite;o.setTest(L),L&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),at(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):Ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function et(D){I!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),I=D)}function Nt(D){D!==jd?(me(n.CULL_FACE),D!==G&&(D===$o?n.cullFace(n.BACK):D===$d?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ue(n.CULL_FACE),G=D}function _t(D){D!==P&&(V&&n.lineWidth(D),P=D)}function at(D,K,B){D?(me(n.POLYGON_OFFSET_FILL),(N!==K||H!==B)&&(N=K,H=B,r.getReversed()&&(K=-K,B=-B),n.polygonOffset(K,B))):Ue(n.POLYGON_OFFSET_FILL)}function pt(D){D?me(n.SCISSOR_TEST):Ue(n.SCISSOR_TEST)}function Bt(D){D===void 0&&(D=n.TEXTURE0+ee-1),ne!==D&&(n.activeTexture(D),ne=D)}function F(D,K,B){B===void 0&&(ne===null?B=n.TEXTURE0+ee-1:B=ne);let L=ge[B];L===void 0&&(L={type:void 0,texture:void 0},ge[B]=L),(L.type!==D||L.texture!==K)&&(ne!==B&&(n.activeTexture(B),ne=B),n.bindTexture(D,K||Be[D]),L.type=D,L.texture=K)}function Ut(){const D=ge[ne];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function tt(){try{n.compressedTexImage2D(...arguments)}catch(D){Ie("WebGLState:",D)}}function st(){try{n.compressedTexImage3D(...arguments)}catch(D){Ie("WebGLState:",D)}}function le(){try{n.texSubImage2D(...arguments)}catch(D){Ie("WebGLState:",D)}}function gt(){try{n.texSubImage3D(...arguments)}catch(D){Ie("WebGLState:",D)}}function Re(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Ie("WebGLState:",D)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Ie("WebGLState:",D)}}function T(){try{n.texStorage2D(...arguments)}catch(D){Ie("WebGLState:",D)}}function b(){try{n.texStorage3D(...arguments)}catch(D){Ie("WebGLState:",D)}}function U(){try{n.texImage2D(...arguments)}catch(D){Ie("WebGLState:",D)}}function ae(){try{n.texImage3D(...arguments)}catch(D){Ie("WebGLState:",D)}}function te(D){return g[D]!==void 0?g[D]:n.getParameter(D)}function oe(D,K){g[D]!==K&&(n.pixelStorei(D,K),g[D]=K)}function de(D){$.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function Z(D){ue.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ue.copy(D))}function j(D,K){let B=c.get(K);B===void 0&&(B=new WeakMap,c.set(K,B));let L=B.get(D);L===void 0&&(L=n.getUniformBlockIndex(K,D.name),n.uniformBlockBinding(K,L,L),B.set(D,L))}function ce(D,K,B){const q=c.get(K).get(D);l[q]!==B&&(n.bindBufferBase(n.UNIFORM_BUFFER,q,B),l[q]=B)}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},g={},ne=null,ge={},d={},l={},p=new WeakMap,A=[],_=null,u=!1,h=null,w=null,S=null,x=null,y=null,v=null,m=null,M=new We(0,0,0),k=0,C=!1,I=null,G=null,P=null,N=null,H=null,$.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:me,disable:Ue,bindFramebuffer:ot,getBoundFramebuffer:De,drawBuffers:qe,useProgram:nt,setBlending:lt,setMaterial:Ct,setFlipSided:et,setCullFace:Nt,setLineWidth:_t,setPolygonOffset:at,setScissorTest:pt,activeTexture:Bt,bindTexture:F,unbindTexture:Ut,compressedTexImage2D:tt,compressedTexImage3D:st,texImage2D:U,texImage3D:ae,pixelStorei:oe,getParameter:te,updateUBOMapping:j,uniformBlockBinding:ce,texStorage2D:T,texStorage3D:b,texSubImage2D:le,texSubImage3D:gt,compressedTexSubImage2D:Re,compressedTexSubImage3D:Fe,scissor:de,viewport:Z,reset:ve}}function zA(n,e,t,i,a,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,f=new WeakMap,g=new Set;let d;const p=new WeakMap,A=new Set,_=new FinalizationRegistry(T=>A.delete(T));let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(T,b){return u?new OffscreenCanvas(T,b):Ms("canvas")}function w(T,b,U){let ae=1;const te=Fe(T);if((te.width>U||te.height>U)&&(ae=U/Math.max(te.width,te.height)),ae<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const oe=Math.floor(ae*te.width),de=Math.floor(ae*te.height);d===void 0&&(d=h(oe,de));const Z=b?h(oe,de):d;return Z.width=oe,Z.height=de,Z.getContext("2d").drawImage(T,0,0,oe,de),Le("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+oe+"x"+de+")."),Z}else return"data"in T&&Le("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),T;return T}function S(T){return T.type===$t&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function x(T){n.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(T,b,U,ae,te,oe=!1){if(T!==null){if(n[T]!==void 0)return n[T];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let de;ae&&(de=e.get("EXT_texture_norm16"),de||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===n.RED&&(U===n.FLOAT&&(Z=n.R32F),U===n.HALF_FLOAT&&(Z=n.R16F),U===n.UNSIGNED_BYTE&&(Z=n.R8),U===n.UNSIGNED_SHORT&&de&&(Z=de.R16_EXT),U===n.SHORT&&de&&(Z=de.R16_SNORM_EXT)),b===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(Z=n.R8UI),U===n.UNSIGNED_SHORT&&(Z=n.R16UI),U===n.UNSIGNED_INT&&(Z=n.R32UI),U===n.BYTE&&(Z=n.R8I),U===n.SHORT&&(Z=n.R16I),U===n.INT&&(Z=n.R32I)),b===n.RG&&(U===n.FLOAT&&(Z=n.RG32F),U===n.HALF_FLOAT&&(Z=n.RG16F),U===n.UNSIGNED_BYTE&&(Z=n.RG8),U===n.UNSIGNED_SHORT&&de&&(Z=de.RG16_EXT),U===n.SHORT&&de&&(Z=de.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(Z=n.RG8UI),U===n.UNSIGNED_SHORT&&(Z=n.RG16UI),U===n.UNSIGNED_INT&&(Z=n.RG32UI),U===n.BYTE&&(Z=n.RG8I),U===n.SHORT&&(Z=n.RG16I),U===n.INT&&(Z=n.RG32I)),b===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),U===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),U===n.UNSIGNED_INT&&(Z=n.RGB32UI),U===n.BYTE&&(Z=n.RGB8I),U===n.SHORT&&(Z=n.RGB16I),U===n.INT&&(Z=n.RGB32I)),b===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),U===n.UNSIGNED_INT&&(Z=n.RGBA32UI),U===n.BYTE&&(Z=n.RGBA8I),U===n.SHORT&&(Z=n.RGBA16I),U===n.INT&&(Z=n.RGBA32I)),b===n.RGB&&(U===n.UNSIGNED_SHORT&&de&&(Z=de.RGB16_EXT),U===n.SHORT&&de&&(Z=de.RGB16_SNORM_EXT),U===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),b===n.RGBA){const j=oe?ws:Xe.getTransfer(te);U===n.FLOAT&&(Z=n.RGBA32F),U===n.HALF_FLOAT&&(Z=n.RGBA16F),U===n.UNSIGNED_BYTE&&(Z=j===$e?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT&&de&&(Z=de.RGBA16_EXT),U===n.SHORT&&de&&(Z=de.RGBA16_SNORM_EXT),U===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function m(T,b){let U;return T?b===null||b===Mi||b===Yn?U=n.DEPTH24_STENCIL8:b===$t?U=n.DEPTH32F_STENCIL8:b===_a&&(U=n.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Mi||b===Yn?U=n.DEPTH_COMPONENT24:b===$t?U=n.DEPTH_COMPONENT32F:b===_a&&(U=n.DEPTH_COMPONENT16),U}function M(T,b){return S(T)===!0||T.isFramebufferTexture&&T.minFilter!==bt&&T.minFilter!==Vt?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function k(T){const b=new WeakRef(T);i.get(T).__ref=b,A.add(b),_.register(T,b,b)}function C(T){const b=i.get(T).__ref;b!==void 0&&(A.delete(b),_.unregister(b))}function I(T){P(T.target)}function G(T){N(T.target)}function P(T){T.removeEventListener("dispose",I),C(T),ee(T),T.isVideoTexture&&f.delete(T),T.isHTMLTexture&&g.delete(T)}function N(T){T.removeEventListener("dispose",G),C(T),ie(T)}function H(){for(const T of A){const b=T.deref();b!==void 0&&(b.isRenderTarget===!0?N(b):P(b))}A.clear(),g.clear()}function ee(T){const b=i.get(T);if(b.__webglInit===void 0)return;const U=T.source,ae=p.get(U);if(ae){const te=ae[b.__cacheKey];te.usedTimes--,te.usedTimes===0&&V(T),Object.keys(ae).length===0&&p.delete(U)}i.remove(T)}function V(T){const b=i.get(T);n.deleteTexture(b.__webglTexture);const U=T.source,ae=p.get(U);delete ae[b.__cacheKey],r.memory.textures--}function ie(T){const b=i.get(T);b.__depthDisposeCallback&&b.__depthDisposeCallback();const U=T.depthTexture;if(U&&U.renderTarget===T&&P(U),T.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(b.__webglFramebuffer[te]))for(let oe=0;oe<b.__webglFramebuffer[te].length;oe++)n.deleteFramebuffer(b.__webglFramebuffer[te][oe]);else n.deleteFramebuffer(b.__webglFramebuffer[te]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[te])}else{if(Array.isArray(b.__webglFramebuffer))for(let te=0;te<b.__webglFramebuffer.length;te++)n.deleteFramebuffer(b.__webglFramebuffer[te]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let te=0;te<b.__webglColorRenderbuffer.length;te++)b.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[te]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ae=T.textures;for(let te=0,oe=ae.length;te<oe;te++){const de=i.get(ae[te]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),r.memory.textures--),i.remove(ae[te])}i.remove(T)}let X=0;function ne(){X=0}function ge(){return X}function _e(T){X=T}function Qe(){const T=X;return T>=a.maxTextures&&Le("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+a.maxTextures),X+=1,T}function $(T){const b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.mipmapsAutoUpdate),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function ue(T,b){const U=i.get(T);if(T.isVideoTexture&&gt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&U.__version!==T.version){const ae=T.image;if(ae===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(U,T,b);return}}else T.isExternalTexture&&(U.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+b)}function we(T,b){const U=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){lt(U,T,b);return}else T.isExternalTexture&&(U.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+b)}function Be(T,b){const U=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){lt(U,T,b);return}t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+b)}function me(T,b){const U=i.get(T);if(T.version>0&&U.__version!==T.version){Ct(U,T,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+b)}const Ue={[Br]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[Dr]:n.MIRRORED_REPEAT},ot={[bt]:n.NEAREST,[Hs]:n.NEAREST_MIPMAP_NEAREST,[nl]:n.NEAREST_MIPMAP_LINEAR,[Vt]:n.LINEAR,[wh]:n.LINEAR_MIPMAP_NEAREST,[Wn]:n.LINEAR_MIPMAP_LINEAR},De={[Sh]:n.NEVER,[Qc]:n.ALWAYS,[Th]:n.LESS,[Uc]:n.LEQUAL,[Ch]:n.EQUAL,[Oc]:n.GEQUAL,[Bh]:n.GREATER,[Dh]:n.NOTEQUAL};function qe(T,b){let U=b.magFilter,ae=b.minFilter;if(b.type===$t&&b.format!==Ui&&b.format!==Fi&&e.has("OES_texture_float_linear")===!1&&((U!==bt||ae!==bt&&ae!==Hs)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=bt,ae=ae!==bt&&ae!==Vt&&b.mipmaps.length>0?Hs:bt),n.texParameteri(T,n.TEXTURE_WRAP_S,Ue[b.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Ue[b.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Ue[b.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,ot[U]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,ot[ae]),b.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,De[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===bt||b.minFilter!==nl&&b.minFilter!==Wn||b.type===$t&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,a.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function nt(T,b){let U=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",I),k(b));const ae=b.source;let te=p.get(ae);te===void 0&&(te={},p.set(ae,te));const oe=$(b);if(oe!==T.__cacheKey){te[oe]===void 0&&(te[oe]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,U=!0),te[oe].usedTimes++;const de=te[T.__cacheKey];de!==void 0&&(te[T.__cacheKey].usedTimes--,de.usedTimes===0&&V(b)),T.__cacheKey=oe,T.__webglTexture=te[oe].texture}return U}function Ne(T,b,U){return Math.floor(Math.floor(T/U)/b)}function Et(T,b,U,ae){const oe=T.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,U,ae,b.data);else{oe.sort((ve,D)=>ve.start-D.start);let de=0;for(let ve=1;ve<oe.length;ve++){const D=oe[de],K=oe[ve],B=D.start+D.count,L=Ne(K.start,b.width,4),q=Ne(D.start,b.width,4);K.start<=B+1&&L===q&&Ne(K.start+K.count-1,b.width,4)===L?D.count=Math.max(D.count,K.start+K.count-D.start):(++de,oe[de]=K)}oe.length=de+1;const Z=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let ve=0,D=oe.length;ve<D;ve++){const K=oe[ve],B=Math.floor(K.start/4),L=Math.ceil(K.count/4),q=B%b.width,Y=Math.floor(B/b.width),re=L,J=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,q),t.pixelStorei(n.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(n.TEXTURE_2D,0,q,Y,re,J,U,ae,b.data)}T.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce)}}function lt(T,b,U){let ae=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ae=n.TEXTURE_3D);const te=nt(T,b),oe=b.source;t.bindTexture(ae,T.__webglTexture,n.TEXTURE0+U);const de=i.get(oe);if(oe.version!==de.__version||te===!0){if(t.activeTexture(n.TEXTURE0+U),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const J=Xe.getPrimaries(Xe.workingColorSpace),ye=b.colorSpace===Ji?null:Xe.getPrimaries(b.colorSpace),pe=b.colorSpace===Ji||J===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let j=w(b.image,!1,a.maxTextureSize);j=Re(b,j);const ce=s.convert(b.format,b.colorSpace),ve=s.convert(b.type);let D=v(b.internalFormat,ce,ve,b.normalized,b.colorSpace,b.isVideoTexture);qe(ae,b);let K;const B=b.mipmaps,L=b.isVideoTexture!==!0,q=de.__version===void 0||te===!0,Y=oe.dataReady,re=M(b,j);if(b.isDepthTexture)D=m(b.format===Fi,b.type),q&&(L?t.texStorage2D(n.TEXTURE_2D,1,D,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,D,j.width,j.height,0,ce,ve,null));else if(b.isDataTexture)if(B.length>0){L&&q&&t.texStorage2D(n.TEXTURE_2D,re,D,B[0].width,B[0].height);for(let J=0,ye=B.length;J<ye;J++)K=B[J],L?Y&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,K.width,K.height,ce,ve,K.data):t.texImage2D(n.TEXTURE_2D,J,D,K.width,K.height,0,ce,ve,K.data);b.generateMipmaps=!1}else L?(q&&t.texStorage2D(n.TEXTURE_2D,re,D,j.width,j.height),Y&&Et(b,j,ce,ve)):t.texImage2D(n.TEXTURE_2D,0,D,j.width,j.height,0,ce,ve,j.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){L&&q&&t.texStorage3D(n.TEXTURE_2D_ARRAY,re,D,B[0].width,B[0].height,j.depth);for(let J=0,ye=B.length;J<ye;J++)if(K=B[J],b.format!==wi)if(ce!==null)if(L){if(Y)if(b.layerUpdates.size>0){const pe=Ql(K.width,K.height,b.format,b.type);for(const se of b.layerUpdates){const Te=K.data.subarray(se*pe/K.data.BYTES_PER_ELEMENT,(se+1)*pe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,se,K.width,K.height,1,ce,Te)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,K.width,K.height,j.depth,ce,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,D,K.width,K.height,j.depth,0,K.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?Y&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,K.width,K.height,j.depth,ce,ve,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,J,D,K.width,K.height,j.depth,0,ce,ve,K.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{L&&q&&t.texStorage2D(n.TEXTURE_2D,re,D,B[0].width,B[0].height);for(let J=0,ye=B.length;J<ye;J++)K=B[J],b.format!==wi?ce!==null?L?Y&&t.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,K.width,K.height,ce,K.data):t.compressedTexImage2D(n.TEXTURE_2D,J,D,K.width,K.height,0,K.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?Y&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,K.width,K.height,ce,ve,K.data):t.texImage2D(n.TEXTURE_2D,J,D,K.width,K.height,0,ce,ve,K.data)}else if(b.isDataArrayTexture)if(L){if(q&&t.texStorage3D(n.TEXTURE_2D_ARRAY,re,D,j.width,j.height,j.depth),Y)if(b.layerUpdates.size>0){const J=Ql(j.width,j.height,b.format,b.type);for(const ye of b.layerUpdates){const pe=j.data.subarray(ye*J/j.data.BYTES_PER_ELEMENT,(ye+1)*J/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ye,j.width,j.height,1,ce,ve,pe)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ce,ve,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,j.width,j.height,j.depth,0,ce,ve,j.data);else if(b.isData3DTexture)L?(q&&t.texStorage3D(n.TEXTURE_3D,re,D,j.width,j.height,j.depth),Y&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ce,ve,j.data)):t.texImage3D(n.TEXTURE_3D,0,D,j.width,j.height,j.depth,0,ce,ve,j.data);else if(b.isFramebufferTexture){if(q)if(L)t.texStorage2D(n.TEXTURE_2D,re,D,j.width,j.height);else{let J=j.width,ye=j.height;for(let pe=0;pe<re;pe++)t.texImage2D(n.TEXTURE_2D,pe,D,J,ye,0,ce,ve,null),J>>=1,ye>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const J=n.canvas;if(J.getAttribute("content")!=="drawable"&&J.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==J){J.appendChild(j),g.add(b),J.onpaint=Te=>{const Ke=Te.changedElements;for(const ht of g)Ke.includes(ht.image)&&(ht.needsUpdate=!0)},J.requestPaint();return}let ye;try{ye=J.getElementImageDefaultSize(j)}catch(Te){if(Te.name!=="InvalidStateError")throw Te;J.requestPaint();return}const pe=Math.ceil(ye.width),se=Math.ceil(ye.height);if(pe===0||se===0)return;(q||T.__width!==pe||T.__height!==se)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,pe,se,0,n.RGBA,n.UNSIGNED_BYTE,null),T.__width=pe,T.__height=se),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,j,{width:pe,height:se}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(B.length>0){if(L&&q){const J=Fe(B[0]);t.texStorage2D(n.TEXTURE_2D,re,D,J.width,J.height)}for(let J=0,ye=B.length;J<ye;J++)K=B[J],L?Y&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,ce,ve,K):t.texImage2D(n.TEXTURE_2D,J,D,ce,ve,K);b.generateMipmaps=!1}else if(L){if(q){const J=Fe(j);t.texStorage2D(n.TEXTURE_2D,re,D,J.width,J.height)}Y&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,ve,j)}else t.texImage2D(n.TEXTURE_2D,0,D,ce,ve,j);S(b)&&b.mipmapsAutoUpdate===!0&&x(ae),de.__version=oe.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function Ct(T,b,U){if(b.image.length!==6)return;const ae=nt(T,b),te=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+U);const oe=i.get(te);if(te.version!==oe.__version||ae===!0){t.activeTexture(n.TEXTURE0+U);const de=Xe.getPrimaries(Xe.workingColorSpace),Z=b.colorSpace===Ji?null:Xe.getPrimaries(b.colorSpace),j=b.colorSpace===Ji||de===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const ce=b.isCompressedTexture||b.image[0].isCompressedTexture,ve=b.image[0]&&b.image[0].isDataTexture,D=[];for(let se=0;se<6;se++)!ce&&!ve?D[se]=w(b.image[se],!0,a.maxCubemapSize):D[se]=ve?b.image[se].image:b.image[se],D[se]=Re(b,D[se]);const K=D[0],B=s.convert(b.format,b.colorSpace),L=s.convert(b.type);let q=v(b.internalFormat,B,L,b.normalized,b.colorSpace);const Y=b.isVideoTexture!==!0,re=oe.__version===void 0||ae===!0,J=te.dataReady;let ye=M(b,K);qe(n.TEXTURE_CUBE_MAP,b);let pe;if(b.isDepthTexture){if(q=m(b.format===Fi,b.type),re)if(Y)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,q,K.width,K.height);else for(let se=0;se<6;se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,q,K.width,K.height,0,B,L,null)}else if(ce){Y&&re&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,q,K.width,K.height);for(let se=0;se<6;se++){pe=D[se].mipmaps;for(let Te=0;Te<pe.length;Te++){const Ke=pe[Te];b.format!==wi?B!==null?Y?J&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te,0,0,Ke.width,Ke.height,B,Ke.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te,q,Ke.width,Ke.height,0,Ke.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te,0,0,Ke.width,Ke.height,B,L,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te,q,Ke.width,Ke.height,0,B,L,Ke.data)}}}else{if(pe=b.mipmaps,Y&&re){pe.length>0&&ye++;const se=Fe(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,q,se.width,se.height)}for(let se=0;se<6;se++)if(ve){Y?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,D[se].width,D[se].height,B,L,D[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,q,D[se].width,D[se].height,0,B,L,D[se].data);for(let Te=0;Te<pe.length;Te++){const ht=pe[Te].image[se].image;Y?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te+1,0,0,ht.width,ht.height,B,L,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te+1,q,ht.width,ht.height,0,B,L,ht.data)}}else{Y?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,B,L,D[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,q,B,L,D[se]);for(let Te=0;Te<pe.length;Te++){const Ke=pe[Te];Y?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te+1,0,0,B,L,Ke.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te+1,q,B,L,Ke.image[se])}}}S(b)&&b.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),oe.__version=te.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function et(T,b,U,ae,te,oe){const de=s.convert(U.format,U.colorSpace),Z=s.convert(U.type),j=v(U.internalFormat,de,Z,U.normalized,U.colorSpace),ce=i.get(b),ve=i.get(U);if(ve.__renderTarget=b,!ce.__hasExternalTextures){const D=Math.max(1,b.width>>oe),K=Math.max(1,b.height>>oe);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,oe,j,D,K,b.depth,0,de,Z,null):t.texImage2D(te,oe,j,D,K,0,de,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),le(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,te,ve.__webglTexture,0,st(b)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,te,ve.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(T,b,U){if(n.bindRenderbuffer(n.RENDERBUFFER,T),b.depthBuffer){const ae=b.depthTexture,te=ae&&ae.isDepthTexture?ae.type:null,oe=m(b.stencilBuffer,te),de=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;le(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st(b),oe,b.width,b.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,st(b),oe,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,oe,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,T)}else{const ae=b.textures;for(let te=0;te<ae.length;te++){const oe=ae[te],de=s.convert(oe.format,oe.colorSpace),Z=s.convert(oe.type),j=v(oe.internalFormat,de,Z,oe.normalized,oe.colorSpace);le(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st(b),j,b.width,b.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,st(b),j,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,j,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _t(T,b,U){const ae=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=i.get(b.depthTexture);te.__renderTarget=b;const oe=ae?b.depthTexture.image[0]:b.depthTexture.image;(!te.__webglTexture||oe.width!==b.width||oe.height!==b.height)&&(oe.width=b.width,oe.height=b.height,b.depthTexture.needsUpdate=!0),ae?me(b.depthTexture,0):ue(b.depthTexture,0);const de=te.__webglTexture,Z=st(b),j=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+U:n.TEXTURE_2D,ce=b.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ui)le(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,j,de,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ce,j,de,0);else if(b.depthTexture.format===Fi)le(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,j,de,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ce,j,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(T){const b=i.get(T),U=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){const ae=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ae){const te=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ae.removeEventListener("dispose",te)};ae.addEventListener("dispose",te),b.__depthDisposeCallback=te}b.__boundDepthTexture=ae}if(T.depthTexture&&!b.__autoAllocateDepthBuffer)if(U)for(let ae=0;ae<6;ae++)_t(b.__webglFramebuffer[ae],T,ae);else T.texture.mipmaps.length>0?_t(b.__webglFramebuffer[0],T,0):_t(b.__webglFramebuffer,T,0);else if(U){b.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ae]),b.__webglDepthbuffer[ae]===void 0)b.__webglDepthbuffer[ae]=n.createRenderbuffer(),Nt(b.__webglDepthbuffer[ae],T,!1);else{const te=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=b.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,oe)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Nt(b.__webglDepthbuffer,T,!1);else{const te=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(T,b,U){const ae=i.get(T);b!==void 0&&et(ae.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&at(T)}function Bt(T){const b=T.texture,U=i.get(T),ae=i.get(b);T.addEventListener("dispose",G),k(T);const te=T.textures,oe=T.isWebGLCubeRenderTarget===!0,de=te.length>1;if(de||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=b.version,r.memory.textures++),oe){U.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){U.__webglFramebuffer[Z]=[];for(let j=0;j<b.mipmaps.length;j++)U.__webglFramebuffer[Z][j]=n.createFramebuffer()}else U.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(b.mipmaps.length>0){U.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)U.__webglFramebuffer[Z]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(de)for(let Z=0,j=te.length;Z<j;Z++){const ce=i.get(te[Z]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),r.memory.textures++)}if(T.samples>0&&le(T)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let Z=0;Z<te.length;Z++){const j=te[Z];U.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[Z]);const ce=s.convert(j.format,j.colorSpace),ve=s.convert(j.type),D=v(j.internalFormat,ce,ve,j.normalized,j.colorSpace,T.isXRRenderTarget===!0),K=st(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,D,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,U.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),Nt(U.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),qe(n.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)et(U.__webglFramebuffer[Z][j],T,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else et(U.__webglFramebuffer[Z],T,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);S(b)?x(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(de){for(let Z=0,j=te.length;Z<j;Z++){const ce=te[Z],ve=i.get(ce);let D=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(D=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,ve.__webglTexture),qe(D,ce),et(U.__webglFramebuffer,T,ce,n.COLOR_ATTACHMENT0+Z,D,0),S(ce)&&x(D)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Z=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,ae.__webglTexture),qe(Z,b),b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)et(U.__webglFramebuffer[j],T,b,n.COLOR_ATTACHMENT0,Z,j);else et(U.__webglFramebuffer,T,b,n.COLOR_ATTACHMENT0,Z,0);S(b)?x(Z):b.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&at(T)}function F(T){const b=T.textures;for(let U=0,ae=b.length;U<ae;U++){const te=b[U];if(S(te)&&te.mipmapsAutoUpdate===!0){const oe=y(T),de=i.get(te).__webglTexture;t.bindTexture(oe,de),x(oe),t.unbindTexture()}}}const Ut=[];function tt(T){if(T.samples>0){if(le(T)===!1){const b=T.textures,U=T.width,ae=T.height;let te=n.COLOR_BUFFER_BIT;const oe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(T),Z=b.length>1;if(Z)for(let ce=0;ce<b.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ce=0;ce<b.length;ce++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);const ve=i.get(b[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ve,0)}n.blitFramebuffer(0,0,U,ae,0,0,U,ae,te,n.NEAREST),l===!0&&(Ut.length=0,Ut.push(n.COLOR_ATTACHMENT0+ce),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Ut.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let ce=0;ce<b.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);const ve=i.get(b[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,ve,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){const b=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function st(T){return Math.min(a.maxSamples,T.samples)}function le(T){const b=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function gt(T){const b=r.render.frame;f.get(T)!==b&&(f.set(T,b),T.update())}function Re(T,b){const U=T.colorSpace,ae=T.format,te=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||U!==wa&&U!==Ji&&(Xe.getTransfer(U)===$e?(ae!==wi||te!==jt)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ie("WebGLTextures: Unsupported texture color space:",U)),b}function Fe(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Qe,this.resetTextureUnits=ne,this.getTextureUnits=ge,this.setTextureUnits=_e,this.setTexture2D=ue,this.setTexture2DArray=we,this.setTexture3D=Be,this.setTextureCube=me,this.rebindTextures=pt,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=et,this.useMultisampledRTT=le,this.dispose=H}function HA(n,e){function t(i,a=Ji){let s;const r=Xe.getTransfer(a);if(i===jt)return n.UNSIGNED_BYTE;if(i===wo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ic)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===kc)return n.BYTE;if(i===Fc)return n.SHORT;if(i===_a)return n.UNSIGNED_SHORT;if(i===_o)return n.INT;if(i===Mi)return n.UNSIGNED_INT;if(i===$t)return n.FLOAT;if(i===xi)return n.HALF_FLOAT;if(i===Lc)return n.ALPHA;if(i===Nc)return n.RGB;if(i===wi)return n.RGBA;if(i===Ui)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===Mo)return n.RED;if(i===xo)return n.RED_INTEGER;if(i===bn)return n.RG;if(i===yo)return n.RG_INTEGER;if(i===So)return n.RGBA_INTEGER;if(i===fs||i===us||i===ps||i===gs)if(r===$e)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===fs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===us)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ps)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===fs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===us)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ps)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rr||i===kr||i===Fr||i===Pr)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Rr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ir||i===Lr||i===Nr||i===Ur||i===Or||i===bs||i===Qr)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ir||i===Lr)return r===$e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Nr)return r===$e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ur)return s.COMPRESSED_R11_EAC;if(i===Or)return s.COMPRESSED_SIGNED_R11_EAC;if(i===bs)return s.COMPRESSED_RG11_EAC;if(i===Qr)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zr||i===Hr||i===Gr||i===Vr||i===Wr||i===Yr||i===Xr||i===Kr||i===Jr||i===qr||i===Zr||i===jr||i===$r||i===eo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===zr)return r===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hr)return r===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gr)return r===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vr)return r===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wr)return r===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yr)return r===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xr)return r===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kr)return r===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jr)return r===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qr)return r===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zr)return r===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jr)return r===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$r)return r===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===eo)return r===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===to||i===io||i===no)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===to)return r===$e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===io)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===no)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ao||i===so||i===Es||i===ro)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ao)return s.COMPRESSED_RED_RGTC1_EXT;if(i===so)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Es)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ro)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const GA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VA=`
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

}`;class WA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new td(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new yi({vertexShader:GA,fragmentShader:VA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ti(new Da(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class YA extends tn{constructor(e,t){super();const i=this;let a=null,s=1,r=null,o="local-floor",l=1,c=null,f=null,g=null,d=null,p=null,A=null;const _=typeof XRWebGLBinding<"u",u=new WA,h={},w=t.getContextAttributes();let S=null,x=null;const y=[],v=[],m=new ke;let M=null,k=null;const C=new Zt;C.viewport=new dt;const I=new Zt;I.viewport=new dt;const G=[C,I],P=new Vf;let N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ue=y[$];return ue===void 0&&(ue=new js,y[$]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function($){let ue=y[$];return ue===void 0&&(ue=new js,y[$]=ue),ue.getGripSpace()},this.getHand=function($){let ue=y[$];return ue===void 0&&(ue=new js,y[$]=ue),ue.getHandSpace()};function ee($){const ue=v.indexOf($.inputSource);if(ue===-1)return;const we=y[ue];we!==void 0&&(we.update($.inputSource,$.frame,c||r),we.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){a.removeEventListener("select",ee),a.removeEventListener("selectstart",ee),a.removeEventListener("selectend",ee),a.removeEventListener("squeeze",ee),a.removeEventListener("squeezestart",ee),a.removeEventListener("squeezeend",ee),a.removeEventListener("end",V),a.removeEventListener("inputsourceschange",ie);for(let $=0;$<y.length;$++){const ue=v[$];ue!==null&&(v[$]=null,y[$].disconnect(ue))}N=null,H=null,u.reset();for(const $ in h)delete h[$];if(e.setRenderTarget(S),p=null,d=null,g=null,a=null,x=null,Qe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(m.width,m.height,!1),k!==null){const $=k.camera;$.fov=k.fov,$.zoom=k.zoom,$.updateProjectionMatrix(),k=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return g===null&&_&&(g=new XRWebGLBinding(a,t)),g},this.getFrame=function(){return A},this.getSession=function(){return a},this.setSession=async function($){if(a=$,a!==null){if(S=e.getRenderTarget(),a.addEventListener("select",ee),a.addEventListener("selectstart",ee),a.addEventListener("selectend",ee),a.addEventListener("squeeze",ee),a.addEventListener("squeezestart",ee),a.addEventListener("squeezeend",ee),a.addEventListener("end",V),a.addEventListener("inputsourceschange",ie),w.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Be=null,me=null;w.depth&&(me=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=w.stencil?Fi:Ui,Be=w.stencil?Yn:Mi);const Ue={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};g=this.getBinding(),d=g.createProjectionLayer(Ue),a.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new vi(d.textureWidth,d.textureHeight,{format:wi,type:jt,depthTexture:new Xn(d.textureWidth,d.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const we={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(a,t,we),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new vi(p.framebufferWidth,p.framebufferHeight,{format:wi,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),Qe.setContext(a),Qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function ie($){for(let ue=0;ue<$.removed.length;ue++){const we=$.removed[ue],Be=v.indexOf(we);Be>=0&&(v[Be]=null,y[Be].disconnect(we))}for(let ue=0;ue<$.added.length;ue++){const we=$.added[ue];let Be=v.indexOf(we);if(Be===-1){for(let Ue=0;Ue<y.length;Ue++)if(Ue>=v.length){v.push(we),Be=Ue;break}else if(v[Ue]===null){v[Ue]=we,Be=Ue;break}if(Be===-1)break}const me=y[Be];me&&me.connect(we)}}function X($,ue){ue===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ue.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(a===null)return;let ue=$.near,we=$.far;u.texture!==null&&(u.depthNear>0&&(ue=u.depthNear),u.depthFar>0&&(we=u.depthFar)),P.near=I.near=C.near=ue,P.far=I.far=C.far=we,(N!==P.near||H!==P.far)&&(a.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,H=P.far),P.layers.mask=$.layers.mask|6,C.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;const Be=$.parent,me=P.cameras;X(P,Be);for(let Ue=0;Ue<me.length;Ue++)X(me[Ue],Be);P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse),k===null&&$.isPerspectiveCamera&&(k={camera:$,fov:$.fov,zoom:$.zoom}),ne($,P,Be)};function ne($,ue,we){we===null?$.matrix.copy(ue.matrixWorld):($.matrix.copy(we.matrixWorld),$.matrix.invert(),$.matrix.multiply(ue.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ue.projectionMatrix),$.projectionMatrixInverse.copy(ue.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=va*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(P)},this.getCameraTexture=function($){return h[$]};let ge=null;function _e($,ue){if(f=ue.getViewerPose(c||r),A=ue,f!==null){const we=f.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Be=!1;we.length!==P.cameras.length&&(P.cameras.length=0,Be=!0);for(let De=0;De<we.length;De++){const qe=we[De];let nt=null;if(p!==null)nt=p.getViewport(qe);else{const Et=g.getViewSubImage(d,qe);nt=Et.viewport,De===0&&(e.setRenderTargetTextures(x,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(x))}let Ne=G[De];Ne===void 0&&(Ne=new Zt,Ne.layers.enable(De),Ne.viewport=new dt,G[De]=Ne),Ne.matrix.fromArray(qe.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(qe.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(nt.x,nt.y,nt.width,nt.height),De===0&&(P.matrix.copy(Ne.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Be===!0&&P.cameras.push(Ne)}const me=a.enabledFeatures;if(me&&me.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&_){g=i.getBinding();const De=g.getDepthInformation(we[0]);De&&De.isValid&&De.texture&&u.init(De,a.renderState)}if(me&&me.includes("camera-access")&&_){e.state.unbindTexture(),g=i.getBinding();for(let De=0;De<we.length;De++){const qe=we[De].camera;if(qe){let nt=h[qe];nt||(nt=new td,h[qe]=nt);const Ne=g.getCameraImage(qe);nt.sourceTexture=Ne}}}}for(let we=0;we<y.length;we++){const Be=v[we],me=y[we];Be!==null&&me!==void 0&&me.update(Be,ue,c||r)}ge&&ge($,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),A=null}const Qe=new od;Qe.setAnimationLoop(_e),this.setAnimationLoop=function($){ge=$},this.dispose=function(){}}}const XA=new ut,bd=new Oe;bd.set(-1,0,0,0,1,0,0,0,1);function KA(n,e){function t(u,h){u.matrixAutoUpdate===!0&&u.updateMatrix(),h.value.copy(u.matrix)}function i(u,h){h.color.getRGB(u.fogColor.value,id(n)),h.isFog?(u.fogNear.value=h.near,u.fogFar.value=h.far):h.isFogExp2&&(u.fogDensity.value=h.density)}function a(u,h,w,S,x){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(u,h):h.isMeshLambertMaterial?(s(u,h),h.envMap&&(u.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(u,h),g(u,h)):h.isMeshPhongMaterial?(s(u,h),f(u,h),h.envMap&&(u.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(u,h),d(u,h),h.isMeshPhysicalMaterial&&p(u,h,x)):h.isMeshMatcapMaterial?(s(u,h),A(u,h)):h.isMeshDepthMaterial?s(u,h):h.isMeshDistanceMaterial?(s(u,h),_(u,h)):h.isMeshNormalMaterial?s(u,h):h.isLineBasicMaterial?(r(u,h),h.isLineDashedMaterial&&o(u,h)):h.isPointsMaterial?l(u,h,w,S):h.isSpriteMaterial?c(u,h):h.isShadowMaterial?(u.color.value.copy(h.color),u.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(u,h){u.opacity.value=h.opacity,h.color&&u.diffuse.value.copy(h.color),h.emissive&&u.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(u.map.value=h.map,t(h.map,u.mapTransform)),h.alphaMap&&(u.alphaMap.value=h.alphaMap,t(h.alphaMap,u.alphaMapTransform)),h.bumpMap&&(u.bumpMap.value=h.bumpMap,t(h.bumpMap,u.bumpMapTransform),u.bumpScale.value=h.bumpScale,h.side===zt&&(u.bumpScale.value*=-1)),h.normalMap&&(u.normalMap.value=h.normalMap,t(h.normalMap,u.normalMapTransform),u.normalScale.value.copy(h.normalScale),h.side===zt&&u.normalScale.value.negate()),h.displacementMap&&(u.displacementMap.value=h.displacementMap,t(h.displacementMap,u.displacementMapTransform),u.displacementScale.value=h.displacementScale,u.displacementBias.value=h.displacementBias),h.emissiveMap&&(u.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,u.emissiveMapTransform)),h.specularMap&&(u.specularMap.value=h.specularMap,t(h.specularMap,u.specularMapTransform)),h.alphaTest>0&&(u.alphaTest.value=h.alphaTest);const w=e.get(h),S=w.envMap,x=w.envMapRotation;S&&(u.envMap.value=S,u.envMapRotation.value.setFromMatrix4(XA.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(bd),u.reflectivity.value=h.reflectivity,u.ior.value=h.ior,u.refractionRatio.value=h.refractionRatio),h.lightMap&&(u.lightMap.value=h.lightMap,u.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,u.lightMapTransform)),h.aoMap&&(u.aoMap.value=h.aoMap,u.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,u.aoMapTransform))}function r(u,h){u.diffuse.value.copy(h.color),u.opacity.value=h.opacity,h.map&&(u.map.value=h.map,t(h.map,u.mapTransform))}function o(u,h){u.dashSize.value=h.dashSize,u.totalSize.value=h.dashSize+h.gapSize,u.scale.value=h.scale}function l(u,h,w,S){u.diffuse.value.copy(h.color),u.opacity.value=h.opacity,u.size.value=h.size*w,u.scale.value=S*.5,h.map&&(u.map.value=h.map,t(h.map,u.uvTransform)),h.alphaMap&&(u.alphaMap.value=h.alphaMap,t(h.alphaMap,u.alphaMapTransform)),h.alphaTest>0&&(u.alphaTest.value=h.alphaTest)}function c(u,h){u.diffuse.value.copy(h.color),u.opacity.value=h.opacity,u.rotation.value=h.rotation,h.map&&(u.map.value=h.map,t(h.map,u.mapTransform)),h.alphaMap&&(u.alphaMap.value=h.alphaMap,t(h.alphaMap,u.alphaMapTransform)),h.alphaTest>0&&(u.alphaTest.value=h.alphaTest)}function f(u,h){u.specular.value.copy(h.specular),u.shininess.value=Math.max(h.shininess,1e-4)}function g(u,h){h.gradientMap&&(u.gradientMap.value=h.gradientMap)}function d(u,h){u.metalness.value=h.metalness,h.metalnessMap&&(u.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,u.metalnessMapTransform)),u.roughness.value=h.roughness,h.roughnessMap&&(u.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,u.roughnessMapTransform)),h.envMap&&(u.envMapIntensity.value=h.envMapIntensity)}function p(u,h,w){u.ior.value=h.ior,h.diffuseRoughness>0&&(u.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),h.sheen>0&&(u.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),u.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(u.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,u.sheenColorMapTransform)),h.sheenRoughnessMap&&(u.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,u.sheenRoughnessMapTransform))),h.clearcoat>0&&(u.clearcoat.value=h.clearcoat,u.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(u.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,u.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(u.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===zt&&u.clearcoatNormalScale.value.negate())),h.dispersion>0&&(u.dispersion.value=h.dispersion),h.retroreflectivity>0&&(u.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(u.iridescence.value=h.iridescence,u.iridescenceIOR.value=h.iridescenceIOR,u.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(u.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,u.iridescenceMapTransform)),h.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),h.transmission>0&&(u.transmission.value=h.transmission,u.transmissionSamplerMap.value=w.texture,u.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(u.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,u.transmissionMapTransform)),u.thickness.value=h.thickness,h.thicknessMap&&(u.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=h.attenuationDistance,u.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(u.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(u.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=h.specularIntensity,u.specularColor.value.copy(h.specularColor),h.specularColorMap&&(u.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,u.specularColorMapTransform)),h.specularIntensityMap&&(u.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,u.specularIntensityMapTransform))}function A(u,h){h.matcap&&(u.matcap.value=h.matcap)}function _(u,h){const w=e.get(h).light;u.referencePosition.value.setFromMatrixPosition(w.matrixWorld),u.nearDistance.value=w.shadow.camera.near,u.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function JA(n,e,t,i){let a={},s={};function r(w,S){const x=S.program;i.uniformBlockBinding(w,x,a[w.id])}function o(w,S){let x=a[w.id];x===void 0&&(A(w),x=l(w),a[w.id]=x,w.addEventListener("dispose",u));const y=S.program;i.updateUBOMapping(w,y);const v=e.render.frame;s[w.id]!==v&&(c(w),s[w.id]=v)}function l(w){const S=n.createBuffer(),x=w.__size,y=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,x,y),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(w){const S=a[w.id],x=w.uniforms,y=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let v=0,m=x.length;v<m;v++){const M=x[v];if(Array.isArray(M))for(let k=0,C=M.length;k<C;k++)f(M[k],v,k,y);else f(M,v,0,y)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,S,x,y){if(d(w,S,x,y)===!0){const v=w.__offset,m=w.value;if(Array.isArray(m)){let M=0;for(let k=0;k<m.length;k++){const C=m[k],I=_(C,!0);g(C,w.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else g(m,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,w.__data)}}function g(w,S,x){typeof w=="number"||typeof w=="boolean"?S[x]=w:w.isMatrix3?(S[x]=w.elements[0],S[x+1]=w.elements[1],S[x+2]=w.elements[2],S[x+3]=0,S[x+4]=w.elements[3],S[x+5]=w.elements[4],S[x+6]=w.elements[5],S[x+7]=0,S[x+8]=w.elements[6],S[x+9]=w.elements[7],S[x+10]=w.elements[8],S[x+11]=0):ArrayBuffer.isView(w)?S.set(w.subarray(0,S.length-x),x):w.toArray(S,x)}function d(w,S,x,y){const v=w.value,m=S+"_"+x;if(Array.isArray(v)){y[m]===void 0&&(y[m]=[]);const M=y[m];let k=!1;for(let C=0;C<v.length;C++)p(v[C],M,C)===!0&&(k=!0);return k}return p(v,y,m)}function p(w,S,x){if(S[x]===void 0)return typeof w=="number"||typeof w=="boolean"?S[x]=w:ArrayBuffer.isView(w)?S[x]=w.slice():S[x]=w.clone(),!0;{const y=S[x];if(typeof w=="number"||typeof w=="boolean"){if(y!==w)return S[x]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(y.equals(w)===!1)return y.copy(w),!0}}return!1}function A(w){const S=w.uniforms;let x=0;const y=16;for(let m=0,M=S.length;m<M;m++){const k=Array.isArray(S[m])?S[m]:[S[m]];for(let C=0,I=k.length;C<I;C++){const G=k[C],P=Array.isArray(G.value)?G.value:[G.value],N=Array.isArray(S[m])||Array.isArray(G.value);let H=x;for(let V=0,ie=P.length;V<ie;V++){const X=P[V],ne=_(X,N),ge=x%y,_e=ge%ne.boundary,Qe=ge+_e;x+=_e,Qe!==0&&y-Qe<ne.storage&&(x+=y-Qe),V===0&&(H=x),x+=ne.storage}const ee=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new ee((x-H)/Float32Array.BYTES_PER_ELEMENT),G.__offset=H}}const v=x%y;return v>0&&(x+=y-v),w.__size=x,w.__cache={},this}function _(w,S){const x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=16,x.storage=48):w.isMatrix4?(x.boundary=16,x.storage=64):w.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(x.boundary=16,x.storage=w.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",w),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function u(w){const S=w.target;S.removeEventListener("dispose",u),n.deleteBuffer(a[S.id]),delete a[S.id],delete s[S.id]}function h(){for(const w in a)n.deleteBuffer(a[w]);a={},s={}}return{bind:r,update:o,dispose:h}}const qA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let bi=null;function ZA(){return bi===null&&(bi=new jc(qA,16,16,bn,xi),bi.name="DFG_LUT",bi.minFilter=Vt,bi.magFilter=Vt,bi.wrapS=Pi,bi.wrapT=Pi,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}class Ed{constructor(e={}){const{canvas:t=Ph(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:d=!1,outputBufferType:p=jt}=e;this.isWebGLRenderer=!0;let A;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=i.getContextAttributes().alpha}else A=r;const _=p,u=new Set([So,yo,xo]),h=new Set([jt,Mi,_a,Yn,wo,vo]),w=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]};let y=null,v=null;const m=[],M=[];let k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let I=!1,G=null,P=null,N=null,H=null;this._outputColorSpace=Xt;let ee=0,V=0,ie=null,X=-1,ne=null;const ge=new dt,_e=new dt;let Qe=null;const $=new We(0);let ue=0,we=t.width,Be=t.height,me=1,Ue=null,ot=null;const De=new dt(0,0,we,Be),qe=new dt(0,0,we,Be);let nt=!1;const Ne=new ys,Et=new Ro;let lt=!1,Ct=!1;const et=new ut,Nt=new Q,_t=new dt,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pt=!1;function Bt(){return ie===null?me:1}let F=i;function Ut(E,R){return t.getContext(E,R)}let tt,st,le,gt,Re,Fe,T,b,U,ae,te,oe,de,Z,j,ce,ve,D,K,B,L,q,Y;try{const E={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Eo}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",se,!1),F===null){const R="webgl2";if(F=Ut(R,E),F===null)throw Ut(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(E){throw t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Ie("WebGLRenderer: "+E.message),E}function re(){tt=new tm(F),tt.init(),L=new HA(F,tt),st=new Vg(F,tt,e,L),le=new QA(F,tt),st.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),P=F.createFramebuffer(),N=F.createFramebuffer(),H=F.createFramebuffer(),gt=new am(F),Re=new SA,Fe=new zA(F,tt,le,Re,st,L,gt),T=new em(C),b=new iu(F),q=new Hg(F,b),U=new im(F,b,gt,q),ae=new rm(F,U,b,q,gt),D=new sm(F,st,Fe),j=new Wg(Re),te=new yA(C,T,tt,st,q,j),oe=new KA(C,Re),de=new CA,Z=new PA(tt),ve=new zg(C,T,le,ae,A,l),ce=new OA(C,ae,st),Y=new JA(F,gt,st,le),K=new Gg(F,tt,gt),B=new nm(F,tt,gt),gt.programs=te.programs,C.capabilities=st,C.extensions=tt,C.properties=Re,C.renderLists=de,C.shadowMap=ce,C.state=le,C.info=gt}_!==jt&&(k=new lm(_,t.width,t.height,o,a,s));const J=new YA(C,F);this.xr=J,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=tt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=tt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(E){E===void 0||E===me||(me=E,this.setSize(we,Be,!1))},this.getSize=function(E){return E.set(we,Be)},this.setSize=function(E,R,W=!0){if(J.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}we=E,Be=R,t.width=Math.floor(E*me),t.height=Math.floor(R*me),W===!0&&(t.style.width=E+"px",t.style.height=R+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,E,R)},this.getDrawingBufferSize=function(E){return E.set(we*me,Be*me).floor()},this.setDrawingBufferSize=function(E,R,W){we=E,Be=R,me=W,t.width=Math.floor(E*W),t.height=Math.floor(R*W),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,E,R)},this.setEffects=function(E){if(_===jt){Ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let R=0;R<E.length;R++)if(E[R].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ge)},this.getViewport=function(E){return E.copy(De)},this.setViewport=function(E,R,W,O){E.isVector4?De.set(E.x,E.y,E.z,E.w):De.set(E,R,W,O),le.viewport(ge.copy(De).multiplyScalar(Bt()).round())},this.getScissor=function(E){return E.copy(qe)},this.setScissor=function(E,R,W,O){E.isVector4?qe.set(E.x,E.y,E.z,E.w):qe.set(E,R,W,O),le.scissor(_e.copy(qe).multiplyScalar(Bt()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(E){le.setScissorTest(nt=E)},this.setOpaqueSort=function(E){Ue=E},this.setTransparentSort=function(E){ot=E},this.getClearColor=function(E){return E.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(E=!0,R=!0,W=!0){let O=0;if(E){let z=!1;if(ie!==null){const he=ie.texture.format;z=u.has(he)}if(z){const he=ie.texture.type,Me=h.has(he),fe=ve.getClearColor(),be=ve.getClearAlpha(),Ce=fe.r,Pe=fe.g,Ye=fe.b;Me?(w[0]=Ce,w[1]=Pe,w[2]=Ye,w[3]=be,F.clearBufferuiv(F.COLOR,0,w)):(S[0]=Ce,S[1]=Pe,S[2]=Ye,S[3]=be,F.clearBufferiv(F.COLOR,0,S))}else O|=F.COLOR_BUFFER_BIT}R&&(O|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(O|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&F.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),G=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",se,!1),k!==null&&k.dispose(),ve.dispose(),de.dispose(),Z.dispose(),Fe.dispose(),Re.dispose(),T.dispose(),ae.dispose(),U.dispose(),q.dispose(),Y.dispose(),te.dispose(),J.dispose(),J.removeEventListener("sessionstart",zi),J.removeEventListener("sessionend",sn),pi.stop()};function ye(E){E.preventDefault(),dl("WebGLRenderer: Context Lost."),I=!0}function pe(){dl("WebGLRenderer: Context Restored."),I=!1;const E=gt.autoReset,R=ce.enabled,W=ce.autoUpdate,O=ce.needsUpdate,z=ce.type;re(),gt.autoReset=E,ce.enabled=R,ce.autoUpdate=W,ce.needsUpdate=O,ce.type=z}function se(E){Ie("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Te(E){const R=E.target;R.removeEventListener("dispose",Te),Ke(R)}function Ke(E){ht(E),Re.remove(E)}function ht(E){const R=Re.get(E).programs;R!==void 0&&(R.forEach(function(W){te.releaseProgram(W)}),(E.isShaderMaterial||E.isNodeMaterial)&&te.releaseShaderCache(E))}this.renderBufferDirect=function(E,R,W,O,z,he){R===null&&(R=at);const Me=z.isMesh&&z.matrixWorld.determinantAffine()<0,fe=Mn(E,R,W,O,z);le.setMaterial(O,Me);let be=W.index,Ce=1;if(O.wireframe===!0){if(be=U.getWireframeAttribute(W),be===void 0)return;Ce=2}const Pe=W.drawRange,Ye=W.attributes.position;let Se=Pe.start*Ce,Ve=(Pe.start+Pe.count)*Ce;he!==null&&(Se=Math.max(Se,he.start*Ce),Ve=Math.min(Ve,(he.start+he.count)*Ce)),be!==null?(Se=Math.max(Se,0),Ve=Math.min(Ve,be.count)):Ye!=null&&(Se=Math.max(Se,0),Ve=Math.min(Ve,Ye.count));const mt=Ve-Se;if(mt<0||mt===1/0)return;q.setup(z,O,fe,W,be);let ct,rt=K;if(be!==null&&(ct=b.get(be),rt=B,rt.setIndex(ct)),z.isMesh)O.wireframe===!0?(le.setLineWidth(O.wireframeLinewidth*Bt()),rt.setMode(F.LINES)):rt.setMode(F.TRIANGLES);else if(z.isLine){let kt=O.linewidth;kt===void 0&&(kt=1),le.setLineWidth(kt*Bt()),z.isLineSegments?rt.setMode(F.LINES):z.isLineLoop?rt.setMode(F.LINE_LOOP):rt.setMode(F.LINE_STRIP)}else z.isPoints?rt.setMode(F.POINTS):z.isSprite&&rt.setMode(F.TRIANGLES);if(z.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))rt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const kt=z._multiDrawStarts,xe=z._multiDrawCounts,Ot=z._multiDrawCount,Ze=be?b.get(be).bytesPerElement:1,on=Re.get(O).currentProgram.getUniforms();for(let Ft=0;Ft<Ot;Ft++)on.setValue(F,"_gl_DrawID",Ft),rt.render(kt[Ft]/Ze,xe[Ft])}else if(z.isInstancedMesh)rt.renderInstances(Se,mt,z.count);else if(W.isInstancedBufferGeometry){const kt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,xe=Math.min(W.instanceCount,kt);rt.renderInstances(Se,mt,xe)}else rt.render(Se,mt)};function Ht(E,R,W,O){G!==null&&E.isNodeMaterial&&G.setObject(O,E),lt===!0&&j.setState(E,W,!1),E.transparent===!0&&E.side===li&&E.forceSinglePass===!1?(E.side=zt,E.needsUpdate=!0,Si(E,R,O),E.side=mn,E.needsUpdate=!0,Si(E,R,O),E.side=li):Si(E,R,O)}this.compile=function(E,R,W=null){W===null&&(W=E),G!==null&&G.renderStart(E,R,W),v=Z.get(W),v.init(R),M.push(v),W.traverseVisible(function(z){z.isLight&&z.layers.test(R.layers)&&(v.pushLight(z),z.castShadow&&v.pushShadow(z))}),E!==W&&E.traverseVisible(function(z){z.isLight&&z.layers.test(R.layers)&&(v.pushLight(z),z.castShadow&&v.pushShadow(z))}),v.setupLights(),G!==null&&G.updateLights(v.state.lightsArray),Ct=this.localClippingEnabled,lt=j.init(this.clippingPlanes,Ct),lt===!0&&j.setGlobalState(this.clippingPlanes,R),G!==null&&ce.render(v.state.shadowsArray,W,R);const O=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const he=z.material;if(he)if(Array.isArray(he))for(let Me=0;Me<he.length;Me++){const fe=he[Me];Ht(fe,W,R,z),O.add(fe)}else Ht(he,W,R,z),O.add(he)}),v=M.pop(),G!==null&&G.renderEnd(),O},this.compileAsync=function(E,R,W=null){const O=this.compile(E,R,W);return new Promise(z=>{function he(){if(O.forEach(function(Me){const be=Re.get(Me).currentProgram;(be===void 0||be.isReady())&&O.delete(Me)}),O.size===0){z(E);return}setTimeout(he,10)}tt.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Jt=null;function Qi(E){Jt&&Jt(E)}function zi(){pi.stop()}function sn(){pi.start()}const pi=new od;pi.setAnimationLoop(Qi),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(E){Jt=E,J.setAnimationLoop(E),E===null?pi.stop():pi.start()},J.addEventListener("sessionstart",zi),J.addEventListener("sessionend",sn),this.render=function(E,R){if(R!==void 0&&R.isCamera!==!0){Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;G!==null&&G.renderStart(E,R);const W=J.enabled===!0&&J.isPresenting===!0,O=k!==null&&(ie===null||W)&&k.begin(C,ie);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(R),R=J.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,R,ie),v=Z.get(E,M.length),v.init(R),v.state.textureUnits=Fe.getTextureUnits(),M.push(v),et.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?Et.setFromArrayCamera(R):Ne.setFromProjectionMatrix(et,ci,R.reversedDepth),Ct=this.localClippingEnabled,lt=j.init(this.clippingPlanes,Ct),y=de.get(E,m.length),y.init(),m.push(y),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){const Me=C.xr.getDepthSensingMesh();Me!==null&&wn(Me,R,-1/0,C.sortObjects)}wn(E,R,0,C.sortObjects),y.finish(),G!==null&&G.updateLights(v.state.lightsArray),C.sortObjects===!0&&y.sort(Ue,ot),pt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,pt&&ve.addToRenderList(y,E),this.info.autoReset===!0&&this.info.reset(),lt===!0&&j.beginShadows();const z=v.state.shadowsArray;if(ce.render(z,E,R),lt===!0&&j.endShadows(),(O&&k.hasRenderPass())===!1){const Me=y.opaque,fe=y.transmissive;if(v.setupLights(),R.isArrayCamera){const be=R.cameras;if(fe.length>0)for(let Ce=0,Pe=be.length;Ce<Pe;Ce++){const Ye=be[Ce];ta(Me,fe,E,Ye)}pt&&ve.render(E);for(let Ce=0,Pe=be.length;Ce<Pe;Ce++){const Ye=be[Ce];ea(y,E,Ye,Ye.viewport)}}else fe.length>0&&ta(Me,fe,E,R),pt&&ve.render(E),ea(y,E,R)}ie!==null&&V===0&&(Fe.updateMultisampleRenderTarget(ie),Fe.updateRenderTargetMipmap(ie)),O&&k.end(C),E.isScene===!0&&E.onAfterRender(C,E,R),q.resetDefaultState(),X=-1,ne=null,M.pop(),M.length>0?(v=M[M.length-1],Fe.setTextureUnits(v.state.textureUnits),lt===!0&&j.setGlobalState(C.clippingPlanes,v.state.camera)):v=null,m.pop(),m.length>0?y=m[m.length-1]:y=null,G!==null&&G.renderEnd()};function wn(E,R,W,O){if(E.visible===!1)return;if(E.layers.test(R.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(R);else if(E.isLight)v.pushLight(E),E.castShadow&&v.pushShadow(E);else if(E.isSprite){const Me=R.isArrayCamera?Et:Ne;if(!E.frustumCulled||E.intersectsFrustum(Me)){O&&_t.setFromMatrixPosition(E.matrixWorld).applyMatrix4(et);const fe=ae.update(E),be=E.material;be.visible&&y.push(E,fe,be,W,_t.z,null,R)}}else if(E.isMesh||E.isLine||E.isPoints){const Me=R.isArrayCamera?Et:Ne;if(!E.frustumCulled||E.intersectsFrustum(Me)){const fe=ae.update(E),be=E.material;if(O&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),_t.copy(E.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),_t.copy(fe.boundingSphere.center)),_t.applyMatrix4(E.matrixWorld).applyMatrix4(et)),Array.isArray(be)){const Ce=fe.groups;for(let Pe=0,Ye=Ce.length;Pe<Ye;Pe++){const Se=Ce[Pe],Ve=be[Se.materialIndex];Ve&&Ve.visible&&y.push(E,fe,Ve,W,_t.z,Se,R)}}else be.visible&&y.push(E,fe,be,W,_t.z,null,R)}}}const he=E.children;for(let Me=0,fe=he.length;Me<fe;Me++)wn(he[Me],R,W,O)}function ea(E,R,W,O){const{opaque:z,transmissive:he,transparent:Me}=E;v.setupLightsView(W),lt===!0&&j.setGlobalState(C.clippingPlanes,W),O&&le.viewport(ge.copy(O)),z.length>0&&rn(z,R,W),he.length>0&&rn(he,R,W),Me.length>0&&rn(Me,R,W),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function ta(E,R,W,O){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[O.id]===void 0){const Se=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[O.id]=new vi(1,1,{generateMipmaps:!0,type:Se?xi:jt,minFilter:Wn,samples:Math.max(4,st.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}const he=v.state.transmissionRenderTarget[O.id],Me=O.viewport||ge;he.setSize(Me.z*C.transmissionResolutionScale,Me.w*C.transmissionResolutionScale);const fe=C.getRenderTarget(),be=C.getActiveCubeFace(),Ce=C.getActiveMipmapLevel();C.setRenderTarget(he),C.getClearColor($),ue=C.getClearAlpha(),ue<1&&C.setClearColor(16777215,.5),C.clear(),pt&&ve.render(W);const Pe=C.toneMapping;C.toneMapping=Li;const Ye=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),v.setupLightsView(O),lt===!0&&j.setGlobalState(C.clippingPlanes,O),rn(E,W,O),Fe.updateMultisampleRenderTarget(he),Fe.updateRenderTargetMipmap(he),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Ve=0,mt=R.length;Ve<mt;Ve++){const ct=R[Ve],{object:rt,geometry:kt,material:xe,group:Ot}=ct;if(xe.side===li&&rt.layers.test(O.layers)){const Ze=xe.side;xe.side=zt,xe.needsUpdate=!0,vn(rt,W,O,kt,xe,Ot),xe.side=Ze,xe.needsUpdate=!0,Se=!0}}Se===!0&&(Fe.updateMultisampleRenderTarget(he),Fe.updateRenderTargetMipmap(he))}C.setRenderTarget(fe,be,Ce),C.setClearColor($,ue),Ye!==void 0&&(O.viewport=Ye),C.toneMapping=Pe}function rn(E,R,W){const O=R.isScene===!0?R.overrideMaterial:null;for(let z=0,he=E.length;z<he;z++){const Me=E[z],{object:fe,geometry:be,group:Ce}=Me;let Pe=Me.material;Pe.allowOverride===!0&&O!==null&&(Pe=O),fe.layers.test(W.layers)&&vn(fe,R,W,be,Pe,Ce)}}function vn(E,R,W,O,z,he){G!==null&&z.isNodeMaterial&&G.setObject(E,z),E.onBeforeRender(C,R,W,O,z,he),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(C,R,W,O,E,he),z.transparent===!0&&z.side===li&&z.forceSinglePass===!1?(z.side=zt,z.needsUpdate=!0,C.renderBufferDirect(W,R,O,z,E,he),z.side=mn,z.needsUpdate=!0,C.renderBufferDirect(W,R,O,z,E,he),z.side=li):C.renderBufferDirect(W,R,O,z,E,he),E.onAfterRender(C,R,W,O,z,he)}function Hi(E){let R=0;for(const W of E)W.texture!==null&&R++;return R}function Si(E,R,W){R.isScene!==!0&&(R=at);const O=Re.get(E),z=v.state.lights,he=v.state.shadowsArray,Me=z.state.version,fe=te.getParameters(E,z.state,he,R,W,v.state.lightProbeGridArray),be=te.getProgramCacheKey(fe);let Ce=O.programs;O.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?R.environment:null,O.fog=R.fog;const Pe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;O.envMap=T.get(E.envMap||O.environment,Pe),O.envMapRotation=O.environment!==null&&E.envMap===null?R.environmentRotation:E.envMapRotation,Ce===void 0&&(E.addEventListener("dispose",Te),Ce=new Map,O.programs=Ce,O.programVariants=new Map);let Ye=Ce.get(be);if(Ye!==void 0){if(O.currentProgram===Ye&&O.lightsStateVersion===Me)return ia(E,fe),Ye}else fe.uniforms=te.getUniforms(E),G!==null&&E.isNodeMaterial&&G.build(E,W,fe),E.onBeforeCompile(fe,C),Ye=te.acquireProgram(fe,be),Ce.set(be,Ye),O.uniforms=fe.uniforms;const Se=O.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Se.clippingPlanes=j.uniform),ia(E,fe),O.needsLights=Kd(E),O.lightsStateVersion=Me,O.needsLights&&(Se.ambientLightColor.value=z.state.ambient,Se.sunLights.value=z.state.sun,Se.sunLightShadows.value=z.state.sunShadow,Se.directionalLights.value=z.state.directional,Se.directionalLightShadows.value=z.state.directionalShadow,Se.spotLights.value=z.state.spot,Se.spotLightShadows.value=z.state.spotShadow,Se.rectAreaLights.value=z.state.rectArea,Se.ltc_1.value=z.state.rectAreaLTC1,Se.ltc_2.value=z.state.rectAreaLTC2,Se.pointLights.value=z.state.point,Se.pointLightShadows.value=z.state.pointShadow,Se.hemisphereLights.value=z.state.hemi,Se.sunShadowMatrix.value=z.state.sunShadowMatrix,Se.sunShadowCascade.value=z.state.sunShadowCascade,Se.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Se.spotLightMatrix.value=z.state.spotLightMatrix,Se.spotLightMap.value=z.state.spotLightMap,Se.pointShadowMatrix.value=z.state.pointShadowMatrix),O.numLightProbeGrids=Hi(v.state.lightProbeGridArray),O.currentProgram=Ye,O.uniformsList=null,Ye}function zs(E,R,W,O,z){const he=Re.get(E),Me=he.currentProgram.id+","+O+","+z;let fe=he.programVariants.get(Me);return fe===void 0?(fe=Si(E,R,W),he.programVariants.set(Me,fe)):(he.currentProgram=fe,he.uniformsList=null,he.outputColorSpace=O,he.toneMapping=z),fe}function Fa(E){if(E.uniformsList===null){const R=E.currentProgram.getUniforms();E.uniformsList=ms.seqWithValue(R.seq,E.uniforms)}return E.uniformsList}function ia(E,R){const W=Re.get(E);W.outputColorSpace=R.outputColorSpace,W.batching=R.batching,W.batchingColor=R.batchingColor,W.instancing=R.instancing,W.instancingColor=R.instancingColor,W.instancingMorph=R.instancingMorph,W.skinning=R.skinning,W.morphTargets=R.morphTargets,W.morphNormals=R.morphNormals,W.morphColors=R.morphColors,W.morphTargetsCount=R.morphTargetsCount,W.numClippingPlanes=R.numClippingPlanes,W.numIntersection=R.numClipIntersection,W.vertexAlphas=R.vertexAlphas,W.vertexTangents=R.vertexTangents,W.toneMapping=R.toneMapping}function Mn(E,R,W,O,z){R.isScene!==!0&&(R=at),Fe.resetTextureUnits();const he=R.fog,Me=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?R.environment:null,fe=ie===null?C.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Xe.workingColorSpace,be=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ce=T.get(O.envMap||Me,be),Pe=O.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ye=!!W.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Se=!!W.morphAttributes.position,Ve=!!W.morphAttributes.normal,mt=!!W.morphAttributes.color;let ct=Li;O.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ct=C.toneMapping);const rt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,kt=rt!==void 0?rt.length:0,xe=Re.get(O),Ot=v.state.lights;if(lt===!0&&(Ct===!0||E!==ne)){const ft=E===ne&&O.id===X;j.setState(O,E,ft)}let Ze=!1,on=!1;O.version===xe.__version?xe.needsLights&&xe.lightsStateVersion!==Ot.state.version||z.isBatchedMesh&&xe.batching===!1||!z.isBatchedMesh&&xe.batching===!0||z.isBatchedMesh&&xe.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&xe.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&xe.instancing===!1||!z.isInstancedMesh&&xe.instancing===!0||z.isSkinnedMesh&&xe.skinning===!1||!z.isSkinnedMesh&&xe.skinning===!0||z.isInstancedMesh&&xe.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&xe.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&xe.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&xe.instancingMorph===!1&&z.morphTexture!==null||xe.envMap!==Ce||O.fog===!0&&xe.fog!==he||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==j.numPlanes||xe.numIntersection!==j.numIntersection)||xe.vertexAlphas!==Pe||xe.vertexTangents!==Ye||xe.morphTargets!==Se||xe.morphNormals!==Ve||xe.morphColors!==mt||xe.morphTargetsCount!==kt||xe.numLightProbeGrids!==Hi(v.state.lightProbeGridArray)?Ze=!0:(xe.outputColorSpace!==fe||xe.toneMapping!==ct)&&(on=!0):(Ze=!0,xe.__version=O.version);let Ft=xe.currentProgram;(Ze===!0||on===!0)&&(Ft=on===!0?zs(O,R,z,fe,ct):Si(O,R,z),G&&O.isNodeMaterial&&G.onUpdateProgram(O,Ft,xe));let Pa=!1,Gi=!1,ln=!1;const Je=Ft.getUniforms(),Dt=xe.uniforms;if(le.useProgram(Ft.program)&&(Pa=!0,Gi=!0,ln=!0),O.id!==X&&(X=O.id,Gi=!0),Pa||ne!==E){le.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Je.setValue(F,"projectionMatrix",E.projectionMatrix),Je.setValue(F,"viewMatrix",E.matrixWorldInverse);const Mt=Je.map.cameraPosition;Mt!==void 0&&Mt.setValue(F,Nt.setFromMatrixPosition(E.matrixWorld)),st.logarithmicDepthBuffer&&Je.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Je.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),ne!==E&&(ne=E,Gi=!0,ln=!0)}if(xe.needsLights&&(Ot.state.sunShadowMap.length>0&&Je.setValue(F,"sunShadowMap",Ot.state.sunShadowMap,Fe),Ot.state.directionalShadowMap.length>0&&Je.setValue(F,"directionalShadowMap",Ot.state.directionalShadowMap,Fe),Ot.state.spotShadowMap.length>0&&Je.setValue(F,"spotShadowMap",Ot.state.spotShadowMap,Fe),Ot.state.pointShadowMap.length>0&&Je.setValue(F,"pointShadowMap",Ot.state.pointShadowMap,Fe)),z.isSkinnedMesh){Je.setOptional(F,z,"bindMatrix"),Je.setOptional(F,z,"bindMatrixInverse");const ft=z.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),Je.setValue(F,"boneTexture",ft.boneTexture,Fe))}z.isBatchedMesh&&(Je.setOptional(F,z,"batchingTexture"),Je.setValue(F,"batchingTexture",z._matricesTexture,Fe),Je.setOptional(F,z,"batchingIdTexture"),Je.setValue(F,"batchingIdTexture",z._indirectTexture,Fe),Je.setOptional(F,z,"batchingColorTexture"),z._colorsTexture!==null&&Je.setValue(F,"batchingColorTexture",z._colorsTexture,Fe));const ii=W.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&D.update(z,W,Ft),(Gi||xe.receiveShadow!==z.receiveShadow)&&(xe.receiveShadow=z.receiveShadow,Je.setValue(F,"receiveShadow",z.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&R.environment!==null&&(Dt.envMapIntensity.value=R.environmentIntensity),Dt.dfgLUT!==void 0&&(Dt.dfgLUT.value=ZA()),Gi){if(Je.setValue(F,"toneMappingExposure",C.toneMappingExposure),xe.needsLights&&Xd(Dt,ln),he&&O.fog===!0&&oe.refreshFogUniforms(Dt,he),oe.refreshMaterialUniforms(Dt,O,me,Be,v.state.transmissionRenderTarget[E.id]),xe.needsLights&&xe.numLightProbeGrids>0){const ft=x;let Mt=0;for(const gi of v.state.lightProbeGridArray)gi.texture!==null&&(ft.textures[Mt]=gi.texture,ft.min[Mt]=gi.boundingBox.min,ft.max[Mt]=gi.boundingBox.max,ft.resolution[Mt]=gi.resolution,ft.intensity[Mt]=gi.intensity,Mt++);for(const gi in ft)ft[gi].length=Mt;Dt.probesSH.value=ft.textures,Dt.probesMin.value=ft.min,Dt.probesMax.value=ft.max,Dt.probesResolution.value=ft.resolution,Dt.probesIntensity.value=ft.intensity}ms.upload(F,Fa(xe),Dt,Fe)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(ms.upload(F,Fa(xe),Dt,Fe),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Je.setValue(F,"center",z.center),Je.setValue(F,"modelViewMatrix",z.modelViewMatrix),Je.setValue(F,"normalMatrix",z.normalMatrix),Je.setValue(F,"modelMatrix",z.matrixWorld),O.uniformsGroups!==void 0){const ft=O.uniformsGroups;for(let Mt=0,gi=ft.length;Mt<gi;Mt++){const Zo=ft[Mt];Y.update(Zo,Ft),Y.bind(Zo,Ft)}}return Ft}function Xd(E,R){E.ambientLightColor.needsUpdate=R,E.sunLights.needsUpdate=R,E.sunLightShadows.needsUpdate=R,E.directionalLights.needsUpdate=R,E.directionalLightShadows.needsUpdate=R,E.pointLights.needsUpdate=R,E.pointLightShadows.needsUpdate=R,E.spotLights.needsUpdate=R,E.spotLightShadows.needsUpdate=R,E.rectAreaLights.needsUpdate=R,E.hemisphereLights.needsUpdate=R}function Kd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(E,R,W){const O=Re.get(E);O.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Re.get(E.texture).__webglTexture=R,Re.get(E.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:W,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,R){const W=Re.get(E);W.__webglFramebuffer=R,W.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(E,R=0,W=0){ie=E,ee=R,V=W;let O=null,z=!1,he=!1;if(E){const fe=Re.get(E);if(fe.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(F.FRAMEBUFFER,fe.__webglFramebuffer),ge.copy(E.viewport),_e.copy(E.scissor),Qe=E.scissorTest,le.viewport(ge),le.scissor(_e),le.setScissorTest(Qe),X=-1;return}else if(fe.__webglFramebuffer===void 0)Fe.setupRenderTarget(E);else if(fe.__hasExternalTextures)Fe.rebindTextures(E,Re.get(E.texture).__webglTexture,Re.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Pe=E.depthTexture;if(fe.__boundDepthTexture!==Pe){if(Pe!==null&&Re.has(Pe)&&(E.width!==Pe.image.width||E.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(E)}}const be=E.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(he=!0);const Ce=Re.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ce[R])?O=Ce[R][W]:O=Ce[R],z=!0):E.samples>0&&Fe.useMultisampledRTT(E)===!1?O=Re.get(E).__webglMultisampledFramebuffer:Array.isArray(Ce)?O=Ce[W]:O=Ce,ge.copy(E.viewport),_e.copy(E.scissor),Qe=E.scissorTest}else ge.copy(De).multiplyScalar(me).round(),_e.copy(qe).multiplyScalar(me).round(),Qe=nt;if(W!==0&&(O=P),le.bindFramebuffer(F.FRAMEBUFFER,O)&&le.drawBuffers(E,O),le.viewport(ge),le.scissor(_e),le.setScissorTest(Qe),z){const fe=Re.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+R,fe.__webglTexture,W)}else if(he){const fe=R;for(let be=0;be<E.textures.length;be++){const Ce=Re.get(E.textures[be]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+be,Ce.__webglTexture,W,fe)}}else if(E!==null&&W!==0){const fe=Re.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fe.__webglTexture,W)}X=-1};function qo(E){const R=Re.get(E);return(R.__readFormat!==E.format||R.__readType!==E.type)&&(R.__readFormat=E.format,R.__readType=E.type,R.__formatReadable=st.textureFormatReadable(E.format),R.__typeReadable=st.textureTypeReadable(E.type)),R}this.readRenderTargetPixels=function(E,R,W,O,z,he,Me,fe=0){if(!(E&&E.isWebGLRenderTarget)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me]),Array.isArray(be)&&(be=be[0]),be){const Ce=le.getBoundFramebuffer(F.READ_FRAMEBUFFER);le.bindFramebuffer(F.READ_FRAMEBUFFER,be);try{const Pe=E.textures[fe],Ye=Pe.format,Se=Pe.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+fe);const Ve=qo(Pe);if(Ve.__formatReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=E.width-O&&W>=0&&W<=E.height-z&&F.readPixels(R,W,O,z,L.convert(Ye),L.convert(Se),he)}finally{le.bindFramebuffer(F.READ_FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(E,R,W,O,z,he,Me,fe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me]),Array.isArray(be)&&(be=be[0]),be)if(R>=0&&R<=E.width-O&&W>=0&&W<=E.height-z){const Ce=le.getBoundFramebuffer(F.READ_FRAMEBUFFER);le.bindFramebuffer(F.READ_FRAMEBUFFER,be);const Pe=E.textures[fe],Ye=Pe.format,Se=Pe.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+fe);const Ve=qo(Pe);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const mt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,mt),F.bufferData(F.PIXEL_PACK_BUFFER,he.byteLength,F.STREAM_READ),F.readPixels(R,W,O,z,L.convert(Ye),L.convert(Se),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(F.READ_FRAMEBUFFER,Ce);const ct=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ih(F,ct,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,mt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,he),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(mt),F.deleteSync(ct),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,R=null,W=0){const O=Math.pow(2,-W),z=Math.floor(E.image.width*O),he=Math.floor(E.image.height*O),Me=R!==null?R.x:0,fe=R!==null?R.y:0;Fe.setTexture2D(E,0),le.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,Me,fe,z,he),le.unbindTexture()},this.copyTextureToTexture=function(E,R,W=null,O=null,z=0,he=0){let Me,fe,be,Ce,Pe,Ye,Se,Ve,mt;const ct=E.isCompressedTexture?E.mipmaps[he]:E.image;if(W!==null)Me=W.max.x-W.min.x,fe=W.max.y-W.min.y,be=W.isBox3?W.max.z-W.min.z:1,Ce=W.min.x,Pe=W.min.y,Ye=W.isBox3?W.min.z:0;else{const Je=Math.pow(2,-z);Me=Math.floor(E.width*Je),fe=Math.floor(E.height*Je),E.isDataArrayTexture?be=ct.depth:E.isData3DTexture?be=Math.floor(ct.depth*Je):be=1,Ce=0,Pe=0,Ye=0}O!==null?(Se=O.x,Ve=O.y,mt=O.z):(Se=0,Ve=0,mt=0);const rt=L.convert(R.format),kt=L.convert(R.type);let xe;R.isData3DTexture?(Fe.setTexture3D(R,0),xe=F.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(Fe.setTexture2DArray(R,0),xe=F.TEXTURE_2D_ARRAY):(Fe.setTexture2D(R,0),xe=F.TEXTURE_2D),le.activeTexture(F.TEXTURE0),le.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,R.flipY),le.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),le.pixelStorei(F.UNPACK_ALIGNMENT,R.unpackAlignment);const Ot=le.getParameter(F.UNPACK_ROW_LENGTH),Ze=le.getParameter(F.UNPACK_IMAGE_HEIGHT),on=le.getParameter(F.UNPACK_SKIP_PIXELS),Ft=le.getParameter(F.UNPACK_SKIP_ROWS),Pa=le.getParameter(F.UNPACK_SKIP_IMAGES);le.pixelStorei(F.UNPACK_ROW_LENGTH,ct.width),le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ct.height),le.pixelStorei(F.UNPACK_SKIP_PIXELS,Ce),le.pixelStorei(F.UNPACK_SKIP_ROWS,Pe),le.pixelStorei(F.UNPACK_SKIP_IMAGES,Ye);const Gi=E.isDataArrayTexture||E.isData3DTexture,ln=R.isDataArrayTexture||R.isData3DTexture;if(E.isDepthTexture){const Je=Re.get(E),Dt=Re.get(R),ii=Re.get(Je.__renderTarget),ft=Re.get(Dt.__renderTarget);le.bindFramebuffer(F.READ_FRAMEBUFFER,ii.__webglFramebuffer),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Mt=0;Mt<be;Mt++)Gi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Re.get(E).__webglTexture,z,Ye+Mt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Re.get(R).__webglTexture,he,mt+Mt)),F.blitFramebuffer(Ce,Pe,Ce+Me,Pe+fe,Se,Ve,Se+Me,Ve+fe,F.DEPTH_BUFFER_BIT,F.NEAREST);le.bindFramebuffer(F.READ_FRAMEBUFFER,null),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||Re.has(E)){const Je=Re.get(E),Dt=Re.get(R);le.bindFramebuffer(F.READ_FRAMEBUFFER,N),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,H);for(let ii=0;ii<be;ii++)Gi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Je.__webglTexture,z,Ye+ii):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Je.__webglTexture,z),ln?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.__webglTexture,he,mt+ii):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Dt.__webglTexture,he),z!==0?F.blitFramebuffer(Ce,Pe,Ce+Me,Pe+fe,Se,Ve,Se+Me,Ve+fe,F.COLOR_BUFFER_BIT,F.NEAREST):ln?F.copyTexSubImage3D(xe,he,Se,Ve,mt+ii,Ce,Pe,Me,fe):F.copyTexSubImage2D(xe,he,Se,Ve,Ce,Pe,Me,fe);le.bindFramebuffer(F.READ_FRAMEBUFFER,null),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ln?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(xe,he,Se,Ve,mt,Me,fe,be,rt,kt,ct.data):R.isCompressedArrayTexture?F.compressedTexSubImage3D(xe,he,Se,Ve,mt,ct.width,ct.height,be,rt,ct.data):F.texSubImage3D(xe,he,Se,Ve,mt,Me,fe,be,rt,kt,ct):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,he,Se,Ve,Me,fe,rt,kt,ct.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,he,Se,Ve,ct.width,ct.height,rt,ct.data):F.texSubImage2D(F.TEXTURE_2D,he,Se,Ve,Me,fe,rt,kt,ct);le.pixelStorei(F.UNPACK_ROW_LENGTH,Ot),le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ze),le.pixelStorei(F.UNPACK_SKIP_PIXELS,on),le.pixelStorei(F.UNPACK_SKIP_ROWS,Ft),le.pixelStorei(F.UNPACK_SKIP_IMAGES,Pa),he===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&F.generateMipmap(xe),le.unbindTexture()},this.initRenderTarget=function(E){Re.get(E).__webglFramebuffer===void 0&&Fe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Fe.setTextureCube(E,0):E.isData3DTexture?Fe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Fe.setTexture2DArray(E,0):Fe.setTexture2D(E,0),le.unbindTexture()},this.resetState=function(){ee=0,V=0,ie=null,le.reset(),q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}}const _d=[{id:"accipitridae",name:"Hawks, eagles and kites",scientific:"Accipitridae",parent:"accipitriformes",typical:"red-tailed-hawk",way:"soar"},{id:"accipitriformes",name:"Hawks and eagles",scientific:"Accipitriformes"},{id:"aegithalidae",name:"Long-tailed tits",scientific:"Aegithalidae",parent:"passeriformes",typical:"long-tailed-tit"},{id:"alcedinidae",name:"Kingfishers",scientific:"Alcedinidae",parent:"coraciiformes",typical:"white-throated-kingfisher",way:"song"},{id:"american-coot",name:"American coot",scientific:"Fulica americana",parent:"rallidae",shape:{neck:.6,lean:0,head:.85,foot:1.5,fan:.6},paint:{body:"#45474c",wing:"#45474c",tips:"#3a3c40",head:"#232427",throat:"#232427",vent:"#ece9e3",beak:"#ece9e3",bill:"#8c3a2a",legs:"#9aa55a",iris:"#7d231c"},size:{beak:37.3,beakWidth:5.9,beakDepth:10.7,leg:54.8,wing:183.1,tip:65.8,inner:115.7,tail:50.6,weight:636.7},sizeFrom:"AVONET"},{id:"american-crow",name:"American crow",scientific:"Corvus brachyrhynchos",parent:"corvidae",shape:{long:1.18,deep:.86,neck:.35,lean:14},paint:{body:"#24252a",wing:"#26272c",tips:"#1d1e22",beak:"#181818",legs:"#1c1c1c"},size:{beak:51.1,beakWidth:14.7,beakDepth:17.7,leg:59.3,wing:309.6,tip:109.1,inner:199.9,tail:177.3,weight:448.8},sizeFrom:"AVONET"},{id:"american-goldfinch",name:"American goldfinch",scientific:"Spinus tristis",alsoCalled:["Carduelis tristis","Spinus psaltria"],parent:"fringillidae",way:"flock",shape:{lean:22},paint:{body:"#e2c832",wing:"#26241f",tips:"#26241f",bar:"#ece9e3",crown:"#26241f",breast:"#e2c832",rump:"#ece9e3",vent:"#ece9e3",tail:"#26241f",tailEdge:"#ece9e3",beak:"#d99a5c",legs:"#c2956e"},size:{beak:11.5,beakWidth:4.3,beakDepth:6.3,leg:13.5,wing:69.8,tip:19.1,inner:50.3,tail:48.3,weight:12.8},sizeFrom:"AVONET"},{id:"american-herring-gull",name:"American herring gull",scientific:"Larus smithsonianus",parent:"laridae",shape:{thick:.8,long:1.18,deep:.85,neck:.5,lean:4,head:.86,hook:.35,tipsFrom:.8},paint:{body:"#ecebe6",wing:"#a9aeb3",tips:"#2f3134",tipSpot:"#ecebe6",back:"#a9aeb3",head:"#e9e7e1",tail:"#efeeea",rump:"#efeeea",beak:"#d9b23c",bill:"#cf8a2c",legs:"#cf9f90",iris:"#e2d79a"},size:{beak:69.3,beakWidth:8.9,beakDepth:18.3,leg:64.4,wing:429.5,tip:240.8,inner:188.8,tail:166,weight:1091},sizeFrom:"AVONET"},{id:"american-robin",name:"American robin",scientific:"Turdus migratorius",parent:"turdidae",shape:{lean:24},paint:{body:"#66625e",wing:"#5b5752",tips:"#47433f",head:"#37342f",throat:"#a8a39c",collar:"#b0532b",breast:"#b85a2e",belly:"#b3603a",vent:"#e4e1da",tail:"#403d3a",beak:"#d3a03a",legs:"#5a4a3c",ring:"#e4e1da"},size:{beak:23.4,beakWidth:5.6,beakDepth:6.8,leg:32.7,wing:127,tip:36.9,inner:90.3,tail:95.7,weight:78.5},sizeFrom:"AVONET"},{id:"anatidae",name:"Ducks, geese and swans",scientific:"Anatidae",parent:"anseriformes",typical:"mallard",way:"water"},{id:"annas-hummingbird",name:"Anna's hummingbird",scientific:"Calypte anna",parent:"trochilidae",way:"song",shape:{lean:36,fork:.3},paint:{body:"#8f9a86",wing:"#55585a",tips:"#4a4d4f",back:"#4f8a55",crown:"#b8325a",throat:"#b8325a",head:"#a83a58",breast:"#a5aa9c",belly:"#a3ab98",tail:"#3f4a42",beak:"#1c1c1c",legs:"#26241f"},size:{beak:20.6,beakWidth:1.6,beakDepth:1.7,leg:4.6,wing:49,tip:32.1,inner:16.9,tail:30,weight:4.2},sizeFrom:"AVONET"},{id:"anseriformes",name:"Waterfowl",scientific:"Anseriformes"},{id:"apodidae",name:"Swifts",scientific:"Apodidae",parent:"apodiformes",typical:"swift",way:"air"},{id:"apodiformes",name:"Swifts and hummingbirds",scientific:"Apodiformes"},{id:"ardeidae",name:"Herons and egrets",scientific:"Ardeidae",parent:"pelecaniformes",typical:"grey-heron",way:"wader"},{id:"artamidae",name:"Butcherbirds and woodswallows",scientific:"Artamidae",parent:"passeriformes",typical:"australian-magpie"},{id:"asian-barred-owlet",name:"Asian barred owlet",scientific:"Glaucidium cuculoides",parent:"strigidae",shape:{owl:!0,lean:50,head:1.4,broad:1.14,flat:.6,hook:1.4,bill:.6,grain:.7},paint:{body:"#a58f73",wing:"#755f4a",tips:"#5f4d3d",back:"#755f4a",head:"#80694f",throat:"#ece6d8",breast:"#96805f",belly:"#ddd3c0",tail:"#755f4a",tailTip:"#ddd3c0",beak:"#b5b56a",legs:"#ddd3c2",iris:"#e0c338",face:"#8f7a60"},size:{beak:20.7,beakWidth:8,beakDepth:13.4,leg:23.4,wing:147.8,tip:34.5,inner:113.2,tail:81,weight:198.2},sizeFrom:"AVONET"},{id:"asian-glossy-starling",name:"Asian glossy starling",scientific:"Aplonis panayensis",parent:"sturnidae",shape:{lean:22},paint:{body:"#1f3530",wing:"#20332f",tips:"#1a2725",beak:"#1a1a1a",legs:"#1c1c1c",iris:"#b3261c"},size:{beak:22.2,beakWidth:5.2,beakDepth:6.3,leg:21.8,wing:95.5,tip:33.2,inner:62,tail:59.4,weight:56.2},sizeFrom:"AVONET"},{id:"australian-ibis",name:"Australian white ibis",scientific:"Threskiornis molucca",alsoCalled:["Threskiornis moluccus"],parent:"threskiornithidae",paint:{body:"#e4dfd3",wing:"#e2ddd0",tips:"#232427",head:"#232427",crown:"#232427",throat:"#232427",nape:"#232427",tail:"#e2ddd0",beak:"#232427",legs:"#55403c"},size:{beak:161,beakWidth:14.8,beakDepth:20.6,leg:97.7,wing:351.8,tip:110.3,inner:241.4,tail:128.8,weight:1794.9},sizeFrom:"AVONET"},{id:"australian-magpie",name:"Australian magpie",scientific:"Gymnorhina tibicen",alsoCalled:["Cracticus tibicen"],parent:"artamidae",way:"lawn",shape:{lean:14},paint:{body:"#202124",wing:"#212226",coverts:"#ece9e3",tips:"#1d1e21",nape:"#ece9e3",back:"#e4e1da",head:"#202124",throat:"#202124",vent:"#ece9e3",rump:"#ece9e3",tail:"#ece9e3",tailTip:"#202124",beak:"#b9c4d0",bill:"#3a3d42",legs:"#232323",iris:"#8c3a22"},size:{beak:54.7,beakWidth:11.9,beakDepth:15.8,leg:56.2,wing:256.6,tip:108.3,inner:157.9,tail:137.2,weight:284.9},sizeFrom:"AVONET"},{id:"australian-pelican",name:"Australian pelican",scientific:"Pelecanus conspicillatus",parent:"pelecanidae",way:"water",shape:{neck:3.2,tucks:!0,lean:8,head:.62,spoon:!0,slender:.45,arm:1.4,fan:.5},paint:{body:"#efeeea",wing:"#26272a",tips:"#232427",coverts:"#efeeea",back:"#efeeea",tail:"#26272a",beak:"#dba9a0",legs:"#55606a"},size:{beak:414.2,beakWidth:46.9,beakDepth:48.2,leg:114.5,wing:601.5,tip:282,inner:319.6,tail:151.2,weight:5505},sizeFrom:"AVONET"},{id:"australian-raven",name:"Australian raven",scientific:"Corvus coronoides",parent:"corvidae",shape:{long:1.18,deep:.86,neck:.35,lean:14},paint:{body:"#202126",wing:"#23242a",tips:"#1a1b1f",beak:"#151515",legs:"#1b1b1b",iris:"#e9e5dc"},size:{beak:61.1,beakWidth:16.2,beakDepth:20.1,leg:63.6,wing:356.1,tip:147.8,inner:211.6,tail:198.7,weight:644.3},sizeFrom:"AVONET"},{id:"azure-winged-magpie",name:"Azure-winged magpie",scientific:"Cyanopica cyanus",parent:"corvidae",way:"flock",shape:{lean:12,fork:-1},paint:{body:"#b5a99c",wing:"#7fa6c4",tips:"#6b90ad",back:"#a69a90",crown:"#1f2023",nape:"#1f2023",head:"#1f2023",throat:"#ebe8e1",breast:"#ccc3b8",belly:"#cfc7bd",tail:"#7fa6c4",tailTip:"#e6e4df",beak:"#191919",legs:"#1d1d1d"},size:{beak:29.1,beakWidth:8.6,beakDepth:8.6,leg:35.6,wing:141.3,tip:20.2,inner:120.4,tail:212,weight:95.9},sizeFrom:"AVONET"},{id:"bald-eagle",name:"Bald eagle",scientific:"Haliaeetus leucocephalus",parent:"accipitridae",shape:{long:1.05,lean:32,hook:1.7,bill:.85,arm:1.3},paint:{body:"#45342a",wing:"#45342a",tips:"#30251f",head:"#ecebe6",crown:"#ecebe6",throat:"#ecebe6",nape:"#ecebe6",tail:"#ecebe6",beak:"#d9ab35",legs:"#d9ab35",iris:"#dcd08a"},size:{beak:76,beakWidth:24,beakDepth:34.1,leg:81.7,wing:601.8,tip:248.8,inner:353,tail:294,weight:4700.6},sizeFrom:"AVONET"},{id:"barbet",name:"White-cheeked barbet",scientific:"Psilopogon viridis",alsoCalled:["Psilopogon lineatus","Psilopogon zeylanicus"],parent:"megalaimidae",shape:{lean:28,head:1.15,thick:1.1},paint:{body:"#6b9c45",wing:"#4f8a38",tips:"#47703a",head:"#85705c",crown:"#7d6853",throat:"#a59a88",breast:"#9c8f7a",belly:"#7aa552",back:"#4f8a38",tail:"#47803a",beak:"#c9a58a",legs:"#7d8285"},size:{beak:25.2,beakWidth:8.6,beakDepth:11.5,leg:26.2,wing:104.2,tip:21.8,inner:83.5,tail:63,weight:80.5},sizeFrom:"AVONET"},{id:"barn-owl",name:"Barn owl",scientific:"Tyto alba",parent:"tytonidae",way:"owl",shape:{owl:!0,lean:52,head:1.5,broad:1.12,flat:.55,hook:1.4,bill:.45,eye:.9,neck:.1,arm:1.2,spots:.35},paint:{body:"#ece6da",wing:"#c9a56e",tips:"#a98a5c",back:"#bf9f6d",head:"#f0ece2",crown:"#c3a069",nape:"#c3a069",throat:"#f0ece2",breast:"#ece4d3",tail:"#cdb07d",beak:"#d8c4b0",legs:"#ddd3c2",iris:"#1f1814"},size:{beak:32,beakWidth:8.5,beakDepth:13.1,leg:59.6,wing:280.2,tip:111.5,inner:168.7,tail:118.3,weight:403.3},sizeFrom:"AVONET"},{id:"barn-swallow",name:"Barn swallow",scientific:"Hirundo rustica",parent:"hirundinidae",shape:{lean:18,fork:1.4,foot:.6},paint:{body:"#ddcbb3",wing:"#2a3350",tips:"#26262d",back:"#26345a",head:"#26345a",crown:"#26345a",throat:"#8f4528",collar:"#26345a",breast:"#dccab2",belly:"#e2d4be",tail:"#26304a",beak:"#1c1c1c",legs:"#26241f"},size:{beak:12.4,beakWidth:4.5,beakDepth:2.7,leg:11.7,wing:115.8,tip:62.3,inner:56,tail:71.4,weight:17.9},sizeFrom:"AVONET"},{id:"barred-owl",name:"Barred owl",scientific:"Strix varia",parent:"strigidae",shape:{owl:!0,lean:50,head:1.6,broad:1.18,flat:.55,hook:1.4,bill:.5,grain:.65},paint:{body:"#c3b5a0",wing:"#857462",tips:"#6a5c4e",bar:"#ddd3c2",back:"#857462",head:"#b5a794",crown:"#8d7d6b",breast:"#c9bda9",belly:"#d8cfbf",tail:"#857462",beak:"#d9bd4a",legs:"#d3c9b8",iris:"#1f1814"},size:{beak:38.8,beakWidth:11.2,beakDepth:19.6,leg:60.1,wing:341.2,tip:101,inner:240.2,tail:218.3,weight:711.5},sizeFrom:"AVONET"},{id:"black-billed-magpie",name:"Black-billed magpie",scientific:"Pica hudsonia",parent:"corvidae",shape:{long:1.18,deep:.86,neck:.35,lean:14,fork:-1,tipsFrom:.7},paint:{body:"#1f2023",wing:"#1d3a52",tips:"#e4e3de",coverts:"#1f2023",back:"#1f2023",flank:"#eceae5",belly:"#eceae5",breast:"#1f2023",vent:"#1f2023",tail:"#1c4a44",beak:"#191919",legs:"#1d1d1d"},size:{beak:38.6,beakWidth:11.1,beakDepth:12.9,leg:47.7,wing:202.8,tip:49.6,inner:152.1,tail:262,weight:177.1},sizeFrom:"AVONET"},{id:"black-collared-starling",name:"Black-collared starling",scientific:"Gracupica nigricollis",parent:"sturnidae",shape:{lean:18},paint:{body:"#e4e1da",wing:"#4a3f39",tips:"#2f2b29",bar:"#e4e1da",back:"#55463d",collar:"#232323",head:"#ebe8e1",cheek:"#d9bb3a",tail:"#3d3531",tailTip:"#e4e1da",beak:"#26262a",legs:"#a9a58f"},size:{beak:32.4,beakWidth:6,beakDepth:7.9,leg:41.7,wing:158.1,tip:41.3,inner:116,tail:95.4,weight:156.9},sizeFrom:"AVONET"},{id:"black-headed-gull",name:"Black-headed gull",scientific:"Larus ridibundus",alsoCalled:["Chroicocephalus ridibundus"],parent:"laridae",shape:{thick:.8,long:1.18,deep:.85,neck:.45,lean:4,head:.86,hook:.15},paint:{body:"#ecebe6",wing:"#b9bec2",tips:"#ecebe6",tipSpot:"#26272b",back:"#b9bec2",head:"#efeeea",cheek:"#55504d",tail:"#efeeea",rump:"#efeeea",beak:"#a8342a",bill:"#55231f",legs:"#a8342a"},size:{beak:43.4,beakWidth:4,beakDepth:7.9,leg:41.4,wing:291.2,tip:169.9,inner:120.2,tail:109.8,weight:284},sizeFrom:"AVONET"},{id:"black-kite",name:"Black kite",scientific:"Milvus migrans",parent:"accipitridae",shape:{long:1.05,lean:30,hook:1.7,bill:.7,fork:.35,arm:1.35,grain:.3},paint:{body:"#6b5443",wing:"#5a483b",tips:"#26241f",patch:"#8d7a66",head:"#96836f",mask:"#4a3c32",breast:"#755c48",belly:"#7d5f45",tail:"#705a47",beak:"#26241f",legs:"#cfae3a",iris:"#55423a"},size:{beak:40,beakWidth:13,beakDepth:17.4,leg:51.4,wing:457.4,tip:219.9,inner:237.5,tail:269.5,weight:734.1},sizeFrom:"AVONET"},{id:"black-phoebe",name:"Black phoebe",scientific:"Sayornis nigricans",parent:"tyrannidae",shape:{lean:32},paint:{body:"#2c2b2b",wing:"#333232",tips:"#2a2929",belly:"#ece9e3",vent:"#ece9e3",tail:"#26262a",beak:"#1c1c1c",legs:"#1c1c1c"},size:{beak:18.1,beakWidth:5.9,beakDepth:4,leg:17.4,wing:86.3,tip:19.4,inner:68.9,tail:77.2,weight:18.6},sizeFrom:"AVONET"},{id:"black-redstart",name:"Black redstart",scientific:"Phoenicurus ochruros",parent:"muscicapidae",shape:{lean:26},paint:{body:"#55575c",wing:"#62615f",tips:"#4a4947",throat:"#1f1f22",breast:"#26262a",belly:"#8a8682",rump:"#c4582a",tail:"#c4582a",beak:"#1c1c1c",legs:"#1c1c1c"},size:{beak:15.4,beakWidth:2.8,beakDepth:2.9,leg:22.4,wing:83.1,tip:19.2,inner:64.1,tail:60.4,weight:16.5},sizeFrom:"AVONET"},{id:"black-swan",name:"Black swan",scientific:"Cygnus atratus",parent:"anatidae",shape:{neck:5.5,lean:6,head:.52,spoon:!0,slender:.76,tipsFrom:.45},paint:{body:"#2a2a2d",wing:"#2c2c30",tips:"#ecebe6",beak:"#b3281e",bill:"#e6ddd6",legs:"#26262a",iris:"#b3281e"},size:{beak:71.4,beakWidth:24.4,beakDepth:20.8,leg:86.9,wing:459.2,tip:206,inner:253.2,tail:106.2,weight:5623.2},sizeFrom:"AVONET"},{id:"black-tailed-gull",name:"Black-tailed gull",scientific:"Larus crassirostris",parent:"laridae",shape:{thick:.8,long:1.18,deep:.85,neck:.5,lean:4,head:.86,hook:.3},paint:{body:"#ecebe6",wing:"#6f757c",tips:"#232427",back:"#6f757c",tail:"#ecebe6",tailTip:"#232427",rump:"#efeeea",beak:"#d9b23c",bill:"#a83a2a",legs:"#cfb83a",iris:"#e6dfa8"},size:{beak:58.7,beakWidth:6.5,beakDepth:14.5,leg:53.4,wing:364.2,tip:217.2,inner:149.8,tail:135.4,weight:561},sizeFrom:"AVONET"},{id:"black-vulture",name:"Black vulture",scientific:"Coragyps atratus",parent:"cathartidae",shape:{long:1.05,lean:25,hook:1.4,bill:.8,head:.7,neck:.6,arm:1.2,tipsFrom:.8},paint:{body:"#232325",wing:"#26262a",tips:"#b9b6b0",head:"#6a6765",crown:"#6a6765",tail:"#232325",beak:"#55504a",legs:"#b9b2a5"},size:{beak:60,beakWidth:14.8,beakDepth:16.1,leg:76.1,wing:410.1,tip:58.4,inner:352.6,tail:180,weight:1881.7},sizeFrom:"AVONET"},{id:"blackbird-hen",name:"Common blackbird, female",formOf:"blackbird",shape:{lean:22},paint:{body:"#58483b",wing:"#4e4034",tips:"#42372e",throat:"#8a7a69",breast:"#6d5a49",beak:"#7d6a4c",legs:"#5a4638"}},{id:"blackbird",name:"Common blackbird",scientific:"Turdus merula",parent:"turdidae",shape:{lean:22},paint:{body:"#222120",wing:"#252422",tips:"#22211f",beak:"#dd9a24",legs:"#4a3a30",ring:"#dd9a24"},size:{beak:28.5,beakWidth:5.3,beakDepth:7.5,leg:33.6,wing:128.4,tip:29.8,inner:98.6,tail:106.3,weight:102.7},sizeFrom:"AVONET"},{id:"blackcap",name:"Eurasian blackcap",scientific:"Sylvia atricapilla",parent:"sylviidae",way:"song",shape:{lean:20},paint:{body:"#9a9a94",wing:"#7a7a72",tips:"#62625c",crown:"#1f1f22",head:"#a5a5a0",breast:"#aeaea8",belly:"#c9c6be",tail:"#6b6b64",beak:"#3b3c42",legs:"#55585c"},size:{beak:15.2,beakWidth:3.2,beakDepth:3.4,leg:20.8,wing:75.9,tip:20.5,inner:55.4,tail:62.2,weight:16.7},sizeFrom:"AVONET"},{id:"blue-jay",name:"Blue jay",scientific:"Cyanocitta cristata",parent:"corvidae",way:"song",shape:{lean:25,crest:.8},paint:{body:"#d9dadb",wing:"#4b78b3",tips:"#3f689f",bar:"#e9e9e8",back:"#6d8cb8",head:"#dfe0e1",crown:"#5d82b5",collar:"#26272b",belly:"#e2e2e1",tail:"#4b78b3",tailEdge:"#e9e9e8",beak:"#232323",legs:"#2a2a2a"},size:{beak:29.9,beakWidth:10.1,beakDepth:8.9,leg:34.7,wing:130,tip:22.9,inner:108.3,tail:121.4,weight:88},sizeFrom:"AVONET"},{id:"blue-tailed-bee-eater",name:"Blue-tailed bee-eater",scientific:"Merops philippinus",parent:"meropidae",shape:{lean:24,fork:-1},paint:{body:"#6b9c55",wing:"#5a8f4a",tips:"#5a7d4a",mask:"#1f1f22",throat:"#b5693a",breast:"#7aa55f",belly:"#8ab58a",rump:"#3f8fb5",tail:"#3a86b0",beak:"#1c1c1c",legs:"#55585c"},size:{beak:42.1,beakWidth:7,beakDepth:7.4,leg:13,wing:129.5,tip:26.6,inner:104.2,tail:106,weight:34},sizeFrom:"AVONET"},{id:"blue-tit",name:"Eurasian blue tit",scientific:"Cyanistes caeruleus",parent:"paridae",shape:{lean:22,head:1.05},paint:{body:"#d8ca68",wing:"#5f8bb8",tips:"#4f7296",bar:"#e6e4df",back:"#8f9f62",head:"#ece9e3",crown:"#5a8cc0",mask:"#22304a",throat:"#22304a",tail:"#5f8bb8",beak:"#2a2a2c",legs:"#5f6d80"},size:{beak:9.7,beakWidth:3.2,beakDepth:4.2,leg:15.2,wing:65.6,tip:13.8,inner:51.8,tail:51.4,weight:11.1},sizeFrom:"AVONET"},{id:"boat-tailed-grackle",name:"Boat-tailed grackle",scientific:"Quiscalus major",parent:"icteridae",shape:{lean:14,arch:.3},paint:{body:"#22252f",wing:"#25272c",tips:"#1e1f22",tail:"#202227",beak:"#1a1a1a",legs:"#1c1c1c",iris:"#c9a860"},size:{beak:38.5,beakWidth:6.9,beakDepth:10.5,leg:42.8,wing:155,tip:47.6,inner:111.9,tail:141.4,weight:151.2},sizeFrom:"AVONET"},{id:"boobook",name:"Australian boobook",scientific:"Ninox boobook",parent:"strigidae",shape:{owl:!0,lean:50,head:1.4,broad:1.12,flat:.6,hook:1.4,bill:.55,eye:1.1,spots:.5},paint:{body:"#a0785a",wing:"#75553f",tips:"#604635",back:"#75553f",head:"#7d5c45",brow:"#ddd0ba",throat:"#ddd0ba",breast:"#a87f60",belly:"#c3a488",tail:"#75553f",beak:"#8d9398",legs:"#c3a98d",iris:"#c9b85a",face:"#9a7a62"},size:{beak:26.2,beakWidth:7.7,beakDepth:13.2,leg:40.6,wing:226.5,tip:70.4,inner:156.1,tail:143,weight:282.2},sizeFrom:"AVONET"},{id:"brahminy-kite",name:"Brahminy kite",scientific:"Haliastur indus",parent:"accipitridae",shape:{long:1.05,lean:30,hook:1.7,bill:.7,arm:1.3},paint:{body:"#9e5a30",wing:"#a35c30",tips:"#26211f",head:"#ece9e3",throat:"#ece9e3",breast:"#e6e2da",belly:"#a05a30",tail:"#ab6638",beak:"#a9a89a",legs:"#cfb84a"},size:{beak:48.8,beakWidth:12.9,beakDepth:17,leg:48.2,wing:399.8,tip:147,inner:257.2,tail:203.8,weight:529},sizeFrom:"AVONET"},{id:"brewers-blackbird",name:"Brewer's blackbird",scientific:"Euphagus cyanocephalus",parent:"icteridae",shape:{lean:16},paint:{body:"#22252b",wing:"#252b2c",tips:"#1e2122",head:"#2a2436",beak:"#1a1a1a",legs:"#1c1c1c",iris:"#e6dfa8"},size:{beak:22.6,beakWidth:5.8,beakDepth:7.5,leg:31,wing:126.4,tip:39.1,inner:86.2,tail:100.6,weight:62.5},sizeFrom:"AVONET"},{id:"brown-eared-bulbul",name:"Brown-eared bulbul",scientific:"Hypsipetes amaurotis",parent:"pycnonotidae",shape:{lean:18,grain:.25},paint:{body:"#8b8e92",wing:"#7a736c",tips:"#635d57",head:"#9a9da1",cheek:"#8a5a3e",breast:"#95979a",belly:"#b3b1ad",tail:"#736d67",beak:"#2a2a2a",legs:"#4a4038"},size:{beak:29.8,beakWidth:5.3,beakDepth:6.4,leg:21.6,wing:128.3,tip:27,inner:99.4,tail:120.6,weight:70.9},sizeFrom:"AVONET"},{id:"brown-hawk-owl",name:"Brown boobook",scientific:"Ninox scutulata",alsoCalled:["Ninox japonica"],parent:"strigidae",shape:{owl:!0,lean:52,head:1.25,broad:1.08,flat:.65,hook:1.4,bill:.55,eye:1.15,grain:.45},paint:{body:"#b59a80",wing:"#5a463a",tips:"#4a392f",back:"#5a463a",head:"#5f4a3d",breast:"#96705a",belly:"#d3bfa8",tail:"#75604f",tailTip:"#c9bda9",beak:"#55606a",legs:"#cfb84a",iris:"#e0c338",face:"#75604f"},size:{beak:28.2,beakWidth:7.2,beakDepth:12.2,leg:22,wing:181.5,tip:53.1,inner:128.3,tail:99.2,weight:191},sizeFrom:"AVONET"},{id:"brown-headed-gull",name:"Brown-headed gull",scientific:"Larus brunnicephalus",alsoCalled:["Chroicocephalus brunnicephalus"],parent:"laridae",shape:{thick:.8,long:1.18,deep:.85,neck:.45,lean:4,head:.86,hook:.15,tipsFrom:.8},paint:{body:"#ecebe6",wing:"#b0b5b9",tips:"#26272b",back:"#b0b5b9",cheek:"#55504d",tail:"#efeeea",rump:"#efeeea",beak:"#a8342a",bill:"#55231f",legs:"#a8342a",iris:"#e2dcc4"},size:{beak:47.4,beakWidth:5.6,beakDepth:11.1,leg:49.5,wing:333.9,tip:149.8,inner:183.1,tail:125.7,weight:569.3},sizeFrom:"AVONET"},{id:"brown-pelican",name:"Brown pelican",scientific:"Pelecanus occidentalis",parent:"pelecanidae",way:"perch",shape:{neck:3.2,tucks:!0,lean:10,head:.62,spoon:!0,slender:.45,arm:1.35,fan:.5},paint:{body:"#6b645b",wing:"#857d72",tips:"#33312f",head:"#ece6d3",crown:"#e2d49a",nape:"#6d4030",throat:"#ece9e3",breast:"#55504a",belly:"#55504a",tail:"#857d72",beak:"#a5988a",bill:"#b58a55",legs:"#3a3835"},size:{beak:319.5,beakWidth:38.8,beakDepth:43.4,leg:71.7,wing:494.6,tip:241,inner:259.5,tail:128.2,weight:3427.8},sizeFrom:"AVONET"},{id:"burrowing-owl",name:"Burrowing owl",scientific:"Athene cunicularia",parent:"strigidae",shape:{owl:!0,lean:52,head:1.3,broad:1.12,flat:.6,hook:1.4,bill:.55,tibia:1.6,spots:.5},paint:{body:"#c9b99f",wing:"#8f7759",tips:"#75634c",back:"#8f7759",head:"#9f8767",brow:"#ece6d8",throat:"#ece6d8",breast:"#a89070",belly:"#e2d8c5",tail:"#8f7759",beak:"#cfc48a",legs:"#ddd3c2",iris:"#e0c338",face:"#b5a07f"},size:{beak:24.1,beakWidth:7.9,beakDepth:13.7,leg:43.4,wing:180,tip:51,inner:128.9,tail:80.2,weight:150.6},sizeFrom:"AVONET"},{id:"bushtit",name:"American bushtit",scientific:"Psaltriparus minimus",parent:"aegithalidae",way:"flock",shape:{lean:22,head:1.05},paint:{body:"#a89f94",wing:"#7d766e",tips:"#665f58",crown:"#9c8575",throat:"#bdb5aa",breast:"#b9b0a5",tail:"#756e66",beak:"#26262a",legs:"#332f2c"},size:{beak:7.8,beakWidth:2.4,beakDepth:3.4,leg:15.7,wing:45.2,tip:8.8,inner:36.5,tail:52.2,weight:5.3},sizeFrom:"AVONET"},{id:"buzzard",name:"Common buzzard",scientific:"Buteo buteo",parent:"accipitridae",shape:{long:1.05,lean:42,hook:1.7,bill:.7,arm:1.25,grain:.35},paint:{body:"#755c48",wing:"#65503f",tips:"#33291f",patch:"#c3b299",breast:"#a5907a",belly:"#8d765f",tail:"#857059",beak:"#26241f",legs:"#cfae3a"},size:{beak:35.9,beakWidth:12.6,beakDepth:16.6,leg:75.8,wing:382.9,tip:147.2,inner:236.9,tail:214.4,weight:759.1},sizeFrom:"AVONET"},{id:"cacatuidae",name:"Cockatoos",scientific:"Cacatuidae",parent:"psittaciformes",typical:"sulphur-crested-cockatoo",way:"parrot"},{id:"california-gull",name:"California gull",scientific:"Larus californicus",parent:"laridae",shape:{thick:.8,long:1.18,deep:.85,neck:.5,lean:4,head:.86,hook:.3},paint:{body:"#ecebe6",wing:"#8f959b",tips:"#2a2c2f",tipSpot:"#ecebe6",back:"#8f959b",tail:"#efeeea",rump:"#efeeea",beak:"#d9b23c",bill:"#6d3a2a",legs:"#b9b85a"},size:{beak:55.7,beakWidth:7,beakDepth:14.2,leg:57,wing:377,tip:220.2,inner:156.8,tail:140,weight:683.4},sizeFrom:"AVONET"},{id:"canada-goose",name:"Canada goose",scientific:"Branta canadensis",parent:"anatidae",way:"graze",shape:{neck:3,lean:4,head:.62,spoon:!0,slender:.55,grain:.3},paint:{body:"#a5947f",wing:"#7a6a5a",tips:"#55493f",head:"#1f1f21",crown:"#1f1f21",throat:"#1f1f21",nape:"#1f1f21",cheek:"#ece9e3",collar:"#1f1f21",breast:"#bfb09c",belly:"#b5a591",vent:"#ece9e3",rump:"#ece9e3",tail:"#1f1f21",beak:"#1c1c1c",legs:"#232323"},size:{beak:50,beakWidth:19.9,beakDepth:15.3,leg:73.3,wing:422.9,tip:206.5,inner:210.9,tail:121.6,weight:2811.7},sizeFrom:"AVONET"},{id:"cardinal-hen",name:"Northern cardinal, female",formOf:"cardinal",shape:{lean:28,crest:.9},paint:{body:"#b39a7c",wing:"#9c6f57",tips:"#8a5a48",crown:"#a8604a",crest:"#a8564a",throat:"#57483e",back:"#9f8a70",tail:"#a05d4b",beak:"#cf5a2c",legs:"#6d4a3f"}},{id:"cardinal",name:"Northern cardinal",scientific:"Cardinalis cardinalis",parent:"cardinalidae",way:"song",shape:{lean:28,crest:1},paint:{body:"#b3261f",wing:"#96281f",tips:"#7d2a24",head:"#bf2a20",throat:"#26211f",back:"#9f2f27",tail:"#a02a20",beak:"#cf5a2c",legs:"#6d3a33"},size:{beak:17.6,beakWidth:9.3,beakDepth:12.3,leg:24.5,wing:93.5,tip:14.2,inner:77.7,tail:101.8,weight:42.6},sizeFrom:"AVONET"},{id:"cardinalidae",name:"Cardinals",scientific:"Cardinalidae",parent:"passeriformes",typical:"cardinal"},{id:"carolina-wren",name:"Carolina wren",scientific:"Thryothorus ludovicianus",alsoCalled:["Thryomanes bewickii"],parent:"troglodytidae",shape:{lean:24,arch:.8,grain:.25},paint:{body:"#9a623a",wing:"#8a5532",tips:"#5f3d28",brow:"#efe8da",throat:"#efe8da",breast:"#d9b88c",belly:"#cfa877",tail:"#83512f",beak:"#4a4540",legs:"#a88468"},size:{beak:16.9,beakWidth:3.2,beakDepth:3.9,leg:21.4,wing:59.4,tip:6.8,inner:52.6,tail:50.7,weight:19},sizeFrom:"AVONET"},{id:"carrion-crow",name:"Carrion crow",scientific:"Corvus corone",parent:"corvidae",shape:{long:1.18,deep:.86,neck:.35,lean:14},paint:{body:"#232428",wing:"#25262b",tips:"#1c1d21",beak:"#171717",legs:"#1b1b1b"},size:{beak:55,beakWidth:15.1,beakDepth:18.5,leg:59.4,wing:323.9,tip:119.6,inner:204.6,tail:179.6,weight:570},sizeFrom:"AVONET"},{id:"catbird",name:"Gray catbird",scientific:"Dumetella carolinensis",parent:"mimidae",paint:{body:"#75797f",wing:"#6b6f75",tips:"#55585e",crown:"#26262a",vent:"#8f4a2c",tail:"#33353a",beak:"#1c1c1c",legs:"#26241f"},size:{beak:19.2,beakWidth:4,beakDepth:4.8,leg:27.4,wing:90.7,tip:16.8,inner:73.4,tail:90.3,weight:35.3},sizeFrom:"AVONET"},{id:"cathartidae",name:"New World vultures",scientific:"Cathartidae",parent:"cathartiformes",typical:"turkey-vulture",way:"soar"},{id:"cathartiformes",name:"New World vultures",scientific:"Cathartiformes"},{id:"cattle-egret",name:"Western cattle egret",scientific:"Bubulcus ibis",alsoCalled:["Ardea ibis"],parent:"ardeidae",shape:{long:1.15,wide:.8,deep:.78,neck:2.2,tucks:!0,lean:22,head:.72,tibia:1.6,slender:.4,arm:1.1,fan:.6},paint:{body:"#f0efeb",wing:"#efeeea",tips:"#ecebe7",crown:"#e6d3b0",beak:"#d9b23a",legs:"#6a6448",iris:"#dcd08a"},size:{beak:63.3,beakWidth:8.6,beakDepth:11.5,leg:76.8,wing:244.4,tip:73,inner:171.2,tail:90.9,weight:366},sizeFrom:"AVONET"},{id:"chaffinch",name:"Common chaffinch",scientific:"Fringilla coelebs",parent:"fringillidae",shape:{lean:20},paint:{body:"#b98573",wing:"#4a413b",tips:"#3a3430",bar:"#ece9e3",back:"#8c5f4a",head:"#b0806e",crown:"#7a8998",nape:"#7a8998",throat:"#b98573",breast:"#bb8674",belly:"#d8bdaf",tail:"#45413f",tailEdge:"#ece9e3",beak:"#7b8591",legs:"#8d6f5e"},size:{beak:14.7,beakWidth:5.5,beakDepth:6.7,leg:17.8,wing:85.9,tip:23.7,inner:62.2,tail:65.9,weight:23.8},sizeFrom:"AVONET"},{id:"charadriidae",name:"Plovers and lapwings",scientific:"Charadriidae",parent:"charadriiformes",typical:"killdeer",way:"lawn"},{id:"charadriiformes",name:"Shorebirds and gulls",scientific:"Charadriiformes"},{id:"chick",name:"Chick",formOf:"chicken",share:5,shape:{scale:.34,head:.95,neck:.5,lean:10,fan:.6,folds:.45,tail:.12,deep:1,wide:1.05,long:.92},paint:{body:"#d9b45a",wing:"#b98c45",head:"#dfbd68",crown:"#8f6235",back:"#9a6c3b",belly:"#e6cf92",tail:"#a77b40",beak:"#c9a56a",legs:"#c2a268"}},{id:"chickadee",name:"Black-capped chickadee",scientific:"Poecile atricapillus",parent:"paridae",shape:{lean:20,head:1.1},paint:{body:"#c9b9a4",wing:"#6b6e72",tips:"#55585c",back:"#8b8a80",head:"#1d1f22",crown:"#1d1f22",cheek:"#ece9e3",throat:"#1d1f22",breast:"#dcd6cb",tail:"#5f6266",beak:"#232323",legs:"#55606a"},size:{beak:10.3,beakWidth:3.7,beakDepth:4,leg:16.8,wing:64.4,tip:12,inner:52.5,tail:61.7,weight:10.8},sizeFrom:"AVONET"},{id:"chicken",name:"Chicken",scientific:"Gallus gallus",alsoCalled:["Gallus gallus domesticus"],parent:"phasianidae",typical:"hen",way:"chicken",size:{beak:30.9,beakWidth:8.9,beakDepth:8.9,leg:68.1,wing:218.2,tip:48.9,inner:167.6,tail:194,weight:751.7},sizeFrom:"AVONET"},{id:"chiffchaff",name:"Common chiffchaff",scientific:"Phylloscopus collybita",parent:"phylloscopidae",way:"song",shape:{lean:22},paint:{body:"#a39d74",wing:"#7d7955",tips:"#625f45",brow:"#cfc79c",throat:"#c9c3a2",breast:"#c4bd98",belly:"#d2ccb5",tail:"#6b6849",beak:"#3b3733",legs:"#332f2c"},size:{beak:11.6,beakWidth:2.3,beakDepth:2.2,leg:19.7,wing:58.8,tip:10.8,inner:47.7,tail:48.5,weight:8.3},sizeFrom:"AVONET"},{id:"chimney-swift",name:"Chimney swift",scientific:"Chaetura pelagica",parent:"apodidae",shape:{lean:30,foot:.5,folds:.8,flat:.9},paint:{body:"#4a423a",wing:"#3f3831",tips:"#332e29",throat:"#857a6d",beak:"#1c1c1c",legs:"#26241f"},size:{beak:6.3,beakWidth:2.9,beakDepth:2.4,leg:11.6,wing:124.4,tip:86.8,inner:36.6,tail:43.8,weight:23.6},sizeFrom:"AVONET"},{id:"chinese-pond-heron",name:"Chinese pond heron",scientific:"Ardeola bacchus",parent:"ardeidae",shape:{long:1.15,wide:.8,deep:.78,neck:1.8,tucks:!0,lean:22,head:.85,tibia:1,slender:.2,fan:.6,grain:.35},paint:{body:"#c3b59b",wing:"#efeeea",tips:"#ecebe7",back:"#55453a",head:"#8c5a40",breast:"#a5826a",belly:"#ece9e3",tail:"#efeeea",beak:"#c9b04a",bill:"#26262a",legs:"#a5a04a",iris:"#dcc03a"},size:{beak:72.9,beakWidth:9.2,beakDepth:12.2,leg:56.2,wing:213,tip:56.6,inner:153.4,tail:73.4,weight:304.9},sizeFrom:"AVONET"},{id:"ciconiidae",name:"Storks",scientific:"Ciconiidae",parent:"ciconiiformes",typical:"white-stork",way:"wader"},{id:"ciconiiformes",name:"Storks",scientific:"Ciconiiformes"},{id:"cisticolidae",name:"Cisticolas",scientific:"Cisticolidae",parent:"passeriformes",typical:"tailorbird",way:"song"},{id:"collared-dove",name:"Eurasian collared dove",scientific:"Streptopelia decaocto",parent:"columbidae",way:"pair",shape:{head:.8,neck:.25,lean:14},paint:{body:"#cbbfb0",wing:"#b9ab99",tips:"#5f5a55",head:"#d3c8bb",collar:"#3a3734",tail:"#b3a595",tailTip:"#e9e5de",beak:"#33302e",legs:"#9c4c45",iris:"#7a1f1c"},size:{beak:20.9,beakWidth:3.9,beakDepth:3.9,leg:20.8,wing:173.7,tip:60.9,inner:111.5,tail:134.2,weight:149},sizeFrom:"AVONET"},{id:"collared-scops-owl",name:"Collared scops owl",scientific:"Otus lettia",parent:"strigidae",shape:{owl:!0,lean:54,head:1.45,broad:1.15,flat:.58,hook:1.4,bill:.5,ears:.65,eye:1.1,grain:.6},paint:{body:"#b09d82",wing:"#85735d",tips:"#6d5e4c",back:"#85735d",collar:"#d3c3a8",breast:"#b8a58a",belly:"#c3b298",tail:"#85735d",beak:"#b5ab8a",legs:"#c3b298",iris:"#4a2f1c"},size:{beak:21.2,beakWidth:6.6,beakDepth:10.6,leg:33.8,wing:155.8,tip:39.8,inner:116,tail:81.2,weight:139},sizeFrom:"AVONET"},{id:"columbidae",name:"Pigeons and doves",scientific:"Columbidae",parent:"columbiformes",typical:"pigeon",way:"flock"},{id:"columbiformes",name:"Pigeons and doves",scientific:"Columbiformes"},{id:"common-bulbul",name:"Common bulbul",scientific:"Pycnonotus barbatus",parent:"pycnonotidae",shape:{lean:22},paint:{body:"#87796b",wing:"#75685a",tips:"#65594d",head:"#3a322c",throat:"#453b33",belly:"#cfc7ba",vent:"#ddd6c9",tail:"#5f5449",beak:"#1f1d1c",legs:"#26231f"},size:{beak:18.1,beakWidth:4.3,beakDepth:5,leg:21.2,wing:93.6,tip:14.1,inner:79.5,tail:85.3,weight:32.1},sizeFrom:"AVONET"},{id:"common-gallinule",name:"Common gallinule",scientific:"Gallinula galeata",parent:"rallidae",shape:{neck:.6,lean:4,head:.85,foot:1.5,fan:.6},paint:{body:"#45484e",wing:"#55493c",tips:"#45392f",back:"#57493a",head:"#2f3136",flank:"#ece9e3",vent:"#ece9e3",tail:"#3a332c",beak:"#b8281e",bill:"#dcc03a",legs:"#a5b04a"},size:{beak:31.4,beakWidth:5.4,beakDepth:9.8,leg:51.1,wing:176.1,tip:57.9,inner:120.5,tail:74.9,weight:339.6},sizeFrom:"AVONET"},{id:"common-grackle",name:"Common grackle",scientific:"Quiscalus quiscula",parent:"icteridae",shape:{lean:14},paint:{body:"#37312c",wing:"#302b2c",tips:"#262324",head:"#25344a",throat:"#25344a",tail:"#2f2838",beak:"#1a1a1a",legs:"#1c1c1c",iris:"#e8d987"},size:{beak:33,beakWidth:7.3,beakDepth:10.5,leg:35.6,wing:132.9,tip:34.3,inner:98.2,tail:118.2,weight:105.2},sizeFrom:"AVONET"},{id:"common-myna",name:"Common myna",scientific:"Acridotheres tristis",parent:"sturnidae",shape:{lean:20},paint:{body:"#6d4a36",wing:"#5e4030",tips:"#26211f",patch:"#ece9e3",head:"#26241f",throat:"#26241f",collar:"#3b3029",breast:"#74503b",belly:"#87634c",vent:"#e8e3da",tail:"#26211f",tailTip:"#ece9e3",cheek:"#e2b233",beak:"#e0ab2c",legs:"#d9a52e",ring:"#e2b233"},size:{beak:26.8,beakWidth:6.4,beakDepth:8,leg:38.6,wing:139.8,tip:32.8,inner:106.3,tail:84.8,weight:116.4},sizeFrom:"AVONET"},{id:"coot",name:"Eurasian coot",scientific:"Fulica atra",parent:"rallidae",shape:{neck:.6,lean:0,head:.85,foot:1.5,fan:.6},paint:{body:"#33353a",wing:"#35373c",tips:"#2d2f33",head:"#1f2023",crown:"#1f2023",throat:"#1f2023",beak:"#ece9e3",legs:"#7d8a7a",iris:"#7d231c"},size:{beak:37.7,beakWidth:5.6,beakDepth:10.5,leg:57,wing:198.2,tip:78.6,inner:120,tail:53.9,weight:717.1},sizeFrom:"AVONET"},{id:"coppersmith-barbet",name:"Coppersmith barbet",scientific:"Psilopogon haemacephalus",parent:"megalaimidae",shape:{lean:28,head:1.15,thick:1.15},paint:{body:"#7d9a5a",wing:"#4f7d3a",tips:"#47632f",head:"#26302a",crown:"#b3281e",cheek:"#e2cc4a",throat:"#e2cc4a",collar:"#b3281e",breast:"#c9bf6a",belly:"#b9c39a",back:"#4f7d3a",tail:"#47703a",beak:"#26241f",legs:"#b0463a"},size:{beak:18.6,beakWidth:9.3,beakDepth:9.4,leg:19.2,wing:80.6,tip:19.8,inner:59.3,tail:36.1,weight:44.5},sizeFrom:"AVONET"},{id:"coraciidae",name:"Rollers",scientific:"Coraciidae",parent:"coraciiformes",typical:"indian-roller",way:"song"},{id:"coraciiformes",name:"Kingfishers, rollers and bee-eaters",scientific:"Coraciiformes"},{id:"corella",name:"Little corella",scientific:"Cacatua sanguinea",parent:"cacatuidae",shape:{thick:.72,lean:30,hook:1.9,bill:.75,crest:.4},paint:{body:"#ecebe6",wing:"#e9e8e2",tips:"#e6e4da",throat:"#e6ddd6",beak:"#d8d2c4",legs:"#6d6a68",ring:"#8fa5ba"},size:{beak:34,beakWidth:15.9,beakDepth:30.8,leg:24.2,wing:256.2,tip:95.8,inner:160.5,tail:121.8,weight:523.7},sizeFrom:"AVONET"},{id:"cormorant",name:"Great cormorant",scientific:"Phalacrocorax carbo",parent:"phalacrocoracidae",paint:{collar:"#26292b",body:"#26292b",wing:"#3a352d",tips:"#26262a",head:"#232628",cheek:"#d9c98a",throat:"#ece4cf",tail:"#26262a",beak:"#8d8a80",legs:"#232323",iris:"#2f6a55"},size:{beak:82.7,beakWidth:13.2,beakDepth:18.3,leg:64.2,wing:340.2,tip:124.2,inner:211.7,tail:148.2,weight:2529},sizeFrom:"AVONET"},{id:"corvidae",name:"Crows, magpies and jays",scientific:"Corvidae",parent:"passeriformes",typical:"american-crow",way:"crow"},{id:"coucal",name:"Greater coucal",scientific:"Centropus sinensis",parent:"cuculidae",way:"crow",shape:{lean:8},paint:{body:"#1d2130",wing:"#8f4a26",tips:"#7a3d1f",head:"#1b1f2e",tail:"#1b2030",beak:"#1c1c1c",legs:"#26241f",iris:"#a5281e"},size:{beak:46.6,beakWidth:9.9,beakDepth:16.3,leg:55.6,wing:212.4,tip:30.9,inner:181.9,tail:260.9,weight:280.7},sizeFrom:"AVONET"},{id:"crested-grebe",name:"Great crested grebe",scientific:"Podiceps cristatus",parent:"podicipedidae",way:"water",shape:{head:.8,neck:2.9,slender:.66,crest:.5,tail:.3},paint:{body:"#8f7a68",wing:"#6b5a4f",tips:"#4f443d",patch:"#ece9e3",crown:"#26201d",head:"#ece9e3",cheek:"#b5602f",throat:"#a5532c",collar:"#ece9e3",breast:"#ece9e3",belly:"#ece9e3",flank:"#b58a68",beak:"#c98a75",legs:"#7d8265",iris:"#b8281e"},size:{beak:57.5,beakWidth:6.6,beakDepth:10.6,leg:60.9,wing:183.6,tip:79,inner:105.4,tail:40.7,weight:731},sizeFrom:"AVONET"},{id:"crested-myna",name:"Crested myna",scientific:"Acridotheres cristatellus",parent:"sturnidae",shape:{lean:20,crest:.5},paint:{body:"#2b2b2e",wing:"#2a2a2d",tips:"#232326",patch:"#ece9e3",tail:"#26262a",tailTip:"#d9d6d0",beak:"#ddcfa0",legs:"#d0a03a",iris:"#d58a35"},size:{beak:27.1,beakWidth:6.1,beakDepth:8.1,leg:38.1,wing:134,tip:32.1,inner:101.5,tail:81.2,weight:116.3},sizeFrom:"AVONET"},{id:"crested-pigeon",name:"Crested pigeon",scientific:"Ocyphaps lophotes",parent:"columbidae",shape:{head:.75,neck:.25,lean:12,crest:1.1,grain:.25},paint:{body:"#a49d99",wing:"#9b8d7f",tips:"#5f554e",patch:"#5d7f6d",head:"#aaa7a5",crest:"#2c2a29",tail:"#5d5a5e",tailTip:"#dcd8d3",beak:"#5a5450",legs:"#a5453d",ring:"#b0382f"},size:{beak:17.7,beakWidth:4.2,beakDepth:4.3,leg:26.4,wing:160.6,tip:64.1,inner:96.2,tail:134.4,weight:204},sizeFrom:"AVONET"},{id:"cuculidae",name:"Cuckoos",scientific:"Cuculidae",parent:"cuculiformes",typical:"koel"},{id:"cuculiformes",name:"Cuckoos",scientific:"Cuculiformes"},{id:"dicaeidae",name:"Flowerpeckers",scientific:"Dicaeidae",parent:"passeriformes",typical:"flowerpecker"},{id:"dicruridae",name:"Drongos",scientific:"Dicruridae",parent:"passeriformes",typical:"drongo",way:"song"},{id:"double-crested-cormorant",name:"Double-crested cormorant",scientific:"Phalacrocorax auritus",alsoCalled:["Nannopterum auritum","Nannopterum auritus"],parent:"phalacrocoracidae",paint:{collar:"#26282a",body:"#26282a",wing:"#35312b",tips:"#26262a",cheek:"#cf8a2c",throat:"#cf8a2c",beak:"#a5926a",legs:"#232323",iris:"#2f7a6a"},size:{beak:68.2,beakWidth:12,beakDepth:17,leg:64.2,wing:311.8,tip:126.8,inner:185,tail:154.2,weight:1806.5},sizeFrom:"AVONET"},{id:"downy-woodpecker",name:"Downy woodpecker",scientific:"Dryobates pubescens",alsoCalled:["Picoides pubescens","Leuconotopicus pubescens"],parent:"picidae",shape:{lean:40,spots:.35},paint:{body:"#dcd7cc",wing:"#26262a",tips:"#2f2f33",back:"#dcd7cc",head:"#26262a",crown:"#26262a",nape:"#b3281e",brow:"#ece9e3",cheek:"#26262a",throat:"#dcd7cc",tail:"#26262a",tailEdge:"#ece9e3",beak:"#3b3c42",legs:"#6b6f76"},size:{beak:17.4,beakWidth:4.9,beakDepth:4.8,leg:15.8,wing:91.3,tip:24.3,inner:65.9,tail:58.6,weight:25.6},sizeFrom:"AVONET"},{id:"drongo",name:"Black drongo",scientific:"Dicrurus macrocercus",parent:"dicruridae",shape:{lean:35,fork:.6},paint:{body:"#1e2026",wing:"#1f2229",tips:"#1a1c21",beak:"#171717",legs:"#1a1a1a",iris:"#6d2019"},size:{beak:25.4,beakWidth:8.4,beakDepth:8.4,leg:22.2,wing:141,tip:39.2,inner:101.2,tail:145.6,weight:48.3},sizeFrom:"AVONET"},{id:"dunnock",name:"Dunnock",scientific:"Prunella modularis",parent:"prunellidae",way:"song",shape:{lean:16,grain:.35},paint:{body:"#85644a",wing:"#75543c",tips:"#55402f",head:"#7b7f86",crown:"#857a6c",throat:"#7b7f86",breast:"#7f838a",belly:"#a89f92",back:"#75543c",tail:"#5f4a39",beak:"#332f2c",legs:"#a5745c"},size:{beak:14,beakWidth:3.7,beakDepth:3.6,leg:20.4,wing:69.1,tip:14.7,inner:54.5,tail:59.6,weight:20.2},sizeFrom:"AVONET"},{id:"eagle-owl",name:"Eurasian eagle-owl",scientific:"Bubo bubo",parent:"strigidae",shape:{owl:!0,lean:52,head:1.15,broad:1.12,flat:.6,hook:1.4,bill:.55,ears:.9,grain:.65},paint:{body:"#b08f62",wing:"#7d6344",tips:"#5a4733",back:"#75593c",head:"#a5875c",throat:"#ece6d8",breast:"#b8955f",belly:"#c3a675",tail:"#96794f",beak:"#26241f",legs:"#cfb58a",iris:"#dc7a24",face:"#b8935c"},size:{beak:50.4,beakWidth:17.9,beakDepth:26,leg:79.9,wing:438.5,tip:144.8,inner:293.8,tail:244.5,weight:2668.5},sizeFrom:"AVONET"},{id:"eared-dove",name:"Eared dove",scientific:"Zenaida auriculata",parent:"columbidae",shape:{head:.75,neck:.25,lean:12},paint:{body:"#a18c7a",wing:"#8e7d6d",tips:"#55504b",bar:"#35312e",head:"#a89684",breast:"#b59a8d",tail:"#8a7b6d",tailTip:"#d9c9b7",beak:"#2c2a29",legs:"#a5493f"},size:{beak:19,beakWidth:3.7,beakDepth:4,leg:21,wing:136.2,tip:45.2,inner:91.7,tail:92.9,weight:110.2},sizeFrom:"AVONET"},{id:"eastern-cattle-egret",name:"Eastern cattle egret",scientific:"Bubulcus coromandus",alsoCalled:["Ardea coromanda"],parent:"ardeidae",shape:{long:1.15,wide:.8,deep:.78,neck:2.2,tucks:!0,lean:22,head:.72,tibia:1.6,slender:.4,arm:1.1,fan:.6},paint:{body:"#f0efeb",wing:"#efeeea",tips:"#ecebe7",crown:"#e0b87d",beak:"#d9b23a",legs:"#45423a",iris:"#dcd08a"},size:{beak:63.3,beakWidth:8.6,beakDepth:11.5,leg:76.8,wing:244.4,tip:73,inner:171.2,tail:90.9,weight:366},sizeFrom:"AVONET"},{id:"egyptian-goose",name:"Egyptian goose",scientific:"Alopochen aegyptiaca",alsoCalled:["Alopochen aegyptiacus"],parent:"anatidae",way:"graze",shape:{neck:2,lean:12,head:.7,spoon:!0,slender:.45},paint:{body:"#c3ae94",wing:"#8c5a3a",tips:"#26262a",coverts:"#ece9e3",bar:"#2f6a55",back:"#96694a",head:"#d3c6b3",mask:"#7a4a33",throat:"#dcd2c3",breast:"#c8b69e",tail:"#26262a",beak:"#c78a85",legs:"#cf8c80",iris:"#cf8c3a"},size:{beak:51.6,beakWidth:20.8,beakDepth:16.7,leg:75.8,wing:356,tip:143,inner:233.2,tail:128.8,weight:1873},sizeFrom:"AVONET"},{id:"estrildidae",name:"Waxbills and munias",scientific:"Estrildidae",parent:"passeriformes",typical:"waxbill",way:"flock"},{id:"eurasian-nuthatch",name:"Eurasian nuthatch",scientific:"Sitta europaea",parent:"sittidae",paint:{body:"#d9b58c",wing:"#74869a",tips:"#55616d",back:"#74869a",crown:"#74869a",nape:"#74869a",mask:"#1f1f22",cheek:"#ece9e3",throat:"#ece9e3",breast:"#dcb88f",flank:"#b5693a",tail:"#6b7c8f",beak:"#55606a",legs:"#b59068"},size:{beak:20.9,beakWidth:4.8,beakDepth:4.6,leg:20.2,wing:85.4,tip:20.3,inner:65,tail:46.8,weight:20.4},sizeFrom:"AVONET"},{id:"european-robin",name:"European robin",scientific:"Erithacus rubecula",parent:"muscicapidae",shape:{lean:24,head:1.05},paint:{body:"#8d8069",wing:"#7f7259",tips:"#6a5f4b",head:"#c8652b",crown:"#86795f",nape:"#86795f",throat:"#c8652b",collar:"#c8652b",breast:"#c8652b",belly:"#dcd6ca",tail:"#7b6d56",beak:"#35302a",legs:"#7a5f4c"},size:{beak:14,beakWidth:2.9,beakDepth:3.3,leg:24.5,wing:71.6,tip:14.2,inner:57.3,tail:56.9,weight:17.7},sizeFrom:"AVONET"},{id:"falconidae",name:"Falcons",scientific:"Falconidae",parent:"falconiformes",typical:"kestrel",way:"soar"},{id:"falconiformes",name:"Falcons",scientific:"Falconiformes"},{id:"fish-crow",name:"Fish crow",scientific:"Corvus ossifragus",parent:"corvidae",shape:{lean:14},paint:{body:"#232529",wing:"#212327",tips:"#1e2023",beak:"#1c1c1c",legs:"#1c1c1c"},size:{beak:43.3,beakWidth:13.8,beakDepth:14.8,leg:47.1,wing:276.7,tip:100.6,inner:176.2,tail:157.1,weight:284.6},sizeFrom:"AVONET"},{id:"flicker",name:"Northern flicker",scientific:"Colaptes auratus",parent:"picidae",way:"lawn",shape:{lean:24,spots:.2,grain:.4},paint:{body:"#cdb79c",wing:"#9c8468",tips:"#55483b",back:"#9c8468",head:"#b59a80",crown:"#8d8f94",nape:"#b8321f",throat:"#b99a80",collar:"#1f1f22",belly:"#dccdb5",rump:"#ece9e3",tail:"#2f2c28",beak:"#3b3c42",legs:"#6b6f76"},size:{beak:38.4,beakWidth:8.2,beakDepth:7.9,leg:28.4,wing:151.8,tip:37.5,inner:114.3,tail:105.3,weight:131.5},sizeFrom:"AVONET"},{id:"flowerpecker",name:"Scarlet-backed flowerpecker",scientific:"Dicaeum cruentatum",parent:"dicaeidae",way:"song",shape:{lean:24},paint:{body:"#d5cdb8",wing:"#26303f",tips:"#26262a",back:"#b3281e",crown:"#b3281e",nape:"#b3281e",head:"#33353d",throat:"#e4dfd0",breast:"#dcd5c2",rump:"#b3281e",tail:"#26303f",beak:"#26241f",legs:"#26241f"},size:{beak:11,beakWidth:3.2,beakDepth:3,leg:12,wing:47.3,tip:10.2,inner:37.6,tail:25,weight:5.6},sizeFrom:"AVONET"},{id:"fregatidae",name:"Frigatebirds",scientific:"Fregatidae",parent:"suliformes",typical:"magnificent-frigatebird",way:"soar",shape:{long:1.05,lean:20,hook:.9,fork:1.3,arm:1.3,neck:.4,foot:.6}},{id:"frigatebird",name:"Great frigatebird",scientific:"Fregata minor",parent:"fregatidae",paint:{body:"#232326",wing:"#26272a",tips:"#1f2023",breast:"#ece9e3",beak:"#8d8f94",legs:"#55403c"},size:{beak:116.8,beakWidth:25.6,beakDepth:21.8,leg:19.6,wing:567.8,tip:364.5,inner:203.2,tail:396.5,weight:1274.7},sizeFrom:"AVONET"},{id:"fringillidae",name:"Finches",scientific:"Fringillidae",parent:"passeriformes",typical:"chaffinch",way:"song"},{id:"furnariidae",name:"Ovenbirds",scientific:"Furnariidae",parent:"passeriformes",typical:"hornero"},{id:"galah",name:"Galah",scientific:"Eolophus roseicapilla",parent:"cacatuidae",shape:{thick:.72,lean:28,hook:1.9,bill:.7,crest:.4},paint:{body:"#c56a78",wing:"#a3a5a9",tips:"#75777c",back:"#a9abaf",crown:"#dfb9bb",crest:"#dfb9bb",breast:"#c4606f",belly:"#c4606f",rump:"#c3c4c6",tail:"#85878c",beak:"#d2cabb",legs:"#75706d"},size:{beak:31.1,beakWidth:18.6,beakDepth:27.7,leg:23,wing:256.2,tip:112.6,inner:138.4,tail:136.8,weight:328},sizeFrom:"AVONET"},{id:"galliformes",name:"Landfowl",scientific:"Galliformes"},{id:"glaucous-winged-gull",name:"Glaucous-winged gull",scientific:"Larus glaucescens",parent:"laridae",shape:{thick:.8,long:1.18,deep:.85,neck:.5,lean:4,head:.9,hook:.35},paint:{body:"#ecebe6",wing:"#a7adb2",tips:"#8d9398",back:"#a7adb2",tail:"#efeeea",rump:"#efeeea",beak:"#d9a92e",bill:"#cf7a2c",legs:"#cf9f90"},size:{beak:69.8,beakWidth:9.2,beakDepth:19.7,leg:65.2,wing:411.8,tip:218.2,inner:193.5,tail:166,weight:1056.5},sizeFrom:"AVONET"},{id:"gnatcatcher",name:"Blue-gray gnatcatcher",scientific:"Polioptila caerulea",parent:"polioptilidae",way:"song",shape:{lean:22,arch:.6},paint:{body:"#cfd3d6",wing:"#6b7078",tips:"#4a4d52",back:"#8494a5",crown:"#7d8fa3",head:"#9caab8",throat:"#e4e4e2",breast:"#dcdddd",belly:"#ece9e3",tail:"#26262a",tailEdge:"#ece9e3",beak:"#33353a",legs:"#33353a",ring:"#ece9e3"},size:{beak:11.3,beakWidth:2.8,beakDepth:2.3,leg:15.9,wing:50.8,tip:9.6,inner:40.8,tail:49.1,weight:5.8},sizeFrom:"AVONET"},{id:"golden-plover",name:"Pacific golden plover",scientific:"Pluvialis fulva",parent:"charadriidae",shape:{lean:14,head:1,tibia:1.2,grain:.55},paint:{body:"#b8a27a",wing:"#8c7850",tips:"#55493a",back:"#8c7850",head:"#c3ae85",brow:"#ddd0ae",breast:"#c0ad88",belly:"#d6cbb4",tail:"#8a7a5c",beak:"#232323",legs:"#45433f"},size:{beak:25.2,beakWidth:4.2,beakDepth:5.2,leg:40.2,wing:159,tip:94.8,inner:65,tail:58.4,weight:134.9},sizeFrom:"AVONET"},{id:"goldfinch",name:"European goldfinch",scientific:"Carduelis carduelis",parent:"fringillidae",way:"flock",shape:{lean:22},paint:{body:"#b99c7c",wing:"#26241f",tips:"#2f2c28",patch:"#e2bf35",head:"#ece9e3",crown:"#26241f",cheek:"#ece9e3",throat:"#b3281e",breast:"#cdb497",belly:"#e4e1da",tail:"#26241f",tailTip:"#e4e1da",beak:"#dccfb8",legs:"#b59a84"},size:{beak:15.4,beakWidth:5.5,beakDepth:7.2,leg:14.7,wing:77.4,tip:25.8,inner:51.6,tail:48.6,weight:16},sizeFrom:"AVONET"},{id:"great-blue-heron",name:"Great blue heron",scientific:"Ardea herodias",parent:"ardeidae",shape:{long:1.15,wide:.8,deep:.78,neck:4.6,lean:26,head:.6,tibia:3.2,slender:.74,arm:1.4,fan:.6},paint:{body:"#9a9fa8",wing:"#7f8894",tips:"#2f3238",head:"#e6e4df",crown:"#232427",nape:"#a8908c",throat:"#ece9e3",collar:"#a8958f",breast:"#b5b1ae",belly:"#85858a",tail:"#7f8894",beak:"#cfa23a",legs:"#6a6350",iris:"#dcc03a"},size:{beak:145.2,beakWidth:15.8,beakDepth:23.7,leg:167.5,wing:463.5,tip:169.5,inner:294,tail:159.2,weight:2523.4},sizeFrom:"AVONET"},{id:"great-egret",name:"Great egret",scientific:"Ardea alba",alsoCalled:["Casmerodius albus"],parent:"ardeidae",shape:{long:1.15,wide:.8,deep:.78,neck:4.8,lean:24,head:.56,tibia:3.4,slender:.76,arm:1.35,fan:.6},paint:{body:"#f0efeb",wing:"#efeeea",tips:"#ecebe7",beak:"#d9b23a",legs:"#232323",iris:"#dcd08a"},size:{beak:126.3,beakWidth:12,beakDepth:18.1,leg:141.6,wing:378.8,tip:120.7,inner:257.2,tail:140.5,weight:871.3},sizeFrom:"AVONET"},{id:"great-horned-owl",name:"Great horned owl",scientific:"Bubo virginianus",parent:"strigidae",shape:{owl:!0,lean:52,head:1.35,broad:1.15,flat:.58,hook:1.4,bill:.5,ears:.95,neck:.05,grain:.7},paint:{body:"#a08c72",wing:"#75644f",tips:"#5a4c3d",back:"#6f5e4a",head:"#a9855c",crown:"#75634d",throat:"#ece6d8",breast:"#b09b7d",belly:"#b8a78c",tail:"#857257",beak:"#26241f",legs:"#c9b698",iris:"#e0bd30",face:"#b5814f"},size:{beak:44.7,beakWidth:17.8,beakDepth:25.4,leg:75.4,wing:371.2,tip:112.7,inner:258.5,tail:197,weight:1354.5},sizeFrom:"AVONET"},{id:"great-myna",name:"Great myna",scientific:"Acridotheres grandis",alsoCalled:["Acridotheres fuscus"],parent:"sturnidae",shape:{lean:20,crest:.6},paint:{body:"#33343a",wing:"#2d2e33",tips:"#222327",patch:"#ece9e3",head:"#26272b",breast:"#3b3c42",vent:"#e8e3da",tail:"#26272b",tailTip:"#ece9e3",beak:"#e0ab2c",legs:"#d9a52e"},size:{beak:25.9,beakWidth:6.6,beakDepth:7.9,leg:36.5,wing:134.6,tip:33.5,inner:101.2,tail:77.2,weight:98.9},sizeFrom:"AVONET"},{id:"great-spotted-woodpecker",name:"Great spotted woodpecker",scientific:"Dendrocopos major",parent:"picidae",shape:{lean:40},paint:{body:"#d5cbbb",wing:"#26262a",tips:"#2a2a2e",patch:"#ece9e3",back:"#26262a",head:"#26262a",cheek:"#ece9e3",throat:"#d5cbbb",belly:"#cdbfae",vent:"#b8281e",rump:"#26262a",tail:"#26262a",tailEdge:"#ece9e3",beak:"#4a4d55",legs:"#6b6f76"},size:{beak:27.9,beakWidth:9.3,beakDepth:8.7,leg:23.9,wing:136.2,tip:40.8,inner:98.5,tail:88,weight:74.9},sizeFrom:"AVONET"},{id:"great-tailed-grackle",name:"Great-tailed grackle",scientific:"Quiscalus mexicanus",parent:"icteridae",shape:{lean:14,arch:.3},paint:{body:"#24232e",wing:"#26262c",tips:"#1e1e22",head:"#2d2440",tail:"#202027",beak:"#1a1a1a",legs:"#1c1c1c",iris:"#e8d987"},size:{beak:43.3,beakWidth:8.2,beakDepth:11.5,leg:47.9,wing:168.6,tip:46,inner:126.4,tail:170.1,weight:160.5},sizeFrom:"AVONET"},{id:"great-tit",name:"Great tit",scientific:"Parus major",parent:"paridae",shape:{lean:22},paint:{body:"#d2c156",wing:"#6d8396",tips:"#55606b",bar:"#e6e4df",back:"#8d9a5a",head:"#1d1f24",crown:"#1d1f24",cheek:"#ece9e3",throat:"#1d1f24",collar:"#1d1f24",breast:"#d2c156",tail:"#5d6d7c",tailEdge:"#e6e4df",beak:"#232323",legs:"#6a7786"},size:{beak:11.3,beakWidth:4,beakDepth:4.3,leg:17.4,wing:70.9,tip:13.3,inner:57.7,tail:61.2,weight:16.3},sizeFrom:"AVONET"},{id:"green-bee-eater",name:"Asian green bee-eater",scientific:"Merops orientalis",parent:"meropidae",shape:{lean:24,fork:-1.2},paint:{body:"#62a84a",wing:"#5a9c46",tips:"#6b8a45",crown:"#b38a3f",nape:"#b38a3f",mask:"#1f1f22",throat:"#4fa39a",breast:"#6bb04f",tail:"#55984a",beak:"#1c1c1c",legs:"#55585c"},size:{beak:29.4,beakWidth:5.4,beakDepth:4.8,leg:11.3,wing:91.2,tip:32.2,inner:59,tail:69.8,weight:14.8},sizeFrom:"AVONET"},{id:"green-woodpecker",name:"European green woodpecker",scientific:"Picus viridis",parent:"picidae",way:"lawn",shape:{lean:30},paint:{body:"#b5bf8a",wing:"#7d9a45",tips:"#55573f",back:"#7d9a45",crown:"#b8281e",nape:"#b8281e",mask:"#26262a",throat:"#cfd0a8",breast:"#c2c795",rump:"#dccf3a",tail:"#5f6b3f",beak:"#4a4d50",legs:"#6b7065"},size:{beak:45,beakWidth:11.5,beakDepth:9.8,leg:29,wing:165.4,tip:41,inner:125,tail:103,weight:176},sizeFrom:"AVONET"},{id:"greenfinch",name:"European greenfinch",scientific:"Chloris chloris",alsoCalled:["Carduelis chloris"],parent:"fringillidae",shape:{lean:22,thick:1.1},paint:{body:"#94a24e",wing:"#7d8a55",tips:"#55574a",coverts:"#8f9e52",patch:"#e2d23a",throat:"#a5b257",breast:"#a5b257",belly:"#b9bf7a",tail:"#62654a",tailEdge:"#e2d23a",beak:"#dcc0b0",legs:"#c99a8a"},size:{beak:14.4,beakWidth:7.6,beakDepth:8.8,leg:17.3,wing:85.3,tip:27.8,inner:57.4,tail:55.7,weight:26},sizeFrom:"AVONET"},{id:"grey-heron",name:"Grey heron",scientific:"Ardea cinerea",parent:"ardeidae",shape:{long:1.15,wide:.8,deep:.78,neck:4.6,lean:26,head:.6,tibia:3.2,slender:.74,arm:1.3,fan:.6},paint:{body:"#b5b8ba",wing:"#8c9298",tips:"#33363b",head:"#e6e5e1",crown:"#232427",nape:"#dcdbd7",throat:"#ece9e3",collar:"#d9d8d4",breast:"#dcdbd7",belly:"#d3d2ce",tail:"#8c9298",beak:"#cfa53f",legs:"#8d8062",iris:"#dcc03a"},size:{beak:138.9,beakWidth:18.7,beakDepth:25.4,leg:137.9,wing:441,tip:152.7,inner:287.9,tail:169.1,weight:1443},sizeFrom:"AVONET"},{id:"greylag-goose",name:"Greylag goose",scientific:"Anser anser",parent:"anatidae",way:"graze",shape:{neck:2.4,lean:4,head:.7,spoon:!0,slender:.45,grain:.3},paint:{body:"#a3978a",wing:"#80766c",tips:"#55504c",coverts:"#a9aeb3",head:"#998d80",breast:"#ada295",belly:"#bcb3a8",vent:"#ece9e3",rump:"#ece9e3",tail:"#75706a",tailTip:"#ece9e3",beak:"#cf8245",legs:"#cf9282"},size:{beak:61.2,beakWidth:22.5,beakDepth:21.6,leg:76.2,wing:435.7,tip:204.7,inner:229.4,tail:136.1,weight:3302.4},sizeFrom:"AVONET"},{id:"gruiformes",name:"Rails and cranes",scientific:"Gruiformes"},{id:"hadada",name:"Hadada ibis",scientific:"Bostrychia hagedash",parent:"threskiornithidae",shape:{long:1.15,wide:.8,deep:.78,neck:1.8,lean:12,head:.66,hook:.85,tibia:.8,slender:.4,fan:.6},paint:{body:"#857d72",wing:"#4f5f50",tips:"#2f3335",coverts:"#6d5a78",head:"#8d857a",cheek:"#ccc6ba",tail:"#33383a",beak:"#55403c",legs:"#55504a"},size:{beak:144.4,beakWidth:15,beakDepth:20,leg:74,wing:338.8,tip:91.1,inner:245.3,tail:162.4,weight:1238},sizeFrom:"AVONET"},{id:"hartlaubs-gull",name:"Hartlaub's gull",scientific:"Larus hartlaubii",alsoCalled:["Chroicocephalus hartlaubii"],parent:"laridae",shape:{thick:.8,long:1.18,deep:.85,neck:.45,lean:4,head:.86,hook:.15,tipsFrom:.8},paint:{body:"#efeeea",wing:"#a3a9af",tips:"#2d2f32",back:"#a3a9af",tail:"#efeeea",beak:"#6d231f",legs:"#55231f"},size:{beak:39.5,beakWidth:4.8,beakDepth:8.9,leg:41.1,wing:269.8,tip:146,inner:123.8,tail:97.8,weight:292},sizeFrom:"AVONET"},{id:"hen",name:"Hen",formOf:"chicken",share:2,shape:{neck:1.4,slender:.25,lean:10,comb:.35,arch:.75,fan:.7,head:.66,bill:.8,hook:.3,grain:.3},paint:{body:"#8f6a45",wing:"#7d5b3b",tips:"#57402c",head:"#a5703f",crown:"#a9543a",collar:"#b98a4e",breast:"#a87a52",belly:"#9b7a58",tail:"#4a3728",beak:"#a98f60",legs:"#a9a07a",iris:"#b8571f"}},{id:"herring-gull",name:"European herring gull",scientific:"Larus argentatus",parent:"laridae",shape:{thick:.8,long:1.18,deep:.85,neck:.5,lean:4,head:.86,hook:.35,tipsFrom:.8},paint:{body:"#ecebe6",wing:"#a3a9af",tips:"#2f3134",tipSpot:"#ecebe6",head:"#efeeea",back:"#a3a9af",tail:"#efeeea",rump:"#efeeea",beak:"#d9a92e",bill:"#cf8a2c",legs:"#cf9f90",iris:"#e2d79a"},size:{beak:74,beakWidth:8.9,beakDepth:19.6,leg:63.2,wing:430.8,tip:230.3,inner:200.5,tail:170.2,weight:1091},sizeFrom:"AVONET"},{id:"hirundinidae",name:"Swallows and martins",scientific:"Hirundinidae",parent:"passeriformes",typical:"barn-swallow",way:"air"},{id:"hooded-crow",name:"Hooded crow",scientific:"Corvus cornix",parent:"corvidae",shape:{long:1.18,deep:.86,neck:.35,lean:14},paint:{body:"#a09d98",wing:"#26272c",tips:"#1f2024",back:"#a09d98",head:"#222327",throat:"#222327",collar:"#2b2c30",tail:"#232428",beak:"#191919",legs:"#1d1d1d"},size:{beak:55,beakWidth:15.1,beakDepth:18.5,leg:59.4,wing:323.9,tip:119.6,inner:204.6,tail:179.6,weight:570},sizeFrom:"AVONET"},{id:"hornero",name:"Rufous hornero",scientific:"Furnarius rufus",parent:"furnariidae",way:"lawn",shape:{lean:16},paint:{body:"#b58f68",wing:"#94603c",tips:"#7a5034",back:"#96643f",head:"#8c6547",brow:"#d3b592",throat:"#e4ddcf",breast:"#c09c76",belly:"#d0b595",tail:"#a5562f",beak:"#6d5a4b",legs:"#7a6558"},size:{beak:23.4,beakWidth:3.9,beakDepth:4.8,leg:30.9,wing:95.8,tip:15.4,inner:80.3,tail:67.4,weight:46.4},sizeFrom:"AVONET"},{id:"house-crow",name:"House crow",scientific:"Corvus splendens",parent:"corvidae",shape:{long:1.18,deep:.86,neck:.35,lean:14},paint:{body:"#2b2c31",wing:"#292a2f",tips:"#1f2024",head:"#222327",crown:"#222327",nape:"#8b8680",collar:"#87827d",breast:"#5d5b5b",tail:"#232428",beak:"#191919",legs:"#1d1d1d"},size:{beak:49.7,beakWidth:13.9,beakDepth:16.7,leg:45.9,wing:258.2,tip:93.8,inner:163.9,tail:151.9,weight:292.6},sizeFrom:"AVONET"},{id:"house-finch",name:"House finch",scientific:"Haemorhous mexicanus",alsoCalled:["Carpodacus mexicanus"],parent:"fringillidae",shape:{lean:22,grain:.3},paint:{body:"#9a8a7a",wing:"#7b6b5d",tips:"#5f5247",head:"#b14a3c",crown:"#b14a3c",throat:"#b14a3c",breast:"#b86a58",belly:"#c9beb0",tail:"#65574b",beak:"#7d6f62",legs:"#7a6455"},size:{beak:10.6,beakWidth:6.6,beakDepth:8.2,leg:17.4,wing:77.2,tip:21.2,inner:55.8,tail:66.2,weight:21.4},sizeFrom:"AVONET"},{id:"house-martin",name:"Western house martin",scientific:"Delichon urbicum",parent:"hirundinidae",shape:{lean:18,fork:.6,foot:.6},paint:{body:"#ece9e3",wing:"#26292f",tips:"#232529",back:"#262f45",head:"#262f45",crown:"#262f45",throat:"#ece9e3",rump:"#ece9e3",tail:"#26292f",beak:"#1c1c1c",legs:"#e4e1da"},size:{beak:10.7,beakWidth:3.7,beakDepth:2.9,leg:11.3,wing:108.1,tip:58.9,inner:49.5,tail:61.3,weight:14.5},sizeFrom:"AVONET"},{id:"house-sparrow-hen",name:"House sparrow, female",formOf:"house-sparrow",paint:{body:"#ab9e8d",wing:"#84684e",tips:"#5b4a3c",bar:"#dcd3c4",back:"#8a6f55",head:"#a5937e",brow:"#d3c2a6",crown:"#87735d",breast:"#b0a494",belly:"#bdb2a3",tail:"#5f5144",beak:"#b09a72",legs:"#a5806e"}},{id:"house-sparrow",name:"House sparrow",scientific:"Passer domesticus",parent:"passeridae",paint:{body:"#a39c92",wing:"#7b5334",tips:"#55402f",bar:"#e4ddd1",back:"#80583a",head:"#a7a29a",crown:"#7f7c78",nape:"#7d4a2c",throat:"#26231f",cheek:"#c3beb5",breast:"#a19a90",belly:"#b9b2a7",tail:"#55463a",beak:"#2c2a28",legs:"#a5806e"},size:{beak:13.5,beakWidth:6.3,beakDepth:7.4,leg:17.9,wing:74.9,tip:20.4,inner:54.4,tail:57.2,weight:26.5},sizeFrom:"AVONET"},{id:"house-swift",name:"House swift",scientific:"Apus nipalensis",parent:"apodidae",shape:{lean:30,foot:.5,folds:.8,flat:.9},paint:{body:"#26262a",wing:"#2f2c2b",tips:"#26262a",rump:"#ece9e3",throat:"#dcd8d0",beak:"#1c1c1c",legs:"#26241f"},size:{beak:8.9,beakWidth:3.2,beakDepth:2.1,leg:11.3,wing:130,tip:89,inner:42.7,tail:48,weight:29.8},sizeFrom:"AVONET"},{id:"house-wren",name:"House wren",scientific:"Troglodytes aedon",alsoCalled:["Troglodytes musculus"],parent:"troglodytidae",shape:{lean:24,arch:.8,grain:.4},paint:{body:"#94785f",wing:"#80634b",tips:"#634c3a",throat:"#c9b8a2",breast:"#bda78e",belly:"#c3b19a",tail:"#7a5d47",beak:"#4d3d30",legs:"#9c7a5c"},size:{beak:15.9,beakWidth:3,beakDepth:3.1,leg:20.1,wing:51.4,tip:6.7,inner:44.9,tail:41.1,weight:10.9},sizeFrom:"AVONET"},{id:"icteridae",name:"New World blackbirds",scientific:"Icteridae",parent:"passeriformes",typical:"red-winged-blackbird",way:"flock"},{id:"indian-roller",name:"Indian roller",scientific:"Coracias benghalensis",parent:"coraciidae",shape:{lean:35,head:1.15},paint:{body:"#a98d7f",wing:"#4a7fb0",tips:"#2f4a94",patch:"#7fb8cc",back:"#8c8064",crown:"#5f9aa8",throat:"#b89a94",breast:"#b59184",belly:"#8fb8c0",tail:"#3a5fa0",beak:"#26241f",legs:"#b59a5c"},size:{beak:41.4,beakWidth:10.1,beakDepth:14.2,leg:24.5,wing:180.1,tip:52.1,inner:127.9,tail:121.9,weight:157.5},sizeFrom:"AVONET"},{id:"indochinese-roller",name:"Indochinese roller",scientific:"Coracias affinis",alsoCalled:["Coracias benghalensis affinis"],parent:"coraciidae",shape:{lean:22,head:1.1},paint:{body:"#6b5a62",wing:"#4a62a5",tips:"#2f3f94",patch:"#6bb5cf",crown:"#4f9c94",throat:"#7d5a7a",breast:"#75586b",belly:"#5fa0b0",tail:"#2f52a0",beak:"#26241f",legs:"#a5875a"},size:{beak:43,beakWidth:10.6,beakDepth:14.3,leg:26.6,wing:190.3,tip:52.9,inner:137.9,tail:126.7,weight:157.5},sizeFrom:"AVONET"},{id:"jackdaw",name:"Western jackdaw",scientific:"Corvus monedula",alsoCalled:["Coloeus monedula"],parent:"corvidae",shape:{lean:16},paint:{body:"#35363b",wing:"#28292e",tips:"#1f2024",nape:"#83858a",crown:"#222327",beak:"#191919",legs:"#1d1d1d",iris:"#dcdcd4"},size:{beak:35.2,beakWidth:11.2,beakDepth:13.3,leg:43.3,wing:231.1,tip:90.5,inner:141.3,tail:122.4,weight:246},sizeFrom:"AVONET"},{id:"japanese-tit",name:"Japanese tit",scientific:"Parus minor",alsoCalled:["Parus cinereus"],parent:"paridae",shape:{lean:22},paint:{body:"#d9d5cb",wing:"#6d8396",tips:"#55606b",bar:"#e6e4df",back:"#8f9a78",head:"#1d1f24",crown:"#1d1f24",cheek:"#ece9e3",throat:"#1d1f24",collar:"#1d1f24",tail:"#5d6d7c",tailEdge:"#e6e4df",beak:"#232323",legs:"#6a7786"},size:{beak:11.3,beakWidth:4,beakDepth:4.3,leg:17.4,wing:70.9,tip:13.3,inner:57.7,tail:61.2,weight:16.3},sizeFrom:"AVONET"},{id:"java-sparrow",name:"Java sparrow",scientific:"Lonchura oryzivora",alsoCalled:["Padda oryzivora"],parent:"estrildidae",shape:{lean:18},paint:{body:"#8d939c",wing:"#858b94",tips:"#6d727a",head:"#1f1f22",cheek:"#ece9e3",throat:"#1f1f22",belly:"#b99a98",vent:"#e4e1da",tail:"#1f1f22",beak:"#c8473f",legs:"#cf8c80",ring:"#c8473f"},size:{beak:15.8,beakWidth:8.7,beakDepth:10.1,leg:18.3,wing:68.7,tip:15.5,inner:53.4,tail:50.3,weight:24.8},sizeFrom:"AVONET"},{id:"javan-myna",name:"Javan myna",scientific:"Acridotheres javanicus",parent:"sturnidae",shape:{lean:20},paint:{body:"#46474a",wing:"#34363a",tips:"#26272a",patch:"#ece9e3",head:"#26272a",belly:"#55565a",vent:"#ece9e3",tail:"#26272a",tailTip:"#ece9e3",beak:"#e2b233",legs:"#dcaa2e",iris:"#e3d083"},size:{beak:25.9,beakWidth:5.9,beakDepth:7.2,leg:35.9,wing:122.6,tip:26.1,inner:96.5,tail:70.5,weight:93.5},sizeFrom:"AVONET"},{id:"jay",name:"Eurasian jay",scientific:"Garrulus glandarius",parent:"corvidae",way:"song",shape:{lean:18},paint:{body:"#b0897c",wing:"#2e2d30",coverts:"#6c93b8",patch:"#eceae5",back:"#a98174",head:"#b58d80",crown:"#b9a097",throat:"#e8e3dc",rump:"#efede8",tail:"#26262a",beak:"#2a2a2a",legs:"#a58a72",iris:"#b9c4cc"},size:{beak:33,beakWidth:9,beakDepth:11.6,leg:39.1,wing:181.1,tip:35.4,inner:147.3,tail:150.2,weight:159.5},sizeFrom:"AVONET"},{id:"junco",name:"Dark-eyed junco",scientific:"Junco hyemalis",parent:"passerellidae",shape:{lean:18},paint:{body:"#54555a",wing:"#4c4d52",tips:"#404146",head:"#45464b",belly:"#e6e4df",vent:"#e6e4df",tail:"#45464b",tailEdge:"#ece9e3",beak:"#d8b4a5",legs:"#8d7060"},size:{beak:11.6,beakWidth:4.5,beakDepth:5.3,leg:21.1,wing:75.2,tip:16.4,inner:58.6,tail:63.8,weight:19.5},sizeFrom:"AVONET"},{id:"jungle-crow",name:"Large-billed crow",scientific:"Corvus macrorhynchos",parent:"corvidae",shape:{long:1.18,deep:.86,neck:.35,lean:14,head:1.06},paint:{body:"#22232a",wing:"#24252d",tips:"#1b1c21",beak:"#151515",legs:"#1b1b1b"},size:{beak:62,beakWidth:17.4,beakDepth:21.9,leg:57,wing:318.6,tip:111.2,inner:207.6,tail:182.9,weight:513.1},sizeFrom:"AVONET"},{id:"kelp-gull",name:"Kelp gull",scientific:"Larus dominicanus",parent:"laridae",shape:{thick:.8,long:1.18,deep:.85,neck:.5,lean:4,head:.88,hook:.35},paint:{body:"#ecebe6",wing:"#2f3135",tips:"#212225",tipSpot:"#ecebe6",back:"#2f3135",tail:"#efeeea",rump:"#efeeea",beak:"#dba52a",bill:"#cf5a2c",legs:"#b9b85a",iris:"#dcd49a"},size:{beak:64.7,beakWidth:8.6,beakDepth:19.2,leg:64.7,wing:402,tip:224,inner:178.5,tail:154.2,weight:952.4},sizeFrom:"AVONET"},{id:"kestrel",name:"Common kestrel",scientific:"Falco tinnunculus",parent:"falconidae",shape:{long:1.05,lean:42,hook:1.7,bill:.7,head:1.1,grain:.5},paint:{body:"#cdaa80",wing:"#a86a45",tips:"#3a3230",back:"#a86a45",head:"#8f959c",crown:"#8f959c",throat:"#ddd0ba",breast:"#d3b48c",tail:"#8f959c",tailTip:"#26262a",beak:"#4a5260",legs:"#cfae3a",ring:"#cfae3a"},size:{beak:20.8,beakWidth:10.6,beakDepth:11.5,leg:39.1,wing:241,tip:123.2,inner:118.4,tail:154.5,weight:183.2},sizeFrom:"AVONET"},{id:"killdeer",name:"Killdeer",scientific:"Charadrius vociferus",parent:"charadriidae",shape:{lean:14,tibia:1.2,fork:-.4},paint:{body:"#ece9e3",wing:"#8a7058",tips:"#45392f",bar:"#ece9e3",back:"#8a7058",crown:"#8a7058",head:"#ece9e3",brow:"#26241f",collar:"#26241f",rump:"#b8693a",tail:"#96653f",beak:"#232323",legs:"#b59a8c",ring:"#b3382a"},size:{beak:21.5,beakWidth:3.5,beakDepth:4.2,leg:34.4,wing:158.8,tip:83.5,inner:75.2,tail:85.8,weight:96.4},sizeFrom:"AVONET"},{id:"kiskadee",name:"Great kiskadee",scientific:"Pitangus sulphuratus",parent:"tyrannidae",shape:{lean:24},paint:{body:"#dcbf35",wing:"#8d6242",tips:"#7d5438",back:"#8b7350",crown:"#1f1d1c",brow:"#ece9e3",mask:"#1f1d1c",throat:"#ece9e3",breast:"#dcbf35",belly:"#dcbf35",tail:"#865c3e",beak:"#1a1a1a",legs:"#26241f"},size:{beak:29.3,beakWidth:10.1,beakDepth:9.1,leg:25.8,wing:111.9,tip:20.6,inner:92.5,tail:84.8,weight:62.9},sizeFrom:"AVONET"},{id:"koel",name:"Asian koel",scientific:"Eudynamys scolopaceus",alsoCalled:["Eudynamys orientalis"],parent:"cuculidae",way:"song",shape:{lean:16},paint:{body:"#1d2230",wing:"#1c212e",tips:"#1b1f2a",beak:"#a9b08e",legs:"#5b6470",iris:"#b8281e"},size:{beak:32.1,beakWidth:10.3,beakDepth:10.6,leg:31,wing:196.4,tip:62.4,inner:136.4,tail:179.7,weight:194.9},sizeFrom:"AVONET"},{id:"kookaburra",name:"Laughing kookaburra",scientific:"Dacelo novaeguineae",parent:"alcedinidae",shape:{lean:38,head:1.3,flat:1.05},paint:{body:"#ddd8cd",wing:"#6b5342",tips:"#55443a",coverts:"#6d8f9e",back:"#6b5342",head:"#dfdace",crown:"#7a6350",mask:"#55443a",belly:"#e2ddd2",tail:"#a86d45",tailTip:"#e4e1da",beak:"#3a3632",bill:"#55504a",legs:"#8d8672"},size:{beak:68.6,beakWidth:22.6,beakDepth:24.4,leg:26.8,wing:216.1,tip:62.5,inner:152.3,tail:153.1,weight:333.8},sizeFrom:"AVONET"},{id:"lapwing",name:"Southern lapwing",scientific:"Vanellus chilensis",parent:"charadriidae",shape:{lean:14,tibia:1.8,crest:.4},paint:{body:"#a39c94",wing:"#857d75",tips:"#232427",patch:"#ece9e3",coverts:"#6d8073",head:"#a5a19c",throat:"#232427",collar:"#a5a19c",breast:"#232427",belly:"#ece9e3",tail:"#ece9e3",tailTip:"#232427",beak:"#b8453a",bill:"#232427",legs:"#b8453a",iris:"#b3281e"},size:{beak:35.1,beakWidth:6.4,beakDepth:7.1,leg:74.6,wing:226,tip:72.7,inner:153.7,tail:101.3,weight:327},sizeFrom:"AVONET"},{id:"laridae",name:"Gulls and terns",scientific:"Laridae",parent:"charadriiformes",typical:"herring-gull",way:"gull"},{id:"laughing-dove",name:"Laughing dove",scientific:"Spilopelia senegalensis",alsoCalled:["Streptopelia senegalensis"],parent:"columbidae",way:"pair",shape:{head:.78,neck:.2,lean:12,fork:-.5},paint:{body:"#b98e7e",wing:"#9a7059",tips:"#51494a",coverts:"#8d99a6",head:"#bf9490",collar:"#54413a",belly:"#e2d6ce",tail:"#7d7473",tailEdge:"#e9e5e0",beak:"#3a3736",legs:"#a5564d"},size:{beak:17.8,beakWidth:2.7,beakDepth:3,leg:18.9,wing:132.2,tip:45.1,inner:86.9,tail:108.5,weight:82.1},sizeFrom:"AVONET"},{id:"laughing-gull",name:"Laughing gull",scientific:"Leucophaeus atricilla",alsoCalled:["Larus atricilla"],parent:"laridae",shape:{thick:.8,long:1.18,deep:.85,neck:.5,lean:4,head:.86,hook:.3},paint:{body:"#ecebe6",wing:"#6f747a",tips:"#232427",back:"#6f747a",head:"#26272b",throat:"#26272b",tail:"#efeeea",rump:"#efeeea",beak:"#7d2a24",legs:"#4a2a28"},size:{beak:44.1,beakWidth:5.1,beakDepth:10.2,leg:44.8,wing:298.4,tip:166.5,inner:123.2,tail:111.8,weight:307.4},sizeFrom:"AVONET"},{id:"lesser-black-backed-gull",name:"Lesser black-backed gull",scientific:"Larus fuscus",parent:"laridae",shape:{thick:.8,long:1.18,deep:.85,neck:.5,lean:4,head:.86,hook:.35},paint:{body:"#ecebe6",wing:"#4e5258",tips:"#232427",tipSpot:"#ecebe6",back:"#4e5258",tail:"#efeeea",rump:"#efeeea",beak:"#d9a92e",bill:"#cf7a2c",legs:"#d8b03a",iris:"#e2d79a"},size:{beak:62.3,beakWidth:7.9,beakDepth:15.8,leg:61.5,wing:412.2,tip:235.5,inner:174.5,tail:147,weight:762.4},sizeFrom:"AVONET"},{id:"light-vented-bulbul",name:"Light-vented bulbul",scientific:"Pycnonotus sinensis",parent:"pycnonotidae",shape:{lean:22},paint:{body:"#b3b0a5",wing:"#98a05e",tips:"#7f874f",back:"#98988a",crown:"#1f1f20",nape:"#ece9e3",head:"#2a2a2a",throat:"#ece9e3",breast:"#c9c5b8",belly:"#dddacf",tail:"#8a9154",beak:"#1f1f20",legs:"#26241f"},size:{beak:17.9,beakWidth:4.4,beakDepth:4.9,leg:21.6,wing:86.7,tip:17.8,inner:68.1,tail:82.1,weight:34.2},sizeFrom:"AVONET"},{id:"little-cormorant",name:"Little cormorant",scientific:"Microcarbo niger",parent:"phalacrocoracidae",shape:{lean:42,neck:3.2,slender:.45,tucks:!0,hook:.6,long:1.15},paint:{collar:"#26282a",body:"#26282a",wing:"#2c2f30",tips:"#222425",throat:"#8d8a80",beak:"#55503f",legs:"#26241f"},size:{beak:34.6,beakWidth:7.2,beakDepth:11.3,leg:36,wing:196.4,tip:65,inner:129.5,tail:131.4,weight:427},sizeFrom:"AVONET"},{id:"little-egret",name:"Little egret",scientific:"Egretta garzetta",parent:"ardeidae",shape:{long:1.15,wide:.8,deep:.78,neck:4.2,lean:24,head:.62,tibia:2.8,slender:.74,arm:1.2,fan:.6},paint:{body:"#f0efeb",wing:"#efeeea",tips:"#ecebe7",beak:"#232427",legs:"#26262a",iris:"#dcd08a"},size:{beak:94.6,beakWidth:8.9,beakDepth:11.3,leg:98.8,wing:252.5,tip:82.8,inner:167.2,tail:94.2,weight:312},sizeFrom:"AVONET"},{id:"little-owl",name:"Little owl",scientific:"Athene noctua",parent:"strigidae",shape:{owl:!0,lean:48,head:1.35,broad:1.15,flat:.6,hook:1.4,bill:.55,eye:1.05,spots:.5},paint:{body:"#b8a78f",wing:"#7a6854",tips:"#655545",back:"#7a6854",head:"#8f7d68",brow:"#e4dccb",throat:"#e4dccb",breast:"#c3b59d",belly:"#dbd1bf",tail:"#7a6854",beak:"#cfc48a",legs:"#ddd3c2",iris:"#e0c338",face:"#b5a68e"},size:{beak:18.8,beakWidth:7.8,beakDepth:11.4,leg:32.6,wing:157,tip:50,inner:107,tail:74.2,weight:168.9},sizeFrom:"AVONET"},{id:"long-eared-owl",name:"Long-eared owl",scientific:"Asio otus",parent:"strigidae",shape:{owl:!0,lean:56,head:1.35,broad:1.12,flat:.58,hook:1.4,bill:.45,ears:1.1,grain:.65},paint:{body:"#b0946d",wing:"#857055",tips:"#5f4f3d",back:"#7d6a52",head:"#b8824a",breast:"#b89d75",belly:"#c3ab85",tail:"#96805f",beak:"#26241f",legs:"#d3bd95",iris:"#dc8a2c",face:"#c08a55"},size:{beak:28.3,beakWidth:8.8,beakDepth:12.5,leg:40.1,wing:280.7,tip:115.5,inner:165.2,tail:137,weight:296.6},sizeFrom:"AVONET"},{id:"long-tailed-tit",name:"Long-tailed tit",scientific:"Aegithalos caudatus",parent:"aegithalidae",way:"song",shape:{lean:18,head:1.1},paint:{body:"#d9c4bd",wing:"#3b3536",tips:"#2f2b2c",back:"#55474a",head:"#ece7e0",brow:"#332f30",throat:"#ece7e0",breast:"#e2dad2",belly:"#d6b9b3",tail:"#26262a",tailEdge:"#ece9e3",beak:"#1c1c1c",legs:"#332f2c"},size:{beak:7.6,beakWidth:2.5,beakDepth:3.3,leg:15.9,wing:63.1,tip:14,inner:49.5,tail:87.8,weight:8.6},sizeFrom:"AVONET"},{id:"magnificent-frigatebird",name:"Magnificent frigatebird",scientific:"Fregata magnificens",parent:"fregatidae",paint:{body:"#232326",wing:"#26272a",tips:"#1f2023",throat:"#b3281e",beak:"#8d8f94",legs:"#55403c"},size:{beak:121.9,beakWidth:25.8,beakDepth:22.5,leg:28.9,wing:642,tip:413,inner:232.2,tail:439.8,weight:1490.5},sizeFrom:"AVONET"},{id:"magpie-lark",name:"Magpie-lark",scientific:"Grallina cyanoleuca",parent:"monarchidae",way:"lawn",shape:{lean:14},paint:{body:"#ece9e3",wing:"#212226",bar:"#ece9e3",tips:"#1d1e21",back:"#212226",head:"#ece9e3",crown:"#212226",throat:"#212226",collar:"#212226",tail:"#ece9e3",tailTip:"#212226",beak:"#e2dfd2",legs:"#2a2a2a",iris:"#e2d9a0"},size:{beak:26.2,beakWidth:5.7,beakDepth:5.5,leg:41.7,wing:172.1,tip:46.3,inner:127.8,tail:115.5,weight:82.6},sizeFrom:"AVONET"},{id:"magpie-robin",name:"Oriental magpie-robin",scientific:"Copsychus saularis",parent:"muscicapidae",way:"lawn",shape:{lean:22},paint:{body:"#26282d",wing:"#232428",bar:"#ece9e3",coverts:"#e4e1da",head:"#22252c",breast:"#26282d",belly:"#e4e1da",tail:"#232428",tailEdge:"#ece9e3",beak:"#1c1c1c",legs:"#2a2a2a"},size:{beak:23.2,beakWidth:5.4,beakDepth:5.8,leg:29.5,wing:97.5,tip:18.7,inner:79.2,tail:84,weight:36},sizeFrom:"AVONET"},{id:"magpie",name:"Eurasian magpie",scientific:"Pica pica",parent:"corvidae",shape:{long:1.18,deep:.86,neck:.35,lean:14,fork:-1,tipsFrom:.7},paint:{body:"#1f2023",wing:"#1d3a52",tips:"#e4e3de",coverts:"#1f2023",back:"#1f2023",flank:"#eceae5",belly:"#eceae5",breast:"#1f2023",collar:"#1f2023",vent:"#1f2023",tail:"#1c4a44",beak:"#191919",legs:"#1d1d1d"},size:{beak:40.8,beakWidth:12.4,beakDepth:13.7,leg:49.1,wing:194.5,tip:44.6,inner:149.9,tail:237.4,weight:217.5},sizeFrom:"AVONET"},{id:"mallard-hen",name:"Mallard, female",formOf:"mallard",shape:{neck:.9,lean:4,head:.9,spoon:!0,fan:.8,tucks:!0,slender:.3,grain:.5},paint:{body:"#a08363",wing:"#7d6650",tips:"#655445",bar:"#3a55a0",back:"#80684f",head:"#b09674",crown:"#6d5641",mask:"#55443a",breast:"#96785a",belly:"#b09674",tail:"#b8a488",beak:"#b0762f",legs:"#cf7a2c"}},{id:"mallard",name:"Mallard",scientific:"Anas platyrhynchos",parent:"anatidae",shape:{neck:.9,lean:4,head:.9,spoon:!0,fan:.8,tucks:!0,slender:.3},paint:{body:"#b3afa9",wing:"#857a6f",tips:"#655c54",bar:"#3a55a0",back:"#8f8277",head:"#1f5a3c",crown:"#1f5a3c",throat:"#1f5a3c",nape:"#1f5a3c",collar:"#ece9e3",breast:"#5f3627",belly:"#c3bfb9",flank:"#bab6b0",vent:"#26262a",rump:"#26262a",tail:"#ddd9d2",beak:"#bfae3f",legs:"#cf7a2c"},size:{beak:58.5,beakWidth:20.8,beakDepth:17.8,leg:40.6,wing:263.4,tip:133.5,inner:129.9,tail:86.9,weight:843.4},sizeFrom:"AVONET"},{id:"masked-lapwing",name:"Masked lapwing",scientific:"Vanellus miles",parent:"charadriidae",shape:{lean:14,tibia:2.2},paint:{body:"#ece9e3",wing:"#96846d",tips:"#232427",back:"#96846d",head:"#ece9e3",crown:"#232427",nape:"#232427",mask:"#dcc03a",cheek:"#dcc03a",tail:"#ece9e3",tailTip:"#232427",beak:"#dcc03a",legs:"#a34a42"},size:{beak:38.8,beakWidth:5.6,beakDepth:6.5,leg:76.2,wing:245.7,tip:87.2,inner:154.8,tail:103.8,weight:387},sizeFrom:"AVONET"},{id:"megalaimidae",name:"Asian barbets",scientific:"Megalaimidae",parent:"piciformes",typical:"barbet",way:"song"},{id:"meliphagidae",name:"Honeyeaters",scientific:"Meliphagidae",parent:"passeriformes",typical:"noisy-miner"},{id:"meropidae",name:"Bee-eaters",scientific:"Meropidae",parent:"coraciiformes",typical:"green-bee-eater",way:"song"},{id:"mimidae",name:"Mockingbirds",scientific:"Mimidae",parent:"passeriformes",typical:"mockingbird",way:"song",shape:{lean:20}},{id:"mockingbird",name:"Northern mockingbird",scientific:"Mimus polyglottos",parent:"mimidae",paint:{body:"#a5a29d",wing:"#6b6863",tips:"#54514d",patch:"#ece9e3",back:"#95928d",breast:"#cdc9c2",belly:"#dedbd4",tail:"#54514d",tailEdge:"#ece9e3",beak:"#37332f",legs:"#4a453f",iris:"#b99b3a"},size:{beak:22.1,beakWidth:4.6,beakDepth:5.3,leg:32.2,wing:112.3,tip:23.1,inner:90.5,tail:117.6,weight:48.5},sizeFrom:"AVONET"},{id:"monarchidae",name:"Monarchs",scientific:"Monarchidae",parent:"passeriformes",typical:"magpie-lark"},{id:"monk-parakeet",name:"Monk parakeet",scientific:"Myiopsitta monachus",parent:"psittacidae",shape:{thick:.72,lean:35,hook:1.9,bill:.8,fork:-.8},paint:{body:"#7fa046",wing:"#5f8c46",tips:"#3f5f8c",crown:"#a5a7a4",head:"#a5a7a4",throat:"#b3b4b0",breast:"#b0b0a4",belly:"#a9b75a",tail:"#5f8c46",beak:"#cba98a",legs:"#7d7a74"},size:{beak:22.2,beakWidth:12.9,beakDepth:20.2,leg:16.6,wing:145.2,tip:64.8,inner:80,tail:125.6,weight:120},sizeFrom:"AVONET"},{id:"moorhen",name:"Common moorhen",scientific:"Gallinula chloropus",parent:"rallidae",shape:{neck:.6,lean:4,head:.85,foot:1.5,fan:.6},paint:{body:"#45484e",wing:"#55493c",tips:"#45392f",back:"#57493a",head:"#2f3136",flank:"#ece9e3",vent:"#ece9e3",tail:"#3a332c",beak:"#b8281e",bill:"#dcc03a",legs:"#a5b04a"},size:{beak:33.9,beakWidth:4.3,beakDepth:8.1,leg:45.9,wing:165.5,tip:53,inner:110.5,tail:69,weight:339.6},sizeFrom:"AVONET"},{id:"morepork",name:"Morepork (ruru)",scientific:"Ninox novaeseelandiae",parent:"strigidae",shape:{owl:!0,lean:50,head:1.4,broad:1.12,flat:.6,hook:1.4,bill:.55,eye:1.1,spots:.5},paint:{body:"#96704f",wing:"#65493a",tips:"#553d31",back:"#65493a",head:"#6d503f",breast:"#96704f",belly:"#b08a68",tail:"#65493a",beak:"#75777a",legs:"#b0926f",iris:"#e0c338"},size:{beak:22.8,beakWidth:7.8,beakDepth:12.3,leg:32.5,wing:194.2,tip:64.2,inner:130,tail:118.5,weight:183.4},sizeFrom:"AVONET"},{id:"motacillidae",name:"Wagtails",scientific:"Motacillidae",parent:"passeriformes",typical:"white-wagtail"},{id:"mourning-dove",name:"Mourning dove",scientific:"Zenaida macroura",parent:"columbidae",way:"pair",shape:{head:.75,neck:.25,lean:12,fork:-.9},paint:{body:"#b9a38c",wing:"#9d8e7d",tips:"#6a625b",bar:"#3f3a36",head:"#bba48b",breast:"#c3a792",tail:"#a19280",tailEdge:"#e6e1d8",beak:"#2f2c2a",legs:"#b0574c"},size:{beak:19.6,beakWidth:2.7,beakDepth:3.4,leg:19.6,wing:144.4,tip:53.1,inner:91.6,tail:122.2,weight:118.9},sizeFrom:"AVONET"},{id:"muscicapidae",name:"Chats and flycatchers",scientific:"Muscicapidae",parent:"passeriformes",typical:"european-robin",way:"song"},{id:"mute-swan",name:"Mute swan",scientific:"Cygnus olor",parent:"anatidae",shape:{neck:5,lean:6,head:.52,spoon:!0,slender:.76,arm:1.1},paint:{body:"#f0efeb",wing:"#eeede9",tips:"#ecebe7",mask:"#26262a",beak:"#cf6a2c",legs:"#2a2a2c"},size:{beak:96.1,beakWidth:31,beakDepth:26.4,leg:96.1,wing:581.5,tip:244.9,inner:336.6,tail:198.1,weight:10682},sizeFrom:"AVONET"},{id:"nectariniidae",name:"Sunbirds",scientific:"Nectariniidae",parent:"passeriformes",typical:"purple-sunbird"},{id:"nene",name:"Nēnē (Hawaiian goose)",scientific:"Branta sandvicensis",parent:"anatidae",way:"graze",shape:{neck:2,lean:8,head:.7,spoon:!0,slender:.35,grain:.5},paint:{body:"#9c8e7d",wing:"#75695b",tips:"#4f473f",head:"#201f1f",crown:"#201f1f",throat:"#201f1f",nape:"#c3a878",cheek:"#cbb07f",collar:"#d2bd97",breast:"#b5a792",belly:"#aea08c",vent:"#ece9e3",tail:"#201f1f",beak:"#1c1c1c",legs:"#26262a"},size:{beak:43.8,beakWidth:16.8,beakDepth:13.5,leg:80.9,wing:364,tip:146.8,inner:217,tail:141.6,weight:2044.1},sizeFrom:"AVONET"},{id:"neotropic-cormorant",name:"Neotropic cormorant",scientific:"Phalacrocorax brasilianus",alsoCalled:["Nannopterum brasilianum","Nannopterum brasilianus"],parent:"phalacrocoracidae",shape:{neck:2.6,lean:28,head:.62,hook:.7,slender:.35,fan:.8},paint:{collar:"#26282a",body:"#26282a",wing:"#302e2a",tips:"#26262a",throat:"#b8954a",beak:"#8d8468",legs:"#232323",iris:"#2f7a6a"},size:{beak:62.6,beakWidth:11.9,beakDepth:14.9,leg:48.7,wing:275.4,tip:91.8,inner:191.7,tail:187.2,weight:1239.3},sizeFrom:"AVONET"},{id:"night-heron",name:"Black-crowned night heron",scientific:"Nycticorax nycticorax",parent:"ardeidae",way:"nightwader",shape:{long:1.15,wide:.8,deep:.78,neck:1.4,tucks:!0,lean:20,head:.95,tibia:.8,slender:.05,fan:.6},paint:{body:"#c8cacb",wing:"#8f959b",back:"#1f2a30",crown:"#1f2a30",head:"#e6e4df",breast:"#dcdbd7",belly:"#e2e1dd",tail:"#8f959b",beak:"#1f2023",legs:"#cbb85a",iris:"#b3281e"},size:{beak:80.5,beakWidth:12.1,beakDepth:18.6,leg:69.2,wing:285.7,tip:92.7,inner:187.8,tail:95.8,weight:810},sizeFrom:"AVONET"},{id:"noisy-miner",name:"Noisy miner",scientific:"Manorina melanocephala",parent:"meliphagidae",way:"flock",shape:{lean:18},paint:{body:"#b9b8b4",wing:"#85847c",tips:"#6a6a63",patch:"#a5a04c",back:"#97968f",head:"#c3c2be",crown:"#26262a",cheek:"#26262a",breast:"#b0afab",belly:"#dbdad5",tail:"#83827b",beak:"#dcb435",legs:"#d9ab35",ring:"#dcb435"},size:{beak:24.3,beakWidth:4.1,beakDepth:5.6,leg:30.7,wing:136.1,tip:33.9,inner:102.9,tail:121.3,weight:60.2},sizeFrom:"AVONET"},{id:"openbill",name:"Asian openbill",scientific:"Anastomus oscitans",parent:"ciconiidae",shape:{long:1.15,wide:.8,deep:.78,neck:3.2,lean:20,head:.62,tibia:3.4,slender:.45,fan:.6},paint:{body:"#d8d6d1",wing:"#232427",tips:"#1f2023",coverts:"#d8d6d1",back:"#d8d6d1",tail:"#232427",beak:"#8d8878",legs:"#b58c80"},size:{beak:156.7,beakWidth:21.5,beakDepth:37.7,leg:137.7,wing:397,tip:160.5,inner:238.8,tail:162.4,weight:1590},sizeFrom:"AVONET"},{id:"oriental-magpie",name:"Oriental magpie",scientific:"Pica serica",parent:"corvidae",shape:{long:1.18,deep:.86,neck:.35,lean:14,fork:-1,tipsFrom:.7},paint:{body:"#1f2023",wing:"#1e3f63",tips:"#e4e3de",coverts:"#1f2023",back:"#1f2023",flank:"#eceae5",belly:"#eceae5",breast:"#1f2023",vent:"#1f2023",tail:"#1d3f58",beak:"#191919",legs:"#1d1d1d"},size:{beak:40.8,beakWidth:12.4,beakDepth:13.7,leg:49.1,wing:194.5,tip:44.6,inner:149.9,tail:237.4,weight:217.5},sizeFrom:"AVONET"},{id:"osprey",name:"Osprey",scientific:"Pandion haliaetus",parent:"pandionidae",way:"soar",shape:{long:1.05,lean:36,hook:1.8,bill:.8,arm:1.3},paint:{body:"#ecebe6",wing:"#55463b",tips:"#33291f",back:"#55463b",head:"#ecebe6",mask:"#3f332b",tail:"#8d7a68",beak:"#26241f",legs:"#b0b5b0",iris:"#dcc03a"},size:{beak:47,beakWidth:17.3,beakDepth:19.6,leg:49.8,wing:468.4,tip:204.8,inner:253,tail:201.3,weight:1483.2},sizeFrom:"AVONET"},{id:"pacific-swallow",name:"Pacific swallow",scientific:"Hirundo javanica",alsoCalled:["Hirundo tahitica"],parent:"hirundinidae",shape:{lean:18,fork:.5,foot:.6},paint:{body:"#a89a90",wing:"#2a3350",tips:"#26262d",back:"#26345a",head:"#26345a",crown:"#8f4528",throat:"#8f4528",breast:"#a5988e",belly:"#b3a89e",tail:"#26304a",beak:"#1c1c1c",legs:"#26241f"},size:{beak:12.4,beakWidth:4.3,beakDepth:2.5,leg:10,wing:105.7,tip:56.7,inner:48.9,tail:48,weight:17.8},sizeFrom:"AVONET"},{id:"palm-swift",name:"Asian palm swift",scientific:"Cypsiurus balasiensis",parent:"apodidae",shape:{lean:30,fork:1.1,foot:.5,folds:.8,flat:.9},paint:{body:"#55493f",wing:"#4a4037",tips:"#3b342d",throat:"#7d7265",beak:"#1c1c1c",legs:"#26241f"},size:{beak:6.5,beakWidth:3.5,beakDepth:2.1,leg:9.1,wing:114.7,tip:78.1,inner:36.3,tail:59.9,weight:9.1},sizeFrom:"AVONET"},{id:"palm-warbler",name:"Palm warbler",scientific:"Setophaga palmarum",parent:"parulidae",paint:{body:"#b5a57a",wing:"#857755",tips:"#665b42",crown:"#8f4f2c",brow:"#d9c65a",throat:"#dcc84a",breast:"#c9b872",belly:"#cfc6a8",vent:"#dcc84a",tail:"#6b5f45",beak:"#3b3733",legs:"#3b3733"},size:{beak:12.9,beakWidth:2.8,beakDepth:3.1,leg:19.1,wing:63.7,tip:12.7,inner:50.4,tail:51,weight:10.3},sizeFrom:"AVONET"},{id:"pandionidae",name:"Osprey",scientific:"Pandionidae",parent:"accipitriformes",typical:"osprey"},{id:"paridae",name:"Tits and chickadees",scientific:"Paridae",parent:"passeriformes",typical:"great-tit",way:"song"},{id:"parulidae",name:"New World warblers",scientific:"Parulidae",parent:"passeriformes",typical:"yellow-rumped-warbler",way:"song",shape:{lean:20,grain:.4}},{id:"passerellidae",name:"New World sparrows",scientific:"Passerellidae",parent:"passeriformes",typical:"song-sparrow",way:"flock"},{id:"passeridae",name:"Old World sparrows",scientific:"Passeridae",parent:"passeriformes",typical:"house-sparrow",way:"flock",shape:{lean:20,grain:.3}},{id:"passeriformes",name:"Perching birds",scientific:"Passeriformes"},{id:"pelecanidae",name:"Pelicans",scientific:"Pelecanidae",parent:"pelecaniformes",typical:"brown-pelican"},{id:"pelecaniformes",name:"Pelicans, herons and ibises",scientific:"Pelecaniformes"},{id:"peregrine",name:"Peregrine falcon",scientific:"Falco peregrinus",parent:"falconidae",shape:{long:1.05,lean:42,hook:1.7,bill:.7,head:1.05,grain:.45},paint:{body:"#ddd8cd",wing:"#55606c",tips:"#33393f",back:"#55606c",head:"#26292e",crown:"#26292e",cheek:"#ece9e3",throat:"#ece9e3",breast:"#e6e0d3",belly:"#cfcbc2",tail:"#55606c",tailTip:"#b5b8ba",beak:"#55606c",legs:"#cfae3a",ring:"#cfae3a"},size:{beak:31.1,beakWidth:13.7,beakDepth:15.4,leg:45.1,wing:314.7,tip:165,inner:152.6,tail:143,weight:760},sizeFrom:"AVONET"},{id:"phalacrocoracidae",name:"Cormorants",scientific:"Phalacrocoracidae",parent:"suliformes",typical:"cormorant",way:"perch",shape:{neck:2.6,lean:28,head:.62,hook:.7,slender:.35,fan:.7}},{id:"phasianidae",name:"Pheasants and chickens",scientific:"Phasianidae",parent:"galliformes",typical:"chicken"},{id:"phylloscopidae",name:"Leaf warblers",scientific:"Phylloscopidae",parent:"passeriformes",typical:"chiffchaff"},{id:"picidae",name:"Woodpeckers",scientific:"Picidae",parent:"piciformes",typical:"great-spotted-woodpecker",way:"song"},{id:"piciformes",name:"Woodpeckers and barbets",scientific:"Piciformes"},{id:"pied-crow",name:"Pied crow",scientific:"Corvus albus",parent:"corvidae",shape:{long:1.18,deep:.86,neck:.35,lean:14},paint:{body:"#232428",wing:"#25262b",tips:"#1c1d21",collar:"#e9e7e2",breast:"#e9e7e2",nape:"#e9e7e2",belly:"#232428",beak:"#171717",legs:"#1b1b1b"},size:{beak:60.4,beakWidth:15.6,beakDepth:20.6,leg:61.5,wing:353.3,tip:147.9,inner:205.3,tail:177.2,weight:524},sizeFrom:"AVONET"},{id:"pied-currawong",name:"Pied currawong",scientific:"Strepera graculina",parent:"artamidae",way:"crow",shape:{lean:18},paint:{body:"#212226",wing:"#212226",patch:"#ece9e3",vent:"#ece9e3",tail:"#212226",tailTip:"#ece9e3",beak:"#1a1a1a",legs:"#1c1c1c",iris:"#dcb435"},size:{beak:59.6,beakWidth:14.3,beakDepth:19.8,leg:52.6,wing:260.6,tip:76.7,inner:182.5,tail:193.8,weight:298.9},sizeFrom:"AVONET"},{id:"pied-fantail",name:"Malaysian pied fantail",scientific:"Rhipidura javanica",parent:"rhipiduridae",way:"song",shape:{lean:20,arch:.9,fan:1.7},paint:{body:"#ddd9d0",wing:"#3b3a3a",tips:"#2f2e2e",back:"#3b3a3a",head:"#26262a",throat:"#ece9e3",collar:"#26262a",breast:"#ddd9d0",belly:"#e2ded5",tail:"#2f2e30",tailTip:"#ece9e3",beak:"#1c1c1c",legs:"#1c1c1c"},size:{beak:14,beakWidth:4.5,beakDepth:3.7,leg:16.1,wing:68,tip:10,inner:58,tail:67.3,weight:12.5},sizeFrom:"AVONET"},{id:"pied-myna",name:"Indian pied myna",scientific:"Gracupica contra",alsoCalled:["Sturnus contra"],parent:"sturnidae",shape:{lean:20},paint:{body:"#26262a",wing:"#26262a",tips:"#1f1f22",bar:"#ece9e3",cheek:"#ece9e3",throat:"#26262a",breast:"#26262a",belly:"#d9d3c9",rump:"#ece9e3",vent:"#d9d3c9",tail:"#26262a",beak:"#dc8f3a",legs:"#d9b05a",ring:"#d9782e"},size:{beak:32.8,beakWidth:6.4,beakDepth:7,leg:33,wing:112.2,tip:25.9,inner:89,tail:66.6,weight:84},sizeFrom:"AVONET"},{id:"pigeon-dark",name:"Rock pigeon, dark",formOf:"pigeon",share:3,paint:{body:"#565b65",wing:"#5d626b",tips:"#3b3e45",head:"#40464f",throat:"#3f5a50",collar:"#4a4a60",tail:"#50545d",tailTip:"#2f3136",beak:"#3c3a39",legs:"#b5564a",iris:"#c8671f"}},{id:"pigeon-pied",name:"Rock pigeon, pied",formOf:"pigeon",paint:{body:"#d8d6d1",wing:"#cfccc6",tips:"#6b6d73",head:"#8a7f7a",throat:"#6f7f74",collar:"#8b7f86",tail:"#bdbab5",beak:"#7a6f6a",legs:"#b5564a",iris:"#c8671f"}},{id:"pigeon",name:"Rock pigeon",scientific:"Columba livia",parent:"columbidae",shape:{head:.86,neck:.75,slender:.22,lean:18},paint:{body:"#8a909a",wing:"#a6abb3",tips:"#5c6069",bar:"#3c3f46",head:"#59616c",throat:"#4b6b5e",collar:"#5a5f74",tail:"#8a909a",tailTip:"#45484f",rump:"#c9ccd0",beak:"#4a4745",legs:"#b5564a",iris:"#c8671f"},size:{beak:23.2,beakWidth:4.3,beakDepth:5,leg:26.5,wing:219.6,tip:98.8,inner:120.4,tail:105.5,weight:354.2},sizeFrom:"AVONET",share:6},{id:"podicipedidae",name:"Grebes",scientific:"Podicipedidae",parent:"podicipediformes",typical:"crested-grebe"},{id:"podicipediformes",name:"Grebes",scientific:"Podicipediformes"},{id:"polioptilidae",name:"Gnatcatchers",scientific:"Polioptilidae",parent:"passeriformes",typical:"gnatcatcher"},{id:"pond-heron",name:"Indian pond heron",scientific:"Ardeola grayii",parent:"ardeidae",shape:{long:1.15,wide:.8,deep:.78,neck:1.8,tucks:!0,lean:22,head:.85,tibia:1,slender:.2,fan:.6,grain:.4},paint:{body:"#c9b99a",wing:"#efeeea",tips:"#ecebe7",back:"#7d644a",head:"#b9a27d",breast:"#c9b48d",belly:"#ece9e3",tail:"#efeeea",beak:"#b0a04a",bill:"#26262a",legs:"#a5a04a",iris:"#dcc03a"},size:{beak:72.4,beakWidth:9.3,beakDepth:12.1,leg:57.3,wing:207.4,tip:59.6,inner:147.8,tail:74,weight:253},sizeFrom:"AVONET"},{id:"powerful-owl",name:"Powerful owl",scientific:"Ninox strenua",parent:"strigidae",shape:{owl:!0,lean:52,head:1.05,broad:1.1,flat:.62,hook:1.4,bill:.6,grain:.7},paint:{body:"#ddd5c5",wing:"#65564a",tips:"#55483d",back:"#65564a",head:"#6d5e51",breast:"#ddd3c0",belly:"#e2dacb",tail:"#65564a",beak:"#75777a",legs:"#ddd3c2",iris:"#e0bd30",face:"#8d7f70"},size:{beak:48,beakWidth:15.9,beakDepth:26.1,leg:57.5,wing:400.8,tip:116.8,inner:281.9,tail:261.7,weight:1346},sizeFrom:"AVONET"},{id:"prinia",name:"Plain prinia",scientific:"Prinia inornata",parent:"cisticolidae",shape:{lean:24,arch:.7,fork:-.5},paint:{body:"#b5a183",wing:"#9c8263",tips:"#7d6850",brow:"#dcd0b5",throat:"#dccfb5",breast:"#d9c9a8",belly:"#dcc79f",tail:"#94795a",beak:"#3b3733",legs:"#c29a7a"},size:{beak:12.2,beakWidth:2.3,beakDepth:2.6,leg:18.1,wing:50.4,tip:7.2,inner:43.4,tail:70.8,weight:7},sizeFrom:"AVONET"},{id:"prunellidae",name:"Accentors",scientific:"Prunellidae",parent:"passeriformes",typical:"dunnock"},{id:"psittacidae",name:"African and New World parrots",scientific:"Psittacidae",parent:"psittaciformes",typical:"monk-parakeet",way:"parrot"},{id:"psittaciformes",name:"Parrots",scientific:"Psittaciformes"},{id:"psittaculidae",name:"Old World parrots",scientific:"Psittaculidae",parent:"psittaciformes",typical:"ring-necked-parakeet",way:"parrot"},{id:"pueo",name:"Short-eared owl (pueo)",scientific:"Asio flammeus",parent:"strigidae",shape:{owl:!0,lean:46,head:1.3,broad:1.14,flat:.58,hook:1.4,bill:.45,ears:.18,arm:1.25,grain:.55},paint:{body:"#cdb48c",wing:"#96794f",tips:"#55432f",back:"#8f7450",head:"#c9b08a",mask:"#45382c",breast:"#c0a47a",belly:"#dcc9a5",tail:"#b0925f",beak:"#26241f",legs:"#dccdb0",iris:"#e0c338",face:"#cdb285"},size:{beak:27.3,beakWidth:9,beakDepth:13,leg:42.5,wing:297.2,tip:141,inner:156.2,tail:146.5,weight:322.6},sizeFrom:"AVONET"},{id:"purple-sunbird",name:"Purple sunbird",scientific:"Leptocoma zeylonica",alsoCalled:["Cinnyris jugularis","Cinnyris asiaticus"],parent:"nectariniidae",way:"song",shape:{lean:26,hook:.5},paint:{body:"#d9c85a",wing:"#6b4a35",tips:"#4f3a2d",back:"#6b3226",head:"#3f4a3a",crown:"#4f8a62",throat:"#5f3a6b",breast:"#6b2f2a",belly:"#dcca55",rump:"#6b3a7a",tail:"#26262f",beak:"#1c1c1c",legs:"#1c1c1c"},size:{beak:17,beakWidth:3.1,beakDepth:2.9,leg:15.1,wing:52.3,tip:7.2,inner:44.7,tail:32.6,weight:8.8},sizeFrom:"AVONET"},{id:"pycnonotidae",name:"Bulbuls",scientific:"Pycnonotidae",parent:"passeriformes",typical:"common-bulbul",way:"song"},{id:"racket-tailed-drongo",name:"Greater racket-tailed drongo",scientific:"Dicrurus paradiseus",parent:"dicruridae",shape:{lean:24,crest:.6,fork:1.6},paint:{body:"#1b1e26",wing:"#1c202a",tips:"#1c1e24",beak:"#1c1c1c",legs:"#1c1c1c",iris:"#8f2a1e"},size:{beak:32.5,beakWidth:10,beakDepth:10.7,leg:24.5,wing:142.9,tip:31.1,inner:111.8,tail:204.8,weight:85.8},sizeFrom:"AVONET"},{id:"rainbow-lorikeet",name:"Rainbow lorikeet",scientific:"Trichoglossus moluccanus",alsoCalled:["Trichoglossus haematodus"],parent:"psittaculidae",shape:{thick:.72,lean:35,hook:1.9,bill:.8,fork:-.7},paint:{body:"#4f8c3a",wing:"#4a8a3a",tips:"#33552f",head:"#2f4a9e",throat:"#2f4a9e",nape:"#b5c44a",collar:"#cf5a2a",breast:"#cf5a2a",belly:"#33459a",vent:"#7fa03a",tail:"#4a8a3a",beak:"#c2362a",legs:"#6d6a64",iris:"#b3281e"},size:{beak:24,beakWidth:12,beakDepth:20.8,leg:19,wing:142.8,tip:65.6,inner:77.2,tail:114.8,weight:113.3},sizeFrom:"AVONET"},{id:"rallidae",name:"Rails and coots",scientific:"Rallidae",parent:"gruiformes",typical:"moorhen",way:"water"},{id:"raven",name:"Common raven",scientific:"Corvus corax",parent:"corvidae",shape:{lean:10,head:1.05},paint:{body:"#202126",wing:"#23242a",tips:"#1a1b1f",beak:"#151515",legs:"#1b1b1b"},size:{beak:77,beakWidth:21.9,beakDepth:27.9,leg:67.1,wing:419.7,tip:167.2,inner:252.7,tail:228.7,weight:928},sizeFrom:"AVONET"},{id:"red-bellied-woodpecker",name:"Red-bellied woodpecker",scientific:"Melanerpes carolinus",parent:"picidae",shape:{lean:40,spots:.6},paint:{body:"#c9bfb0",wing:"#55534f",tips:"#2f2e2e",back:"#6b6863",head:"#c9bfb0",crown:"#b8321f",nape:"#b8321f",throat:"#c9bfb0",belly:"#c9a893",tail:"#3b3a3a",beak:"#33353a",legs:"#6b6f6a"},size:{beak:32.6,beakWidth:7.1,beakDepth:7.6,leg:21.1,wing:127.2,tip:35.5,inner:90.4,tail:76.8,weight:69.5},sizeFrom:"AVONET"},{id:"red-billed-blue-magpie",name:"Red-billed blue magpie",scientific:"Urocissa erythroryncha",parent:"corvidae",way:"song",shape:{lean:15,fork:-1},paint:{body:"#d9d6d0",wing:"#4b7fb5",tips:"#3f6c9b",back:"#6f8db0",head:"#1c1d20",throat:"#1c1d20",crown:"#1c1d20",nape:"#cfd3d8",tail:"#4b7fb5",tailTip:"#e9e8e4",beak:"#c8452f",legs:"#c8452f"},size:{beak:38.7,beakWidth:12.1,beakDepth:13,leg:45.3,wing:181.3,tip:35,inner:146.6,tail:366.3,weight:151.5},sizeFrom:"AVONET"},{id:"red-billed-gull",name:"Red-billed gull",scientific:"Larus scopulinus",parent:"laridae",shape:{thick:.8,long:1.18,deep:.85,neck:.45,lean:4,head:.86,hook:.15,tipsFrom:.8},paint:{body:"#efeeea",wing:"#b4babf",tips:"#2d2f32",tipSpot:"#ecebe6",back:"#b4babf",tail:"#efeeea",beak:"#b32a24",legs:"#b32a24",iris:"#ece9e3"},size:{beak:39.6,beakWidth:5.3,beakDepth:10.2,leg:44.3,wing:277.3,tip:146.5,inner:129.8,tail:107.6,weight:269},sizeFrom:"AVONET"},{id:"red-breasted-nuthatch",name:"Red-breasted nuthatch",scientific:"Sitta canadensis",parent:"sittidae",paint:{body:"#c98f62",wing:"#75869a",tips:"#55606d",back:"#75869a",crown:"#1f1f22",mask:"#1f1f22",brow:"#ece9e3",throat:"#e4d9c9",breast:"#c98f62",tail:"#4a525c",beak:"#3b3c42",legs:"#55483b"},size:{beak:14,beakWidth:3.3,beakDepth:3.2,leg:14.5,wing:66.4,tip:17.3,inner:48.9,tail:35.6,weight:9.8},sizeFrom:"AVONET"},{id:"red-crested-cardinal",name:"Red-crested cardinal",scientific:"Paroaria coronata",parent:"thraupidae",way:"flock",shape:{lean:22,crest:.9},paint:{body:"#e2e0db",wing:"#8a8c90",tips:"#67696d",head:"#b8281e",throat:"#b8281e",back:"#8f9195",nape:"#dcdad5",tail:"#55575c",beak:"#a9a39a",legs:"#4a4744"},size:{beak:16.8,beakWidth:6.2,beakDepth:8.5,leg:25.3,wing:98.6,tip:17.3,inner:81.2,tail:85.8,weight:37.8},sizeFrom:"AVONET"},{id:"red-crowned-parrot",name:"Red-crowned parrot",scientific:"Amazona viridigenalis",parent:"psittacidae",shape:{thick:.72,lean:35,hook:1.9,bill:.75},paint:{body:"#5f9440",wing:"#578a3c",tips:"#33457a",patch:"#b32f28",crown:"#b32f28",nape:"#5a6f9a",cheek:"#79a855",tail:"#6a9c45",tailTip:"#a9b75a",beak:"#d8cfae",legs:"#a39e90"},size:{beak:33.5,beakWidth:16.4,beakDepth:27.5,leg:20.1,wing:199,tip:70.9,inner:124.6,tail:99.6,weight:316},sizeFrom:"AVONET"},{id:"red-kite",name:"Red kite",scientific:"Milvus milvus",parent:"accipitridae",shape:{long:1.05,lean:32,hook:1.7,bill:.7,fork:.9,arm:1.35,grain:.35},paint:{body:"#96562f",wing:"#7d5238",tips:"#26211f",patch:"#ddd6c9",head:"#c9c4b9",breast:"#a5623a",belly:"#a86a42",tail:"#b5633a",beak:"#cfae3a",legs:"#cfae3a",iris:"#dcd08a"},size:{beak:40.2,beakWidth:13.2,beakDepth:18.7,leg:52.9,wing:481.5,tip:241.6,inner:241.6,tail:317.3,weight:1071.8},sizeFrom:"AVONET"},{id:"red-tailed-hawk",name:"Red-tailed hawk",scientific:"Buteo jamaicensis",parent:"accipitridae",shape:{long:1.05,lean:42,hook:1.7,bill:.7,arm:1.25,grain:.35},paint:{body:"#e0d6c6",wing:"#6d5644",tips:"#453a32",back:"#6a5443",head:"#7a6350",throat:"#d8cbb8",breast:"#e2d8c9",belly:"#c9b59c",tail:"#a8562f",tailTip:"#ddc9ae",beak:"#26241f",legs:"#cfae3a"},size:{beak:37.6,beakWidth:14.4,beakDepth:20.2,leg:80.9,wing:402.8,tip:139.9,inner:270.8,tail:212.2,weight:1101.2},sizeFrom:"AVONET"},{id:"red-turtle-dove",name:"Red turtle dove",scientific:"Streptopelia tranquebarica",parent:"columbidae",way:"pair",shape:{head:.8,neck:.25,lean:14},paint:{body:"#a86a62",wing:"#9b5a50",tips:"#47403f",head:"#8d939e",collar:"#26272b",breast:"#b0766e",tail:"#757a84",tailTip:"#e4e1da",beak:"#26241f",legs:"#6b4038"},size:{beak:15.7,beakWidth:3.4,beakDepth:3.5,leg:17.1,wing:134.8,tip:53.2,inner:81,tail:82.3,weight:103},sizeFrom:"AVONET"},{id:"red-vented-bulbul",name:"Red-vented bulbul",scientific:"Pycnonotus cafer",parent:"pycnonotidae",shape:{lean:20,crest:.35,grain:.35},paint:{body:"#5d5048",wing:"#55483f",tips:"#443a33",head:"#1f1d1c",throat:"#1f1d1c",breast:"#57493f",belly:"#8c7d71",vent:"#b8281e",rump:"#dcd8d0",tail:"#2c2825",tailTip:"#e4e1da",beak:"#1c1c1c",legs:"#26241f"},size:{beak:19.4,beakWidth:4.8,beakDepth:5.3,leg:21.3,wing:94.5,tip:15.7,inner:78.8,tail:86.2,weight:42.9},sizeFrom:"AVONET"},{id:"red-wattled-lapwing",name:"Red-wattled lapwing",scientific:"Vanellus indicus",parent:"charadriidae",shape:{lean:14,tibia:2.4},paint:{body:"#ece9e3",wing:"#96806a",tips:"#232427",patch:"#ece9e3",back:"#96806a",head:"#232427",crown:"#232427",cheek:"#ece9e3",mask:"#b3281e",throat:"#232427",collar:"#232427",breast:"#232427",belly:"#ece9e3",tail:"#ece9e3",tailTip:"#232427",beak:"#b3281e",bill:"#232427",legs:"#d3b83a"},size:{beak:34.7,beakWidth:5.3,beakDepth:5.4,leg:74.2,wing:208.8,tip:90.6,inner:119,tail:104,weight:181},sizeFrom:"AVONET"},{id:"red-whiskered-bulbul",name:"Red-whiskered bulbul",scientific:"Pycnonotus jocosus",parent:"pycnonotidae",shape:{lean:24,crest:1.1},paint:{body:"#e0dbd2",wing:"#7b6556",tips:"#65534a",back:"#7f6a5a",crown:"#1f1d1c",crest:"#1f1d1c",nape:"#57493f",cheek:"#ece9e3",mask:"#a8342a",belly:"#dcd5ca",vent:"#b8281e",tail:"#65534a",tailTip:"#e4e1da",beak:"#1c1c1c",legs:"#26241f"},size:{beak:17.5,beakWidth:4.5,beakDepth:4.8,leg:20.5,wing:86.8,tip:12.4,inner:74.8,tail:88.1,weight:29.5},sizeFrom:"AVONET"},{id:"red-winged-blackbird",name:"Red-winged blackbird",scientific:"Agelaius phoeniceus",parent:"icteridae",way:"song",shape:{lean:18},paint:{body:"#212124",wing:"#232326",tips:"#1e1e20",coverts:"#b93a22",beak:"#1a1a1a",legs:"#1c1c1c"},size:{beak:22.7,beakWidth:5.6,beakDepth:8.8,leg:28,wing:118,tip:27.8,inner:88.9,tail:88.9,weight:50.8},sizeFrom:"AVONET"},{id:"rhipiduridae",name:"Fantails",scientific:"Rhipiduridae",parent:"passeriformes",typical:"willie-wagtail"},{id:"ring-billed-gull",name:"Ring-billed gull",scientific:"Larus delawarensis",parent:"laridae",shape:{thick:.8,long:1.18,deep:.85,neck:.5,lean:4,head:.86,hook:.25,tipsFrom:.8},paint:{body:"#ecebe6",wing:"#b0b5b9",tips:"#2a2c2f",tipSpot:"#ecebe6",back:"#b0b5b9",tail:"#efeeea",rump:"#efeeea",beak:"#dcbc4a",bill:"#33302c",legs:"#d3c04a",iris:"#e6dfa8"},size:{beak:48.1,beakWidth:6.2,beakDepth:13,leg:51.2,wing:366,tip:205.5,inner:160,tail:133.2,weight:516.3},sizeFrom:"AVONET"},{id:"ring-necked-parakeet",name:"Rose-ringed parakeet",scientific:"Psittacula krameri",alsoCalled:["Alexandrinus krameri"],parent:"psittaculidae",shape:{thick:.72,lean:40,hook:1.9,bill:.8,fork:-1,head:.95},paint:{body:"#7fae3f",wing:"#6f9f3a",tips:"#4f7a35",head:"#86b548",collar:"#26241f",nape:"#b0687a",throat:"#26241f",belly:"#93bb55",tail:"#5f9a72",beak:"#b32f28",legs:"#7d8374",ring:"#cf6a3a"},size:{beak:25.4,beakWidth:14.4,beakDepth:20.8,leg:13.8,wing:155.8,tip:75.3,inner:82.2,tail:215.2,weight:116.1},sizeFrom:"AVONET"},{id:"rook",name:"Rook",scientific:"Corvus frugilegus",parent:"corvidae",shape:{long:1.18,deep:.86,neck:.35,lean:14},paint:{body:"#23222a",wing:"#26252e",tips:"#1d1c23",beak:"#a8a29a",bill:"#6c6762",throat:"#8f8a83",legs:"#1c1c1c"},size:{beak:59.5,beakWidth:14.8,beakDepth:18.3,leg:55.7,wing:312.3,tip:127.8,inner:184.2,tail:166.8,weight:452.1},sizeFrom:"AVONET"},{id:"rooster",name:"Rooster",formOf:"chicken",shape:{neck:1.9,slender:.25,lean:14,comb:1.1,arch:1.9,droop:5.2,fan:.8,tail:1.25,head:.6,long:1.02,scale:1.1,bill:.8,hook:.3},paint:{body:"#5a2413",wing:"#6e2a14",tips:"#8a5a2c",coverts:"#8c2f14",bar:"#1c3a33",head:"#b5651d",crown:"#b3261c",throat:"#b3261c",nape:"#c9791f",collar:"#cf8522",breast:"#1d1c1c",belly:"#1b1a1a",back:"#a8461a",rump:"#c9791f",tail:"#14302c",beak:"#b99a5c",legs:"#a9a07a",iris:"#b8571f"}},{id:"rufous-bellied-thrush",name:"Rufous-bellied thrush",scientific:"Turdus rufiventris",parent:"turdidae",shape:{lean:22},paint:{body:"#7b6b5b",wing:"#6d5e4f",throat:"#b3a898",breast:"#a08c78",belly:"#b8652f",vent:"#b8652f",tail:"#6a5b4c",beak:"#b9a24a",legs:"#7d6f60",ring:"#d8a83a"},size:{beak:25.2,beakWidth:5.3,beakDepth:6.7,leg:33.4,wing:115.5,tip:20.1,inner:95,tail:101.5,weight:69.4},sizeFrom:"AVONET"},{id:"rufous-collared-sparrow",name:"Rufous-collared sparrow",scientific:"Zonotrichia capensis",parent:"passerellidae",shape:{lean:20,grain:.25},paint:{body:"#b3a898",wing:"#8a6a4c",tips:"#655240",collar:"#a5562c",nape:"#a5562c",crown:"#8c8c88",cheek:"#8c8c88",throat:"#e4e1da",back:"#8f7355",tail:"#7a6650",beak:"#55504a",legs:"#b08a72"},size:{beak:13.6,beakWidth:5.3,beakDepth:6.5,leg:23.8,wing:63.9,tip:11.4,inner:56.8,tail:59.4,weight:20.3},sizeFrom:"AVONET"},{id:"sacred-ibis",name:"African sacred ibis",scientific:"Threskiornis aethiopicus",parent:"threskiornithidae",paint:{body:"#ecebe6",wing:"#ecebe6",tips:"#232427",head:"#232427",crown:"#232427",throat:"#232427",nape:"#232427",rump:"#232427",tail:"#ecebe6",beak:"#232427",legs:"#232427"},size:{beak:160.4,beakWidth:16,beakDepth:24.7,leg:106.7,wing:364.2,tip:133.6,inner:233.4,tail:148,weight:1493.2},sizeFrom:"AVONET"},{id:"sayaca-tanager",name:"Sayaca tanager",scientific:"Thraupis sayaca",alsoCalled:["Tangara sayaca"],parent:"thraupidae",way:"song",shape:{lean:20},paint:{body:"#8fa3a8",wing:"#5f8d9c",tips:"#4f7887",back:"#8a9da1",belly:"#b9c4c5",tail:"#5f8d9c",beak:"#4a4d50",legs:"#4a4744"},size:{beak:15.5,beakWidth:6.5,beakDepth:7.2,leg:19.6,wing:90.3,tip:21.1,inner:69,tail:66,weight:32.5},sizeFrom:"AVONET"},{id:"scaly-munia",name:"Scaly munia",scientific:"Lonchura punctulata",parent:"estrildidae",shape:{lean:22,grain:.8},paint:{body:"#8f6846",wing:"#85603f",tips:"#6b4c33",head:"#7a4a2c",throat:"#6b3c22",breast:"#c9b8a0",belly:"#d5c8b2",back:"#85603f",tail:"#94764c",beak:"#3b3c42",legs:"#55585c"},size:{beak:11.8,beakWidth:6.7,beakDepth:7.5,leg:14,wing:52.6,tip:11.9,inner:42.4,tail:39,weight:13.6},sizeFrom:"AVONET"},{id:"scops-owl",name:"Eurasian scops owl",scientific:"Otus scops",parent:"strigidae",shape:{owl:!0,lean:55,head:1.35,broad:1.12,flat:.58,hook:1.4,bill:.5,ears:.6,grain:.7},paint:{body:"#a0968a",wing:"#80766a",tips:"#6a6056",back:"#80766a",breast:"#aba195",belly:"#b8aea1",tail:"#80766a",beak:"#55606a",legs:"#b8aea1",iris:"#e0c338"},size:{beak:17.4,beakWidth:4.8,beakDepth:8.6,leg:26.6,wing:147.2,tip:51,inner:96.2,tail:65.5,weight:92},sizeFrom:"AVONET"},{id:"screech-owl",name:"Eastern screech owl",scientific:"Megascops asio",parent:"strigidae",shape:{owl:!0,lean:52,head:1.45,broad:1.15,flat:.58,hook:1.4,bill:.5,ears:.7,eye:1.05,grain:.7},paint:{body:"#9f9a92",wing:"#85807a",tips:"#6a6560",back:"#85807a",head:"#a09b93",breast:"#b0aba2",belly:"#bdb8ae",tail:"#85807a",beak:"#a5a58a",legs:"#bdb8ae",iris:"#e0c338"},size:{beak:22,beakWidth:6.4,beakDepth:11.8,leg:35.5,wing:168.5,tip:48.4,inner:120.1,tail:77.5,weight:180},sizeFrom:"AVONET"},{id:"scrub-jay",name:"California scrub jay",scientific:"Aphelocoma californica",parent:"corvidae",way:"song",shape:{lean:25},paint:{body:"#c9c6c0",wing:"#4b74a6",tips:"#41648f",back:"#8a857d",head:"#4b74a6",throat:"#e4e2dd",breast:"#cfcbc4",belly:"#cfcbc4",cheek:"#5a6068",tail:"#4b74a6",beak:"#232323",legs:"#2a2a2a"},size:{beak:34,beakWidth:9.1,beakDepth:9.8,leg:42.4,wing:128.5,tip:18,inner:109.8,tail:140.2,weight:85.7},sizeFrom:"AVONET"},{id:"silver-gull",name:"Silver gull",scientific:"Larus novaehollandiae",alsoCalled:["Chroicocephalus novaehollandiae"],parent:"laridae",shape:{thick:.8,long:1.18,deep:.85,neck:.45,lean:4,head:.86,hook:.15,tipsFrom:.8},paint:{body:"#efeeea",wing:"#b4babf",tips:"#2d2f32",tipSpot:"#ecebe6",back:"#b4babf",tail:"#efeeea",rump:"#efeeea",beak:"#b8342a",legs:"#b8342a",iris:"#ece9e3"},size:{beak:39.6,beakWidth:5.3,beakDepth:10.2,leg:44.3,wing:277.3,tip:146.5,inner:129.8,tail:107.6,weight:269},sizeFrom:"AVONET"},{id:"sittidae",name:"Nuthatches",scientific:"Sittidae",parent:"passeriformes",typical:"eurasian-nuthatch",way:"song",shape:{lean:4,head:1.1}},{id:"snowy-egret",name:"Snowy egret",scientific:"Egretta thula",parent:"ardeidae",shape:{long:1.15,wide:.8,deep:.78,neck:4.2,lean:24,head:.62,tibia:2.8,slender:.74,arm:1.2,fan:.6},paint:{body:"#f0efeb",wing:"#efeeea",tips:"#ecebe7",mask:"#dcc03a",beak:"#232427",legs:"#26262a",iris:"#dcd08a"},size:{beak:86.3,beakWidth:9.4,beakDepth:12,leg:93.3,wing:252.8,tip:79.8,inner:167.3,tail:110.3,weight:371},sizeFrom:"AVONET"},{id:"song-sparrow",name:"Song sparrow",scientific:"Melospiza melodia",parent:"passerellidae",way:"song",shape:{lean:20,grain:.4},paint:{body:"#b9ac9a",wing:"#85684c",tips:"#65523f",back:"#8a7259",crown:"#7a5a40",brow:"#a9a59b",breast:"#cfc5b5",belly:"#ddd6c9",tail:"#83684d",beak:"#7a7066",legs:"#b08a72"},size:{beak:13.4,beakWidth:5.3,beakDepth:6.7,leg:21.5,wing:66.3,tip:13.2,inner:52.6,tail:67.2,weight:21.9},sizeFrom:"AVONET"},{id:"song-thrush",name:"Song thrush",scientific:"Turdus philomelos",parent:"turdidae",shape:{lean:22,spots:.1,grain:.8},paint:{body:"#8f7355",wing:"#866b4f",tips:"#6b5541",throat:"#e4d8c2",breast:"#dcc49c",belly:"#ece5d8",tail:"#80664b",beak:"#6b5a48",legs:"#c2a08a"},size:{beak:23.1,beakWidth:5,beakDepth:5.7,leg:31.8,wing:116,tip:35.7,inner:80.5,tail:81.7,weight:67.7},sizeFrom:"AVONET"},{id:"sooty-headed-bulbul",name:"Sooty-headed bulbul",scientific:"Pycnonotus aurigaster",parent:"pycnonotidae",shape:{lean:20,crest:.35},paint:{body:"#8d8074",wing:"#75695c",tips:"#5f554a",crown:"#1f1d1c",mask:"#1f1d1c",throat:"#d5cfc5",breast:"#c2b9ad",belly:"#cfc6ba",vent:"#b8321f",rump:"#dcd8d0",tail:"#4a4037",tailTip:"#e4e1da",beak:"#1c1c1c",legs:"#26241f"},size:{beak:19.4,beakWidth:4.1,beakDepth:4.8,leg:21.9,wing:91.8,tip:14,inner:76.4,tail:82.4,weight:44.3},sizeFrom:"AVONET"},{id:"spot-billed-duck",name:"Eastern spot-billed duck",scientific:"Anas zonorhyncha",alsoCalled:["Anas poecilorhyncha"],parent:"anatidae",shape:{neck:.9,lean:4,head:.9,spoon:!0,fan:.8,tucks:!0,slender:.3,grain:.5},paint:{body:"#75644f",wing:"#5d5042",tips:"#45403a",bar:"#35509a",head:"#ccbfa8",crown:"#45382c",mask:"#45382c",breast:"#96846c",tail:"#3a342e",beak:"#26262a",bill:"#d8b03a",legs:"#cf6a2c"},size:{beak:59.9,beakWidth:20.9,beakDepth:15.8,leg:39.8,wing:268.2,tip:132.2,inner:136,tail:87.2,weight:1156},sizeFrom:"AVONET"},{id:"spotted-dove",name:"Spotted dove",scientific:"Spilopelia chinensis",alsoCalled:["Streptopelia chinensis"],parent:"columbidae",way:"pair",shape:{head:.75,neck:.25,lean:12,fork:-.5,grain:.2},paint:{body:"#a98f84",wing:"#8b7664",tips:"#54483e",head:"#a7a3a1",breast:"#b8948c",collar:"#3a3735",belly:"#b89c94",tail:"#6d5f54",tailTip:"#e6e1d9",beak:"#3b3937",legs:"#a5493f"},size:{beak:19.9,beakWidth:3.5,beakDepth:3.5,leg:19.9,wing:138.8,tip:42,inner:96.7,tail:127.3,weight:159},sizeFrom:"AVONET"},{id:"spotted-eagle-owl",name:"Spotted eagle-owl",scientific:"Bubo africanus",parent:"strigidae",shape:{owl:!0,lean:52,head:1.35,broad:1.14,flat:.58,hook:1.4,bill:.5,ears:.85,grain:.65},paint:{body:"#a59d92",wing:"#7a7268",tips:"#655e55",back:"#7a7268",throat:"#ece6d8",breast:"#b0a89d",belly:"#c3bcb1",tail:"#857d73",beak:"#26241f",legs:"#c3bcb1",iris:"#e0c338",face:"#b0a89c"},size:{beak:38.3,beakWidth:12.3,beakDepth:19.4,leg:61.9,wing:311.4,tip:96,inner:215.4,tail:175.9,weight:645},sizeFrom:"AVONET"},{id:"spotted-owlet",name:"Spotted owlet",scientific:"Athene brama",parent:"strigidae",shape:{owl:!0,lean:50,head:1.4,broad:1.15,flat:.6,hook:1.4,bill:.55,eye:1.05,spots:.5},paint:{body:"#b8aa95",wing:"#7d6c5a",tips:"#655849",back:"#7d6c5a",head:"#8c7a66",brow:"#ece6d8",collar:"#ece6d8",breast:"#c9bda9",belly:"#ddd5c5",tail:"#7d6c5a",beak:"#b5b08a",legs:"#ddd3c2",iris:"#e0c338",face:"#a5957f"},size:{beak:19.7,beakWidth:7.5,beakDepth:11.3,leg:25.6,wing:153,tip:44.5,inner:108.5,tail:74.2,weight:112},sizeFrom:"AVONET"},{id:"spotted-towhee",name:"Spotted towhee",scientific:"Pipilo maculatus",alsoCalled:["Pipilo erythrophthalmus"],parent:"passerellidae",way:"song",shape:{lean:18},paint:{body:"#26262a",wing:"#26262a",tips:"#2f2e30",bar:"#ece9e3",breast:"#26262a",throat:"#1f1f22",flank:"#b5582c",belly:"#ece9e3",vent:"#cf9a62",tail:"#1f1f22",tailEdge:"#ece9e3",beak:"#1f1f22",legs:"#b58a75",iris:"#b8281e"},size:{beak:17.4,beakWidth:6,beakDepth:8,leg:28.4,wing:85.8,tip:11.8,inner:74,tail:99.4,weight:39.3},sizeFrom:"AVONET"},{id:"spotted-wood-owl",name:"Spotted wood owl",scientific:"Strix seloputo",parent:"strigidae",shape:{owl:!0,lean:52,head:1.5,broad:1.16,flat:.55,hook:1.4,bill:.5,spots:.55},paint:{body:"#d3bfa0",wing:"#6d5140",tips:"#55402f",back:"#6d5140",head:"#b57a48",crown:"#6d5140",throat:"#ece6d8",breast:"#d8c4a5",belly:"#ddccb0",tail:"#755a45",beak:"#26241f",legs:"#d3bfa0",iris:"#1f1814",face:"#c08a55"},size:{beak:42.1,beakWidth:13.3,beakDepth:20.4,leg:59.3,wing:354.5,tip:109,inner:245.5,tail:189.1,weight:1011},sizeFrom:"AVONET"},{id:"starling",name:"Common starling",scientific:"Sturnus vulgaris",parent:"sturnidae",shape:{lean:22,head:.95,spots:.6},paint:{body:"#2c2f33",wing:"#3a3633",tips:"#35302c",head:"#2a3038",throat:"#2b3834",breast:"#2d3a35",back:"#333230",tail:"#2f2d2c",beak:"#d8b445",legs:"#a56a4c"},size:{beak:30.2,beakWidth:6.6,beakDepth:6.5,leg:29,wing:128.3,tip:49.2,inner:79.1,tail:65.8,weight:77.1},sizeFrom:"AVONET"},{id:"streak-eared-bulbul",name:"Streak-eared bulbul",scientific:"Pycnonotus blanfordi",alsoCalled:["Pycnonotus conradi"],parent:"pycnonotidae",shape:{lean:20},paint:{body:"#8a7d66",wing:"#776b52",tips:"#5f5542",head:"#8d8069",throat:"#b5aa95",breast:"#a89c86",belly:"#c2b8a0",tail:"#6b6049",beak:"#3b3834",legs:"#5b5148",iris:"#d8dde0"},size:{beak:16.7,beakWidth:3.7,beakDepth:4.5,leg:19,wing:82.6,tip:11.6,inner:70.9,tail:81.6,weight:33.4},sizeFrom:"AVONET"},{id:"strigidae",name:"True owls",scientific:"Strigidae",parent:"strigiformes",typical:"tawny-owl",way:"owl"},{id:"strigiformes",name:"Owls",scientific:"Strigiformes"},{id:"sturnidae",name:"Starlings and mynas",scientific:"Sturnidae",parent:"passeriformes",typical:"starling",way:"flock"},{id:"suliformes",name:"Cormorants and frigatebirds",scientific:"Suliformes"},{id:"sulphur-crested-cockatoo",name:"Sulphur-crested cockatoo",scientific:"Cacatua galerita",parent:"cacatuidae",shape:{thick:.72,lean:30,hook:1.9,bill:.7,crest:1.2,head:1.05},paint:{body:"#ecebe6",wing:"#e9e8e2",tips:"#e6e4da",crest:"#e0cb3a",beak:"#26262a",legs:"#3a3a3c"},size:{beak:49.3,beakWidth:22.4,beakDepth:44.3,leg:28.5,wing:347.3,tip:93.2,inner:266,tail:198.4,weight:720.4},sizeFrom:"AVONET"},{id:"swift",name:"Common swift",scientific:"Apus apus",parent:"apodidae",shape:{lean:30,fork:.7,foot:.5,folds:.8,flat:.9},paint:{body:"#38322c",wing:"#3a342e",tips:"#302b27",throat:"#8d857a",beak:"#1c1c1c",legs:"#26241f"},size:{beak:10.2,beakWidth:4,beakDepth:2.8,leg:8.8,wing:161.3,tip:120.2,inner:48.1,tail:67.4,weight:37.6},sizeFrom:"AVONET"},{id:"swiftlet",name:"Edible-nest swiftlet",scientific:"Aerodramus fuciphagus",alsoCalled:["Aerodramus germani"],parent:"apodidae",shape:{lean:30,fork:.3,foot:.5,folds:.8,flat:.9},paint:{body:"#55493f",wing:"#3b342e",tips:"#332d28",back:"#3b342e",beak:"#1c1c1c",legs:"#26241f"},size:{beak:7,beakWidth:2.3,beakDepth:2,leg:9.5,wing:113,tip:77,inner:36,tail:48.9,weight:10.7},sizeFrom:"AVONET"},{id:"sylviidae",name:"Sylviid warblers",scientific:"Sylviidae",parent:"passeriformes",typical:"blackcap"},{id:"tailorbird",name:"Common tailorbird",scientific:"Orthotomus sutorius",parent:"cisticolidae",shape:{lean:24,arch:.9},paint:{body:"#8a9050",wing:"#7f8648",tips:"#5f6538",head:"#a89078",crown:"#a5552f",throat:"#ddd6c6",breast:"#ddd6c6",belly:"#d5cdb8",tail:"#7f8648",beak:"#6b5648",legs:"#b08a6c"},size:{beak:15.5,beakWidth:2.7,beakDepth:2.6,leg:19.3,wing:45.5,tip:4.8,inner:40.8,tail:47.7,weight:7.5},sizeFrom:"AVONET"},{id:"taiwan-blue-magpie",name:"Taiwan blue magpie",scientific:"Urocissa caerulea",parent:"corvidae",way:"song",shape:{lean:15,fork:-1},paint:{body:"#2f5f9e",wing:"#2f63a8",tips:"#27528c",head:"#1c1d20",throat:"#1c1d20",collar:"#1c1d20",tail:"#2f63a8",tailTip:"#e9e8e4",beak:"#c23a2a",legs:"#c23a2a",iris:"#dccb74"},size:{beak:45.8,beakWidth:13.1,beakDepth:16.6,leg:51.3,wing:198.9,tip:29.5,inner:169.4,tail:386.8,weight:257},sizeFrom:"AVONET"},{id:"tawny-owl",name:"Tawny owl",scientific:"Strix aluco",parent:"strigidae",shape:{owl:!0,lean:50,head:1.6,broad:1.18,flat:.55,hook:1.4,bill:.5,neck:.05,grain:.6},paint:{body:"#a08565",wing:"#7d644b",tips:"#655140",bar:"#d3c3a8",back:"#7a614a",head:"#a89378",crown:"#75604c",throat:"#c3b295",breast:"#b5a083",belly:"#c0ad90",tail:"#857059",beak:"#cfc48a",legs:"#c3b598",iris:"#1f1814"},size:{beak:30.4,beakWidth:8.2,beakDepth:15.2,leg:46.4,wing:264.8,tip:77.7,inner:187.1,tail:171.1,weight:472.5},sizeFrom:"AVONET"},{id:"thraupidae",name:"Tanagers",scientific:"Thraupidae",parent:"passeriformes",typical:"sayaca-tanager"},{id:"threskiornithidae",name:"Ibises",scientific:"Threskiornithidae",parent:"pelecaniformes",typical:"white-ibis",way:"ibis",shape:{long:1.15,wide:.8,deep:.78,neck:2.4,lean:14,head:.62,hook:.85,tibia:1.6,slender:.5,fan:.6,tipsFrom:.88}},{id:"titmouse",name:"Tufted titmouse",scientific:"Baeolophus bicolor",parent:"paridae",shape:{lean:22,crest:.7,head:1.1},paint:{body:"#c9c7c4",wing:"#868b92",tips:"#6b7078",back:"#868b92",crown:"#7d828a",mask:"#1f1f22",cheek:"#ece9e3",throat:"#ece9e3",breast:"#dcd9d4",flank:"#cf9a6e",tail:"#787d85",beak:"#26262a",legs:"#55606a"},size:{beak:13.3,beakWidth:4.9,beakDepth:5.5,leg:20.5,wing:77.9,tip:12.5,inner:65.2,tail:68.6,weight:21.6},sizeFrom:"AVONET"},{id:"tree-sparrow",name:"Eurasian tree sparrow",scientific:"Passer montanus",parent:"passeridae",paint:{body:"#b3a898",wing:"#84593a",tips:"#58432f",bar:"#e4ddd1",back:"#8a6040",head:"#e0dbd1",crown:"#7a4527",nape:"#7a4527",throat:"#26231f",cheek:"#2c2824",breast:"#b8ae9f",belly:"#c6bdaf",tail:"#5f4a39",beak:"#26241f",legs:"#a5806e"},size:{beak:13.2,beakWidth:5.5,beakDepth:6.5,leg:16.4,wing:67.9,tip:16.7,inner:51.2,tail:51,weight:21.4},sizeFrom:"AVONET"},{id:"tree-swallow",name:"Tree swallow",scientific:"Tachycineta bicolor",parent:"hirundinidae",shape:{lean:18,fork:.3,foot:.6},paint:{body:"#ece9e3",wing:"#33404a",tips:"#2a2d33",back:"#2f5f7a",head:"#2f5f7a",crown:"#2f5f7a",throat:"#ece9e3",tail:"#2f3a45",beak:"#1c1c1c",legs:"#26241f"},size:{beak:10.8,beakWidth:3.8,beakDepth:2.8,leg:12.2,wing:115.9,tip:61.3,inner:54.3,tail:54,weight:21.2},sizeFrom:"AVONET"},{id:"trochilidae",name:"Hummingbirds",scientific:"Trochilidae",parent:"apodiformes",typical:"annas-hummingbird"},{id:"troglodytidae",name:"Wrens",scientific:"Troglodytidae",parent:"passeriformes",typical:"wren",way:"song"},{id:"tropical-kingbird",name:"Tropical kingbird",scientific:"Tyrannus melancholicus",parent:"tyrannidae",shape:{lean:30},paint:{body:"#d9c041",wing:"#6d6358",tips:"#554d45",back:"#8c9478",head:"#a3a6a6",mask:"#6d6f70",throat:"#dcdad2",breast:"#a9a85a",belly:"#d9c041",tail:"#554d45",beak:"#1f1d1c",legs:"#26241f"},size:{beak:23.5,beakWidth:9.7,beakDepth:7.4,leg:18.7,wing:108.8,tip:25.5,inner:81.6,tail:91.9,weight:37.4},sizeFrom:"AVONET"},{id:"tropical-mockingbird",name:"Tropical mockingbird",scientific:"Mimus gilvus",parent:"mimidae",paint:{body:"#aaa8a4",wing:"#76736e",tips:"#5d5a56",breast:"#d3d0ca",belly:"#e0ddd7",tail:"#5d5a56",tailTip:"#ece9e3",beak:"#37332f",legs:"#4a453f",iris:"#c9b34a"},size:{beak:22.9,beakWidth:5.1,beakDepth:5.8,leg:33,wing:105.8,tip:23.9,inner:80.7,tail:115.7,weight:52},sizeFrom:"AVONET"},{id:"tropical-screech-owl",name:"Tropical screech owl",scientific:"Megascops choliba",parent:"strigidae",shape:{owl:!0,lean:52,head:1.45,broad:1.15,flat:.58,hook:1.4,bill:.5,ears:.6,eye:1.05,grain:.65},paint:{body:"#a8957d",wing:"#85725c",tips:"#6d5e4c",back:"#85725c",head:"#aa9a85",breast:"#bfae96",belly:"#cfc0a9",tail:"#85725c",beak:"#a5a58a",legs:"#cfc0a9",iris:"#e0c338"},size:{beak:21.8,beakWidth:7,beakDepth:11.7,leg:30,wing:162.8,tip:33.6,inner:124.5,tail:91.3,weight:132},sizeFrom:"AVONET"},{id:"tufted-duck",name:"Tufted duck",scientific:"Aythya fuligula",parent:"anatidae",shape:{head:.95,flat:.9,tail:.7},paint:{body:"#26262a",wing:"#2f2e30",tips:"#26262a",bar:"#e4e1da",flank:"#ece9e3",belly:"#ece9e3",breast:"#1f1f22",head:"#2a2436",tail:"#1f1f22",beak:"#9fb0c2",legs:"#6b7580",iris:"#e2c22e"},size:{beak:43.9,beakWidth:19.5,beakDepth:13.2,leg:31.3,wing:196.9,tip:99,inner:98.6,tail:53.4,weight:701.2},sizeFrom:"AVONET"},{id:"tui",name:"Tūī",scientific:"Prosthemadera novaeseelandiae",parent:"meliphagidae",way:"song",shape:{lean:22},paint:{body:"#22302f",wing:"#1f3a37",tips:"#26262a",coverts:"#ece9e3",throat:"#ece9e3",collar:"#2f4a47",back:"#3f342c",tail:"#1f3a37",beak:"#1a1a1a",legs:"#1f1d1c"},size:{beak:31.3,beakWidth:5.2,beakDepth:5.9,leg:36.5,wing:147.8,tip:29.9,inner:114.2,tail:118.8,weight:105.8},sizeFrom:"AVONET"},{id:"turdidae",name:"Thrushes",scientific:"Turdidae",parent:"passeriformes",typical:"song-thrush",way:"lawn"},{id:"turkey-vulture",name:"Turkey vulture",scientific:"Cathartes aura",parent:"cathartidae",shape:{long:1.05,lean:25,hook:1.4,bill:.8,head:.7,neck:.5,arm:1.3,tipsFrom:.5},paint:{body:"#33291f",wing:"#35291f",tips:"#6d655c",flight:"#857c72",head:"#b34a3f",crown:"#b34a3f",throat:"#b34a3f",tail:"#45382c",beak:"#e6ddc9",legs:"#b59a8c"},size:{beak:51.5,beakWidth:14.3,beakDepth:17.2,leg:54,wing:508.5,tip:135.6,inner:369,tail:244,weight:1518.2},sizeFrom:"AVONET"},{id:"tyrannidae",name:"Tyrant flycatchers",scientific:"Tyrannidae",parent:"passeriformes",typical:"tropical-kingbird",way:"song"},{id:"tytonidae",name:"Barn owls",scientific:"Tytonidae",parent:"strigiformes",typical:"barn-owl"},{id:"ural-owl",name:"Ural owl",scientific:"Strix uralensis",parent:"strigidae",shape:{owl:!0,lean:50,head:1.55,broad:1.16,flat:.55,hook:1.4,bill:.5,grain:.55},paint:{body:"#d8d0c2",wing:"#a09483",tips:"#7d7263",back:"#a09483",head:"#ccc3b3",breast:"#ddd5c8",belly:"#e2dbcf",tail:"#a09483",beak:"#cfb45a",legs:"#ddd5c8",iris:"#1f1814"},size:{beak:38,beakWidth:10.7,beakDepth:18,leg:50.8,wing:352.8,tip:101.5,inner:249.5,tail:259.8,weight:780.6},sizeFrom:"AVONET"},{id:"waterhen",name:"White-breasted waterhen",scientific:"Amaurornis phoenicurus",parent:"rallidae",way:"ibis",shape:{lean:12,neck:.8,arch:.7},paint:{body:"#ece9e3",wing:"#4f5358",tips:"#3f4246",back:"#4f5358",crown:"#4a4e53",nape:"#4a4e53",head:"#ece9e3",breast:"#ece9e3",flank:"#55585c",vent:"#b5602f",tail:"#4a4e53",beak:"#b5b04a",legs:"#cfb84a"},size:{beak:37.1,beakWidth:4.4,beakDepth:8.8,leg:50.8,wing:147,tip:33.7,inner:111.5,tail:57.6,weight:180},sizeFrom:"AVONET"},{id:"waxbill",name:"Common waxbill",scientific:"Estrilda astrild",parent:"estrildidae",shape:{lean:18,grain:.3},paint:{body:"#a5907c",wing:"#8c7965",tips:"#75654f",mask:"#bf3227",throat:"#ddd5c9",belly:"#b8604f",tail:"#6f5f4e",beak:"#c23a2a",legs:"#4a423b"},size:{beak:9.7,beakWidth:4.8,beakDepth:5.9,leg:13.6,wing:46.6,tip:8,inner:39.4,tail:49.3,weight:8.3},sizeFrom:"AVONET"},{id:"western-gull",name:"Western gull",scientific:"Larus occidentalis",parent:"laridae",shape:{thick:.8,long:1.18,deep:.85,neck:.5,lean:4,head:.9,hook:.35},paint:{body:"#ecebe6",wing:"#60656b",tips:"#26272a",tipSpot:"#ecebe6",back:"#60656b",tail:"#efeeea",rump:"#efeeea",beak:"#dba52a",bill:"#cf6a2c",legs:"#cf9f90",iris:"#cfc48a"},size:{beak:64.8,beakWidth:8.5,beakDepth:18.3,leg:64.2,wing:397.5,tip:200.6,inner:193,tail:145.2,weight:922.8},sizeFrom:"AVONET"},{id:"western-screech-owl",name:"Western screech owl",scientific:"Megascops kennicottii",parent:"strigidae",shape:{owl:!0,lean:52,head:1.45,broad:1.15,flat:.58,hook:1.4,bill:.5,ears:.6,eye:1.05,grain:.7},paint:{body:"#9a9389",wing:"#7d766d",tips:"#655f58",back:"#7d766d",head:"#9a9389",breast:"#aba499",belly:"#b8b1a5",tail:"#7d766d",beak:"#3a3835",legs:"#b8b1a5",iris:"#e0c338"},size:{beak:24.4,beakWidth:6.8,beakDepth:12.7,leg:39.9,wing:176.8,tip:47.9,inner:128.8,tail:85.2,weight:141.8},sizeFrom:"AVONET"},{id:"whistling-duck",name:"Lesser whistling duck",scientific:"Dendrocygna javanica",parent:"anatidae",shape:{head:.9,neck:1.6,slender:.4},paint:{body:"#a5683c",wing:"#55443a",tips:"#2f2b29",coverts:"#8f4526",crown:"#6b523f",head:"#c9ae8a",throat:"#d9c6a5",breast:"#b88a58",belly:"#a5602f",flank:"#b3764a",tail:"#33292a",beak:"#4a4d55",legs:"#55606a"},size:{beak:43.5,beakWidth:15.7,beakDepth:13.1,leg:41.6,wing:193.8,tip:62.8,inner:128,tail:51.2,weight:519.6},sizeFrom:"AVONET"},{id:"white-breasted-nuthatch",name:"White-breasted nuthatch",scientific:"Sitta carolinensis",parent:"sittidae",paint:{body:"#e4e1da",wing:"#75808c",tips:"#4f565f",back:"#75869a",crown:"#1f1f22",nape:"#1f1f22",head:"#ece9e3",throat:"#ece9e3",breast:"#e8e5de",vent:"#9c5a3a",tail:"#3f454c",beak:"#3b3c42",legs:"#55483b"},size:{beak:19.1,beakWidth:4,beakDepth:4.2,leg:18.5,wing:88.6,tip:27.6,inner:60.9,tail:48.8,weight:21},sizeFrom:"AVONET"},{id:"white-crowned-sparrow",name:"White-crowned sparrow",scientific:"Zonotrichia leucophrys",parent:"passerellidae",shape:{lean:20,grain:.25},paint:{body:"#a8a096",wing:"#7d6852",tips:"#5f5143",bar:"#e2dcd0",back:"#8d7a66",crown:"#e9e6df",brow:"#26241f",cheek:"#a5a29c",tail:"#6f6050",beak:"#cf9a5c",legs:"#b08a72"},size:{beak:15.4,beakWidth:4.5,beakDepth:6,leg:22.8,wing:78.7,tip:18.5,inner:60.9,tail:70.6,weight:28},sizeFrom:"AVONET"},{id:"white-eared-bulbul",name:"White-eared bulbul",scientific:"Pycnonotus leucotis",parent:"pycnonotidae",shape:{lean:22},paint:{body:"#b3a48f",wing:"#8d7c66",tips:"#6d6050",head:"#26231f",cheek:"#ece9e3",throat:"#26231f",breast:"#bfb19c",vent:"#d8b43a",tail:"#57493c",tailTip:"#e4e1da",beak:"#1f1d1c",legs:"#2a2723"},size:{beak:15.8,beakWidth:4.1,beakDepth:4.9,leg:20,wing:84.6,tip:14.2,inner:71.1,tail:83.2,weight:27.1},sizeFrom:"AVONET"},{id:"white-eye",name:"Warbling white-eye",scientific:"Zosterops japonicus",alsoCalled:["Zosterops simplex"],parent:"zosteropidae",way:"song",shape:{lean:16,head:1.05},paint:{body:"#d2cdb8",wing:"#8c9a4c",tips:"#6d7644",back:"#8c9a4c",head:"#94a34d",throat:"#cfc85c",breast:"#d5cfbc",tail:"#7c8648",beak:"#3a3d42",legs:"#5f6a78",ring:"#f2f1ec"},size:{beak:13.4,beakWidth:2.8,beakDepth:2.9,leg:17.1,wing:56.8,tip:11.3,inner:45.5,tail:41.6,weight:11.3},sizeFrom:"AVONET"},{id:"white-ibis",name:"American white ibis",scientific:"Eudocimus albus",parent:"threskiornithidae",shape:{long:1.15,wide:.8,deep:.78,neck:2.4,lean:14,head:.62,hook:.85,tibia:1.8,slender:.5,fan:.6,tipsFrom:.9},paint:{body:"#f0efeb",wing:"#efeeea",tips:"#232427",mask:"#cf6a55",beak:"#cf6a55",legs:"#cf7a68",iris:"#a5c0dc"},size:{beak:144.1,beakWidth:12.2,beakDepth:17,leg:90.4,wing:280.2,tip:97.2,inner:179.3,tail:102.4,weight:889.7},sizeFrom:"AVONET"},{id:"white-stork",name:"White stork",scientific:"Ciconia ciconia",parent:"ciconiidae",shape:{long:1.15,wide:.8,deep:.78,neck:3.4,lean:18,head:.58,tibia:4,slender:.5,arm:1.3,fan:.6},paint:{body:"#efeeea",wing:"#232427",tips:"#1f2023",coverts:"#efeeea",back:"#efeeea",tail:"#efeeea",beak:"#b8382a",legs:"#b8382a"},size:{beak:189.1,beakWidth:23.5,beakDepth:33.1,leg:217.2,wing:565.6,tip:260.2,inner:306.8,tail:249.8,weight:3445.8},sizeFrom:"AVONET"},{id:"white-tern",name:"White tern",scientific:"Gygis alba",parent:"laridae",way:"tern",shape:{lean:10,head:1.1,fork:.3,eye:1.3},paint:{body:"#f0efeb",wing:"#efeeea",tips:"#ecebe7",beak:"#22262c",legs:"#55636f",ring:"#26262a"},size:{beak:49.7,beakWidth:4.3,beakDepth:7.1,leg:13.8,wing:251.8,tip:169.2,inner:82.5,tail:103.8,weight:117},sizeFrom:"AVONET"},{id:"white-throated-kingfisher",name:"White-throated kingfisher",scientific:"Halcyon smyrnensis",parent:"alcedinidae",shape:{lean:38,head:1.35},paint:{body:"#6d3a24",wing:"#2f8fae",tips:"#26241f",coverts:"#55321f",back:"#2f8fae",head:"#6d3a24",throat:"#ece9e3",breast:"#ece9e3",belly:"#6d3a24",tail:"#2f8fae",beak:"#b8382a",legs:"#b8382a"},size:{beak:59.8,beakWidth:13.7,beakDepth:14.3,leg:15,wing:113.2,tip:24.5,inner:88.7,tail:78.3,weight:91.4},sizeFrom:"AVONET"},{id:"white-throated-sparrow",name:"White-throated sparrow",scientific:"Zonotrichia albicollis",parent:"passerellidae",shape:{lean:20,grain:.35},paint:{body:"#a39a8c",wing:"#8a5f3f",tips:"#5a4536",bar:"#ece9e3",back:"#8a6043",crown:"#26241f",brow:"#ece9e3",head:"#a09a90",throat:"#f0ede6",breast:"#a5a096",belly:"#d5d0c6",tail:"#6b5240",beak:"#8a8d94",legs:"#c29a85"},size:{beak:13.6,beakWidth:5.1,beakDepth:6.3,leg:23,wing:72.8,tip:14.3,inner:58.1,tail:70.4,weight:24.4},sizeFrom:"AVONET"},{id:"white-wagtail",name:"White wagtail",scientific:"Motacilla alba",parent:"motacillidae",way:"lawn",shape:{lean:8,fan:.7},paint:{body:"#e4e3df",wing:"#55585d",tips:"#3f4146",bar:"#ece9e3",back:"#8d9095",head:"#ece9e3",crown:"#1d1f22",nape:"#1d1f22",throat:"#1d1f22",collar:"#1d1f22",tail:"#1d1f22",tailEdge:"#ece9e3",beak:"#232323",legs:"#232323"},size:{beak:16.1,beakWidth:3.4,beakDepth:3.5,leg:23.4,wing:87,tip:27.4,inner:59.7,tail:86.8,weight:23.9},sizeFrom:"AVONET"},{id:"willie-wagtail",name:"Willie wagtail",scientific:"Rhipidura leucophrys",parent:"rhipiduridae",way:"lawn",shape:{lean:22,arch:.4},paint:{body:"#1f2023",wing:"#26241f",tips:"#2a2724",brow:"#ece9e3",belly:"#ece9e3",breast:"#ece9e3",collar:"#1f2023",tail:"#1f2023",beak:"#1a1a1a",legs:"#1c1c1c"},size:{beak:18.1,beakWidth:5.1,beakDepth:4.1,leg:26.1,wing:99,tip:19.5,inner:81,tail:101.5,weight:27.4},sizeFrom:"AVONET"},{id:"wood-duck",name:"Australian wood duck",scientific:"Chenonetta jubata",parent:"anatidae",way:"graze",shape:{neck:1.3,lean:12,head:.75,spoon:!0,slender:.35,grain:.35},paint:{body:"#a9a8a5",wing:"#8c8d90",tips:"#2f2f31",patch:"#ece9e3",head:"#55382a",crown:"#55382a",nape:"#2f2520",throat:"#55382a",breast:"#8d7b6d",belly:"#26262a",tail:"#26262a",beak:"#3a3632",legs:"#4a443c"},size:{beak:36.5,beakWidth:13.6,beakDepth:9.7,leg:47.8,wing:258.8,tip:121.2,inner:136.5,tail:93.7,weight:807.5},sizeFrom:"AVONET"},{id:"woodpigeon",name:"Common wood pigeon",scientific:"Columba palumbus",parent:"columbidae",shape:{head:.72,neck:.6,slender:.18,lean:12},paint:{body:"#8e959f",wing:"#878b91",tips:"#44474d",patch:"#e9e9e6",head:"#76808d",breast:"#b08f92",belly:"#a9a2a6",collar:"#e9e9e6",tail:"#878d95",tailTip:"#37393e",beak:"#d9a13f",legs:"#b5564a",iris:"#e6d9a0"},size:{beak:27.8,beakWidth:8,beakDepth:7.8,leg:31.5,wing:246.4,tip:101.4,inner:145,tail:153.2,weight:490},sizeFrom:"AVONET"},{id:"woodswallow",name:"Ashy woodswallow",scientific:"Artamus fuscus",parent:"artamidae",way:"air",shape:{lean:24},paint:{body:"#a3938c",wing:"#6b6b75",tips:"#55555f",head:"#6b6b75",throat:"#6b6b75",breast:"#a89890",tail:"#4a4a55",tailTip:"#d9d6d0",beak:"#9fb0c2",legs:"#55585c"},size:{beak:20.9,beakWidth:7.4,beakDepth:7.9,leg:17.4,wing:131.9,tip:63.9,inner:68.2,tail:54.9,weight:39.8},sizeFrom:"AVONET"},{id:"wren",name:"Eurasian wren",scientific:"Troglodytes troglodytes",alsoCalled:["Troglodytes hiemalis"],parent:"troglodytidae",shape:{lean:26,arch:1.2,tail:.9,grain:.5},paint:{body:"#8f6846",wing:"#7a5538",tips:"#60432d",brow:"#d8c6a8",throat:"#c2a583",breast:"#b39270",belly:"#a5835f",tail:"#7a5538",beak:"#4d3d30",legs:"#9c7a5c"},size:{beak:13.8,beakWidth:2.5,beakDepth:2.7,leg:17.6,wing:48.5,tip:7.6,inner:40.7,tail:30.5,weight:9.7},sizeFrom:"AVONET"},{id:"yellow-legged-gull",name:"Yellow-legged gull",scientific:"Larus michahellis",parent:"laridae",shape:{thick:.8,long:1.18,deep:.85,neck:.5,lean:4,head:.86,hook:.35,tipsFrom:.78},paint:{body:"#ecebe6",wing:"#969ca3",tips:"#2a2c2f",tipSpot:"#ecebe6",back:"#969ca3",tail:"#efeeea",rump:"#efeeea",beak:"#dba52a",bill:"#cf5a2c",legs:"#dbb03a",iris:"#e2d79a"},size:{beak:67.6,beakWidth:8.6,beakDepth:18.2,leg:66,wing:422.8,tip:231.2,inner:191.5,tail:163,weight:1111.9},sizeFrom:"AVONET"},{id:"yellow-rumped-warbler",name:"Yellow-rumped warbler",scientific:"Setophaga coronata",parent:"parulidae",paint:{body:"#a5a29a",wing:"#6b7079",tips:"#4a4d55",bar:"#ece9e3",back:"#7d8086",crown:"#7d8086",throat:"#ece9e3",breast:"#8a8a88",flank:"#e2c832",belly:"#e4e1da",rump:"#e2c832",tail:"#3f4249",beak:"#1c1c1c",legs:"#1c1c1c"},size:{beak:12.6,beakWidth:3.4,beakDepth:3.4,leg:18.1,wing:71.6,tip:17.6,inner:54.1,tail:56.3,weight:11.9},sizeFrom:"AVONET"},{id:"yellow-vented-bulbul",name:"Yellow-vented bulbul",scientific:"Pycnonotus goiavier",parent:"pycnonotidae",shape:{lean:22},paint:{body:"#b8ab98",wing:"#857760",tips:"#6d6250",back:"#8c7f69",head:"#ddd8cd",crown:"#5a4a3a",mask:"#2f2822",throat:"#e4e0d6",belly:"#d6cfc0",vent:"#d8c23e",tail:"#776a55",beak:"#26241f",legs:"#3a3632"},size:{beak:18.5,beakWidth:4.3,beakDepth:5,leg:20.9,wing:87,tip:12.9,inner:75.9,tail:77.2,weight:27.8},sizeFrom:"AVONET"},{id:"zebra-dove",name:"Zebra dove",scientific:"Geopelia striata",parent:"columbidae",shape:{head:.8,neck:.2,lean:12,fork:-.6,grain:.45},paint:{body:"#9c8b7a",wing:"#8d7c6b",tips:"#5c5047",head:"#98a3ad",throat:"#a9b2b8",collar:"#8b8680",breast:"#b98f82",belly:"#cdbdad",tail:"#7d6e60",tailTip:"#ddd6cb",beak:"#6a7a86",legs:"#a35a52"},size:{beak:17.2,beakWidth:2.5,beakDepth:2.9,leg:15.5,wing:97,tip:27.1,inner:70.6,tail:95,weight:56.6},sizeFrom:"AVONET"},{id:"zosteropidae",name:"White-eyes",scientific:"Zosteropidae",parent:"passeriformes",typical:"white-eye"}],wd={body:"Body, and all without a color",beak:"Beak",legs:"Legs and feet",head:"Head",crown:"Top of the head",nape:"Back of the neck",throat:"Throat",cheek:"Cheek",brow:"Stripe over the eye",mask:"Stripe through the eye",collar:"Ring around the neck",face:"An owl's face",crest:"Crest",bill:"Tip of the beak",iris:"Eye",ring:"Ring around the eye",breast:"Breast",belly:"Belly",flank:"Sides",vent:"Under the tail",back:"Back",rump:"Over the tail",wing:"Wings",coverts:"Front of the wing",flight:"Back of the wing",patch:"Patch on the open wing",bar:"Bars across the wing",tips:"Outer part of the wing",tipSpot:"Spots at the wing tips",tail:"Tail",tailTip:"Tip of the tail",tailEdge:"Sides of the tail"},ho={lean:[0,70,0,"How upright it stands, in degrees"],head:[.4,2,1,"Size of the head"],wide:[.6,1.5,.94,"Width of the body"],long:[.6,1.6,1.1,"Length of the body"],deep:[.6,1.5,.92,"Depth of the body"],neck:[0,16,0,"Length of the neck beyond a songbird's, in body sizes"],slender:[0,.95,.5,"How thin a long neck is"],tibia:[0,8,0,"Length of the thighs beyond a songbird's, in body sizes"],foot:[.3,2,1,"Size of the feet"],bill:[.2,2,1,"Length of the beak beside what it measures"],thick:[.3,2,1,"Thickness of the beak"],hook:[-1,2,0,"How far the beak bends down"],tail:[.1,2,1,"Length of the tail beside what it measures"],fork:[-3,3,0,"Above 0 a forked tail, below 0 a pointed one"],fan:[.2,2,1,"Width of the tail"],arch:[0,3,0,"How high the tail stands"],droop:[0,8,0,"How far a high tail bends back down"],arm:[.5,2,1,"Length of the inner wing"],chord:[.4,2,1,"Width of the wing"],folds:[.2,1.5,1,"Length of the folded wing"],tipsFrom:[.3,1,.62,"Where on the wing its tips begin"],crest:[0,3,0,"Height of the crest"],ears:[0,2,0,"Height of an owl's ear tufts"],comb:[0,2,0,"Size of a rooster's comb"],eye:[.5,2,1,"Size of the eyes"],broad:[.6,1.8,1,"Width of the head"],flat:[.3,1.4,1,"How far the face comes forward"],grain:[0,1,0,"How clearly each feather shows"],spots:[0,1,0,"Pale spots"],scale:[.1,3,1,"Size of the whole bird beside what it measures"]},vd={owl:"The round face of an owl",tucks:"Holds a long neck in an S",spoon:"A beak that widens toward its tip, like a duck's"},fo={beak:"Beak from the skull to its tip",beakWidth:"Width of the beak",beakDepth:"Depth of the beak",leg:"Lower leg",wing:"Folded wing from the wrist to its tip",tip:"How far the wing's tip reaches past its first secondary feather",inner:"Folded wing from the wrist to the first secondary feather",tail:"Tail",weight:"Weight in grams"},Zi=n=>n.normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase().replace(/\([^)]*\)/g," ").replace(/[’'`]/g,"").replace(/[^\p{L}\d]+/gu," ").replace(/\b(ssp|subsp|var|cf|aff|sp|spp)\b/g," ").replace(/\s+/g," ").trim();function Oo(n){const e=new Map(n.map(A=>[A.id,A])),t=A=>e.get(A.formOf??A.parent??"");function i(A,_,u=new Set){if(!(!A||u.has(A)))return u.add(A),A[_]??i(e.get(A.typical??""),_,u)??i(t(A),_,u)}function a(A){const _=i(A,"way"),u=i(A,"paint"),h=i(A,"size");return _&&u&&h?{...i(A,"shape"),way:_,paint:u,size:h}:null}const s=new Map,r=new Map;for(const A of n)if(!A.formOf)for(const _ of[A.scientific,A.name,...A.alsoCalled??[]])_&&!s.has(Zi(_))&&s.set(Zi(_),A);const o=new Set(n.map(A=>A.typical)),l=[...n].sort((A,_)=>Number(o.has(_.id))-Number(o.has(A.id)));for(const A of l)if(A.size&&A.scientific)for(const _ of[A.scientific,...A.alsoCalled??[]]){const u=Zi(_).split(" ")[0];r.has(u)||r.set(u,A)}const c=(A,_)=>{const u=A&&a(A);return u?{...A,look:u,..._&&{like:_}}:null},f=A=>c(e.get(A));function g(A){const _=Zi(A).split(" "),u=s.get(_.join(" "));if(u)return u.typical&&!u.size?c(u,u.typical):c(u);const h=_.length>2?s.get(_.slice(0,2).join(" ")):void 0;if(h)return c(h);const w=_.length>1?r.get(_[0]):r.get(_[0])??void 0;return w?{...c(w,w.id),name:A,scientific:void 0,alsoCalled:void 0}:null}function d(A){const _=e.get(A),u=n.filter(h=>h.formOf===A);return _?_.paint?[_,...u]:u.length?u:[_]:[]}function p(A){const _=[];for(let u=e.get(A);(u=u&&t(u))&&!_.includes(u);)u.size||_.push(u);return _}return{list:n,byId:e,birdBy:f,birdOf:g,formsOf:d,groupsOf:p,lookOf:a}}const yt=Oo(_d),{birdBy:I0,birdOf:Md,formsOf:L0,groupsOf:N0}=yt,xd=_d.filter(n=>n.size&&!n.formOf);const yd=.85,Sd=`
  float dots(vec2 p) { vec2 c = floor(p), f = fract(p) - 0.5, o = fract(sin(vec2(dot(c, vec2(12.99, 78.23)), dot(c, vec2(39.35, 11.14)))) * 4375.5) - 0.5; return 1.0 - smoothstep(0.1, 0.26, length(f - o * 0.5)); }
  vec3 marked(vec3 k, vec4 at, float dist) {
    float close = 1.0 - smoothstep(5.0, 14.0, dist);
    if (close <= 0.0 || at.w < 0.5) return k;
    vec2 on = vec2(atan(at.x, at.z - 1.0) * 3.2, at.y);
    // Each feather's edge is a little darker, in rows like the tiles of a roof.
    vec2 q = on * vec2(1.5, 1.7); float row = floor(q.y); vec2 f = vec2(fract(q.x + mod(row, 2.0) * 0.5) - 0.5, fract(q.y));
    k *= 1.0 - close * ((uMarks.x * 0.45 + 0.03) * smoothstep(0.42, 0.72, length(f * vec2(1.0, 0.75))));
    return mix(k, vec3(0.86, 0.83, 0.76), close * uMarks.y * dots(on * 1.25));
  }`,jA=`
  uniform vec3 uSun, uBeam, uShade, uHaze; uniform float uStorm, uFar; uniform vec2 uMarks;
  varying vec3 vColor; varying vec3 vOut; varying float vDist; varying vec4 vAt;
  ${Sd}
  void main() {
    vec3 n = normalize(gl_FrontFacing ? vOut : -vOut), k = vColor;
    k = marked(k, vAt, vDist);
    vec3 c = k * (uShade * (0.68 + 0.16 * n.y) + uBeam * 0.45 * max(dot(n, uSun), 0.0) * (1.0 - uStorm * 0.75));
    gl_FragColor = vec4(mix(c, uHaze, smoothstep(uFar * 0.32, uFar * 1.25, vDist)), 1.0);
  }`,$A=`
  attribute vec3 aColor; attribute float aLimb; attribute vec4 aGo;
  varying vec3 vColor; varying vec3 vOut; varying float vDist; varying vec4 vAt;
  void swing(inout vec3 p, inout vec3 n, vec3 o, float a) { float s = sin(a), c = cos(a); p -= o; p.yz = vec2(c * p.y - s * p.z, s * p.y + c * p.z); n.yz = vec2(c * n.y - s * n.z, s * n.y + c * n.z); p += o; }`,e0=`
    vColor = aColor * instanceColor; vOut = mat3(instanceMatrix) * n;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(p, 1.0);
    vDist = -mv.z; gl_Position = projectionMatrix * mv;`;function t0(n,e,t){return new yi({side:li,uniforms:{...t,uBelly:{value:e.belly*yd},uWing:{value:new dt(e.shoulder,e.wrist,e.high,e.tip)},uNeck:{value:new dt(e.neck[0],e.neck[1],e.hip[0],e.hip[1])},uBend:{value:new ke(...e.bend)},uMarks:{value:new ke(n.grain??0,n.spots??0)}},fragmentShader:jA,vertexShader:`
  attribute vec3 aOpen, aFan, aAt; attribute float aBend; uniform vec4 uWing, uNeck; uniform vec2 uBend; uniform float uBelly;
  ${$A}
  void main() {
    float fold = min(1.0, aGo.x); vec3 q = position, n = normal, o = aOpen, on = aFan;
    if (aLimb > 0.5 && aLimb < 1.5) {
      // A beat starts at the shoulder and the hand follows late, so the wing bends on its way up.
      float e = sign(o.x), beat = step(0.0, aGo.y), d = max(0.0, abs(o.x) - uWing.x), hand = max(0.0, abs(o.x) - uWing.y), a = d - hand;
      float u = mix(0.13, sin(aGo.y) * 0.72 + 0.14, beat), v = mix(-0.03, u * 0.35 + sin(aGo.y - 1.15) * 0.75, beat), up = o.y - uWing.z;
      float tuck = beat * max(0.0, cos(aGo.y)) * 0.35;
      o = vec3(e * (min(abs(o.x), uWing.x) + cos(u) * a + cos(v) * hand * (1.0 - tuck)), uWing.z + up + sin(u) * a + sin(v) * hand, o.z + tuck * hand * 0.45);
      float s = hand > 0.0 ? v : u; on = vec3(on.x * cos(s) - e * on.y * sin(s), on.y * cos(s), on.z);
    }
    vec3 p = mix(o, q, fold); n = normalize(mix(on, n, fold));
    if (aBend > 0.0) {
      // The neck turns and pushes forward little by little from the chest up.
      vec3 c = vec3(0.0, mix(0.0, uNeck.x, fold), mix(p.z, uNeck.y, fold));
      float s = sin(aGo.z * fold * aBend), k = cos(aGo.z * fold * aBend), z = p.z - c.z; p.xz = vec2(p.x * k + z * s, z * k - p.x * s + c.z); n.xz = vec2(n.x * k + n.z * s, n.z * k - n.x * s);
      p.z += min(0.0, aGo.w) * fold * aBend;
      swing(p, n, c, -max(0.0, aGo.w) * uBend.x * aBend * fold);
    }
    // It rests on its belly, and its feet stay where they are.
    if (aLimb > 3.5) p.y += max(0.0, aGo.x - 1.0) * uBelly;
    // Down to the ground: the body tips over its legs, and the neck reaches farther.
    if (aLimb < 3.5 && aGo.w > 0.0) swing(p, n, vec3(0.0, uNeck.z, uNeck.w), -aGo.w * uBend.y * fold);
    vAt = vec4(aAt, aLimb < 3.5 ? 1.0 : 0.0);${e0}
  }`})}const i0={at:"qPg617QAmvDC2n/8R/yq3vwAcfei38/+GfWQ1V8Ak+wc23v7G/WP1UMAmuwf22D7Svyp3uAAePel37T+q/g415kAofDF2mT82Ps15C8BnvnP5EgAN/3O4/QAuvrE4x0Agvqk5L0Arfj85dH/+fub6L0A0fuN6M0APPw66LsA3/sS6MMA1fs25EsBl/nM5GMAGP3h5dQBzvzI5ZwByvx75sQBpPxu5qEBxfx65t8Bnfxs5rwBd/wR59QBcvwS58EBtP475GsDr/435MAC6fxD5FQD4vxI5KQCC/5O2ckFDf4W2QADv/+r3CQFv/+D3OwCUP9h2c8FUv8o2f8C2/7N2M0F3f6X2OcCwP+l3AkFv/+D3NACC/5J2a4FDf4W2eQCzfrR0q0DzPho01T/Lv1A1Q0EaPt31S0AOP7E4jQDz/264hgCM/3d4lUDzfzn4j8CYPzl4qQC/vso45UB1PrO0pID0/hq0zn/Of3b4joD0/zp4iQCNP091fEDb/t61RIAPP1d5lgCNP1S5jICj/3y5WkCe/3d5TgCnfy/0q8EkvzV0sUA2v2t0+wE0v210yQB//2B4oED+P2M4mkCJP195HcDH/155NYCwvxw4i8DuPyJ4h8CpPy90pQEmfzX0qoA4v2r09EE2f230wkB7fsa4/8BO/q44+gAg/dU1AMC3/Bp13b90/uL2cgB2vbO2pT+3/oy42YBUflQ5EwAcfjx058BrfHL1gn9tvaO03cB5e8W17n8OfdQ02kBT/Cw1qT8uPz23KgB6fi53UD/J/rn1Z4BAfQF2Iv9qva+1FABR/BA2Nb88PsZ4+MBQfq748wADf0K45sBVvtU45EAV/zv5kUB+PsK5ywBkfyZ5kQBEfyi5iQBZ/x04rUCX/uv4oABuvjm0mwCdfST1Mb93/vk1P0C8/et1dH+Xf1M2BoDJPqb2LH/bfxy4poCZvux4mUBY/1K2P8CK/qd2Jb/5fvi1OIC+vew1bb+wPjk0lACfPSV1Kv9g/1e4n8Cdvxo4ksBfft54gsChPoM49YAf/8Z0wkGfv/w0hYCPACE1aIFPgBk1R4Csf814YcDqf9F4SgCvf404YEDtP5F4SgCN/6Y1ZMFNf551R4C9v4f0+gF9P770voBOwB/1YYFPgBk1QIC6gqQ1V8AcBMc23v7uwOq3vwAkgii38/+Wgc617QAaQ/C2n/8WAc415kAYg/F2mT8uAOp3uAAiwil37T+5wqP1UMAaRMf22D7KwQ15C8BZQbP5EgAywLO4/QASQXE4x0AfgWi5KIATwf+5bb/xwM66LsAIwQS6MMADASZ6NkAOQSL6OgALgQ25EsBbAbM5GMAPgN65t8BZgNs5rwBOAN75sQBXwNu5qEB6gLh5dQBNAPI5ZwBiwMR59QBkQMS58EB+AFO2ckF9gEW2QADGgND5FQDIANI5KMCTgE75GsDUwE35MACKAHT2OkFJgGY2AMDRACr3CQFRACD3OwCQwCl3AkFRACD3NACKAHN2M0FJgGX2OcC9wFJ2a4F9gEW2eQCNQXR0q0DNgdo01T/0ALd4lUDNgPn4j8CywHE4jQDNAK64hgC1QJA1Q0EmgR31S0AqQPo4r8CCwQl47AByQLb4joDLwPp4iQCLwXO0pIDMAdq0zn/zgI91fEDlAR61RIAdALy5WkChwLd5TgCxwJd5lgCzwJS5jICZgO/0q8EcAPV0sUASANy4koDUQOH4joCCgKD4psDEQKJ4oQCKAKt0+wEMAK10yQBXwO90pQEagPX0qoAIQKr09EEKgK30wkBTgP33MMBHwe23Vv/fwhU1AMCIw9p13b9FQQa4/8BxwW44+gAIwUy42YBsQZQ5EwAkgfx058BVQ7L1gn9TQmO03cBHhAW17n8WQm+1FABvA9A2Nb8yghQ02kBtA+w1qT8EwQZ4+MBwgW748wALQSJ2awBIwnS2nn+8wIJ44ABpwRY43YAcgOZ5kQB8gOi5iQBqQPw5ikBBQQN5xEBIwTk1P0CDwit1dH+SQfm0mwCjguT1Mb9mwN04rUCpASv4oABpQJM2BoD3wWb2LH/lQNy4poCnASx4mUBQwfk0lAChwuV1Kv9HQTi1OICCAiw1bb+nwJK2P8C2AWd2Jb/gAJe4n8CjQNo4ksBhQR54gsCfwUM49YAUgA64aMDWgBF4UQCx/+E1aIFxf9k1R4CDQEj0wQGDgH70hYCRgE04YEDTgFF4SgCggAV0+4FhADx0voBywGT1XgFzgF51QIClP537R8HaNFyARIEUvzO7EwGks/pAqcEfvp67cgF7s9JBDQF7/6K75IHatNGAQAE8Pjc8I4FBtOPBhsGr/pV+dgINtsGB0sGBvfd9xUFC9hxCqcHcPWCArwEauBrEAgKzfbqAnYINuMtDiQJ+PQ1B1kFr+OfEbIKgPXTBvEGyeSHEEIKi/5J7VcHaNE+AUoE5v5c78oHatMSATgEdfpM7QAG7s8VBGwFSvyg7IQGks+1At8E5fit8MUFBtNbBlMGnfom+QoJNtvSBoMG9Pat90cFC9g9Ct8HbwF37R8Hmi5yARIEFAGK75IHmCxGAQAEhQV67cgFFTBJBDQFsAPO7EwGcDDpAqcEEgfc8I4F/CyPBhsGUwVV+dgIzCQGB0sG/Ajd9xUF+CdxCqcHNgnqAnYIzBwtDiQJrApTAuMEmR83EEAKgwrTBvEGOhuHEEIKCws1B1kFVByfEbIKdwFJ7VcHmi4+AUoEuAOg7IQGcDC1At8EjQVM7QAGFTAVBGwFHAFc78oHmCwSATgEHQet8MUF/CxbBlMGZgUm+QoJzCTSBoMGDgmt90cF+Cc9Ct8HWviS+C4IvvLDAvsFqvoK+W8K7/VnAtIFpflf9+EIwfNNAWUF7/UvAAwISvPpCfUIJfi2/qsKHPYECBEI5fZwAAsKfPXSCekIn/U6AmAI7PPGC5QJXQZf9+EIQgxNAWUFWAUK+W8KEwpnAtIFqQeS+C4IRA3DAvsF3Qe2/qsK5gkECBEIEwovAAwIuAzpCfUIBgl2AP4JhwrcCc8IZAo6AmAIFwzGC5QJTfr39IcIV/CVAUoFpPge9rgHTu9EA/gF4/rc9TIJgvH1AW4Fgvhi+4sJu/JuB74H6/bV+n0HHfC3B90HfPaB/3EI2PIbDH8J5fbv+n8G/ul1BBoGJfYB/L0FkunGBaIG4Pdl/CMIZezbBEAG0Pc8+6oHc+sQBPAFrvRgA1AFzeteDGIJcvVnA5IHBe6NCwwJR/SxBvcEMu0FD1MKwPaj+t4Ek92fFJQLN/dK9qIEz9nrFIsLSvZQ9uED+9niFfMLKfWg/fMCSeAsFkUMVvVZAJgDpOJwFf4LoPU9/skDeeJ2FJcL5vcI9CYFMtplEyQL8/aJ83sEpdl+FJYLYvVm+DoD9t1uFesLGvUW/qwCaeJ5FeEL4PeI9FIFldsyEsgKE/cf9LoEB9v2EhcLJvaj9RUEONyzE18LAvUo/r4CVOL2FM0LyfaJ+zIF6eDjEv8K0fVR/iIEpuK4E00L0PQRAbUC2+PUFNYLl/X698EDbd5lEvMKg/eB+LQFjd+1EEQKUPeJ9AsFttxsEC8K8vUr/8AEz+OpEv4K8/RR/+wCCOMxFJwLwvQyAvkCn+QfFKsLhvWg+dwDp965EGQKavbB+0UFzeDDDxkKofaa+P4EL95UD9UJwPT6/xEDeePCEkcLB/UYAq8DaOXzEjYLgfXB+fsDrN9CD+gJ0/WU/g4FruP2D0QKt/Yt+UkFAODyDWEJAvVd/qAD9uL7ELAK0vTCApED+eWLEioLifZs+1oFBOF7DSwJYPW9/fMDkuKkDwgKvvbO/NgFbuJtDSMJDvVlAPsDhOT1EKoKuvXGAH0FjuXCDysK9/Q4AxsE2uYWEvsK2/Ur/KoENuInDL0IMPUL/b8DNeJcDTkJkfbW/MMFl+OpC4gIzPS9AegDWeVfEIgKbfUCAoUFy+Z8DysK6/RKBLsE2OenEesKhPX6/GkEUuOaCjoI0Paw/YgGqeWzCdoHIPaU/EIF4OO1Cd0HmvTzAvMDWuZWDzsKUfVDAyAGb+hiDtcJkvQlBpwEPOkJEckKq/XE+7UER+VICGkHMvd2/OcG4eeABxYHcfYV+6QF5+UwB/gGpvSkA08EbOj+DhYKWfWkA8UGserTDboJVfSoBmQEburyENwKY/Yc+7wF3OeaBXMGm/TKA/gEGOp8DbcJbPfw/IcHjeo/BrEGXPWmAycHNOyRDFYJOPQWB5UEdOsQEKAKOPdm+ywHgOyeA+EFs/UO/rIF/OurBhsH5vdN/FAIIe7HA+8F5/SjApkFke2vCrQIn/XYAqMHpe8TCnQITPSVBlUFPO/gDfoJcPcF+8wHXe9YAnoFrfbv+t0GNu6jApkFA/bp+zgGue3JAw8Gs/dP/I4Ii/A9A9QFhPWeAg8IevFLCUEILfVWAH0Gr+6LB68HIvQmBqQFXPDgDLIJ/fY++SYHG/LPABgFg/gK+10JPPW4AXEFUvja+FwIn/P6/8AEA/XJ/0UGPfL5Bq0HefZKAFcJp/XbBp8HUPS6BMEGsPNsC3MJIAXc9TIJgA71AW4FXwce9rgHtBBEA/gFtQX39IcIrA+VAUoFbAdo+3kJSA14B6QHFwnV+n0H5g+3B90HhgmB/3EIKg0bDH8JHgnv+n8GBRZ1BBoGMwg8+6oHkBQQBPAFIwhl/CMInhPbBEAG3QkB/L0FcBbGBaIGdgptA4kH/hGYC/IIVAtgA1AFNhReDGIJvAuxBvcE0RIFD1MKuAlQ9uEDCCbiFfMLzAhK9qIENCbrFIsLQwmj+t4EcCKfFJQLwwqn/eQCuR82FisMrApZAJgDXh1wFf4LEAmJ83sEXSZ+FJYLHQgI9CYF0SVlEyQLSwpD/rsDih2BFH0LoQpm+DoDDCJuFesL6AoW/qwCmR15FeEL3Qmj9RUEyiOzE18L8Agf9LoE/CT2EhcLIgiI9FIFbiQyEsgKOQmJ+zIFGh/jEv8KAQso/r4Crx32FM0LSQpL/jEEXB2uE2cLMwsRAbUCJxzUFNYLswiJ9AsFTCNsEC8KgAiB+LQFdSC1EEQKawr698EDliFlEvMKKAol/84ENByfEhgLJwtL//kC+xwmFLYLQAsyAvkCYxsfFKsLYgma+P4E1CFUD9UJmAnB+0UFNR/DDxkKfAqg+dwDXCG5EGQKQgv6/xEDiRzCEkcL/AoYAq8DmxrzEjYLSwkt+UkFAyDyDWEJMAqU/g4FVBz2D0QKggrB+fsDVyBCD+gJAAtd/qADDB37ELAKMQvCApEDCRqLEioLRQnO/NgFlB1tDSMJogq9/fMDcR2kDwgKeQls+1oF/h57DSwJMArMAHEFdRrMDxEK9QplAPsDfhv1EKoKCws4AxsEKBkWEvsKcQnW/MMFbBypC4gI0woL/b8DzR1cDTkJKAor/KoEzB0nDL0IfQoIAnoFOBmHDxEKNgu9AegDqRpfEIgKFwtKBLsEKhinEesK4wmU/EIFIxy1Cd0HMwmw/YgGWRqzCdoHfgr6/GkEsRyaCjoIaQvzAvMDqBlWDzsKsQpDAyAGlBdiDtcJcAslBpwExhYJEckKkQkV+6QFGxowB/gG0Qh2/OcGIhiABxYHWArE+7UEvBpICGkHqgqkA8UGURXTDboJdgueA1gElhf0DjAKrguoBmQElRXyENwKoAkc+7wFJxiaBXMGuwjD+/4GfxaABWUGjQqsAx4HzxOcDD0JZwvKA/gE6xV8DbcJygsWB5UEjxQQEKAKHQhN/FAI4hHHA+8FUAoO/rIFBxSrBhsHyghm+ywHghOeA+EFfQrSAq0HXhAJCo4INQudAqMFcRKlCs4ItwuVBlUFxhDgDfoJ/wnp+zgGSRLJAw8GVgnv+t0GzRGjApkFkggF+8wHphBYAnoFUAhP/I4IeA89A9QFfwqeAg8IiQ5LCUEI1QpWAH0GUxGLB68H4QsmBqQFpw/gDLIJsAfa+FwIYwz6/8AEgAcK+10Jxgq4AXEFBgk++SYH6A3PABgF/wrJ/0UGxg35Bq0HiglKAFcJXArbBp8Hsgu6BMEGUgxsC3MJzfp+87sIH/QA95wBaPgK9ZwHu/Io+WsCj/vg9KAJxPXH9+4B8fQNAesGWvIpBOMGuPhn/JYKPvb+/sgEOfarAfQJm/VgBOEGnvSkBRsILfRACGYIdATg9KAJPgrH9+4BmwcK9ZwHRw0o+WsCNgV+87sI5AsA95wBSwdn/JYKxAn+/sgEEQsNAesGqQ0pBOMG4wmlAf8JaApWBPwGZQukBRsI1gtACGYIAfxv8EAIgvOv9k8B2fny8aYHTfK9+BkCWP3p8TEJV/Vn950BOPfT9w4HS/HG/RcE8vro+NUK5PVH/lsEzfUQ/2UHr/E2BMMGZPeX/0wK3vRKBLMG/PQaBD4IsPKhCGYIqwLp8TEJqwpn950BKQby8aYHtg29+BkCAgRv8EAIgAyv9k8BEQXo+NUKHwpH/lsEygjT9w4HuA7G/RcENgoQ/2UHVA42BMMGtgiS/1kKJQtABM0GBwsaBD4IUw2hCGYILfz87tgHL/GG897/Ef5s9F4KQvUj91sBfv4F76cIRfOz8pD/OPg09lMH5u8b+9kCCvxi+DULPPVX+wQDJfYG/6cHpvDwAhUGrffU/+EKHfT6AiIGWvUjBVYJu/I+CBcIhAEF76cIvgyz8pD/8gFs9F4KwQoj91sB1QP87tgH1A6G897/+QNi+DULxwpX+wQDywc09lMHHBAb+9kC3gkG/6cHXA/wAhUGVgjU/+EK5Qv6AiIGqAojBVYJSA0+CBcIlPlZ9/YIwfNDAX8FmPoE+YQK8PVcAuwFR/iM+EIIv/K5AhUGDviw/roKHPb6BysIuweM+EIIRA25AhUGawUE+YQKEwpcAuwFbgZZ9/YIQQxDAX8F9Qew/roK5gn6BysIqvrx9psJGvLfAukFlPgY9s4HT+86AxIGP/rx9J4IV/CLAWQF0Pbp+pEG/ulrBDQGu/c2+7wHc+sGBAoGyvdg/DQIZezRBFkGEPb7+84Fk+m7BbwGOvZJ9vYD+tnXFQ0MJvdE9rgEztngFKULX/b2+68E6eDHE1gL5faE85IEptlzFLAL2PcD9D4FMtpaEz4LT/Vh+E4D991jFQUMFfae9SsEOdyoE3kLBPcZ9NEEB9vrEjEL0feD9GkFldsoEuIKtPaE+0MF6eDYEhkLQfeE9CIFttxiEEkKcPd7+MgFjt+qEF4KhfX099UDbd5bEg0LjvaU+BIFL95JD+8JcvWa+e8Dp96vEH4KbfW7+Q0ErN83DwIKpPYn+VwFAODoDXsJp/bI/OgFb+JjDT0JSfW4/QIEkuKZDyIKdPZn+2sFBOFwDUUJe/bQ/NMFl+OfC6IIGfUG/c4DNeJSDVMJxfUm/LsEN+IcDNcICvaP/FIF4OOqCfcHufaq/ZcGqeWoCfQHbvX0/HkEUuOQClQIXPYQ+7UF6OUlBxIHHPdw/PgG4ed1BzAHlfW++8UER+U9CIMHTvYW+84F3OeQBY0GMve9+xAHhOl1BX8G0PdH/GAIIe68AwkGnPUJ/sAF/OugBjUHI/dh+z0HgOyUA/sF7vXj+0gGue2+AykGmPbp+u4GNu6ZArMFXPf/+t4HXe9NApQFnfdK/J8Ii/AyA+4FQPjU+HAIoPPv/9oEbvgE+28JPfWtAYsF6vY4+ToHG/LEADIFxAXx9J4IrA+LAWQFbwcY9s4HtBA6AxIGWQXx9psJ6A3fAukFMgnp+pEGBRZrBDQG8wn7+84FcBa7BbwGOAhg/DQInRPRBFkGSAg2+7wHkBQGBAoG3AhE9rgENCbgFKULyQlJ9vYDCCbXFQ0MpAn2+68EGR/HE1gLKwgD9D4F0SVaEz4LHgmE85IEXSZzFLALtAph+E4DDCJjFQUMMQiD9GkFbiQoEuIK/wgZ9NEE/CTrEjEL7Qme9SsEyiOoE3kLTwmE+0MFGR/YEhkLfgr099UDlSFbEg0Lkgh7+MgFdSCqEF4KwgiE9CIFTCNiEEkKkAqa+e8DWyGvEH4KdQmU+BIF1CFJD+8JXwkn+VwFAyDoDXsJlgq7+Q0EViA3DwIKjwln+2sF/h5wDUUJuQq4/QIEcR2ZDyIKWwnI/OgFlB1jDT0JPQom/LsEzB0cDNcI6QoG/c4DzR1SDVMJhwnQ/NMFaxyfC6IIlQr0/HkEsRyQClQISQmq/ZcGWRqoCfQH+QmP/FIFIxyqCfcHbQq++8UEvBo9CIMH5whw/PgGIRh1BzAHpgkQ+7UFGxolBxIHtQkW+84FJhiQBY0GrQjq/JcHdhU1BssG4Ahh+z0HghOUA/sFZwoJ/sAFBxSgBjUHMghH/GAI4RG8AwkGpwj/+t4HpRBNApQFagnp+u4GzRGZArMFFQrj+0gGSRK+AykGZghK/J8IeA8yA+4FGQk4+ToH6A3EADIFlAcE+28JxgqtAYsFwwfU+HAIYwzv/9oEgPva9LcJxPW99wgCWPgE9bIHu/Ie+YUCv/p589MIHvT19rYBovhh/KcKPvb0/uIEQwV589MI5Av19rYBqgcE9bIHSA0e+YUCgwTa9LcJPwq99wgCYQdh/KcKxQn0/uIETP3k8UoJV/Vd97cBzfnt8b8HTfKy+DMC9/tr8FoIgvOl9moB3/ri+OoK5PU9/nUEJvfN9yIHSvG8/TEEDARr8FoIgQyl9moBNgbt8b8Htg2y+DMCtgLk8UoJrApd97cB3QjN9yIHuA68/TEEIwXi+OoKHwo9/nUEdf4A78IIRPOo8qr/A/5m9HYKQvUZ93UBJPz47vIHLvF88/j/+Ptc+EoLPPVN+x4DJ/gu9mgH5u8R+/MC3gP47vIH1A588/j//wFm9HYKwQoZ93UBjQEA78IIvgyo8qr/3Acu9mgHHRAR+/MCCwRc+EoLxwpN+x4DMv2C6ysGGcYTCewG9/pS7JAFC8cPC7YHiPiQ7wgFNMolDYsIivyM8f4G8cs+Cf0GBvok+IIHctJBC8oHEvbC9skDwdDZD58Jc/XU/k4DCth7EUUKBPf2/70GrtljDigJPvX4BYkEvOEdE+sKafsp7hQGX8o7B08GjPqR7bQFtskACJ4Gmfkb7nIFIsrxCP4GC/yO8ewGyc3lBi0GdvfB8scEMs6YCwwI1/a+AMgGgtsVDgoJkPVzAAkESdqLEAUK4PQsBzkEdOInEw8LcP2E7cgGvM2yBGwF8fsJ7TkGi8y5BdUFg/q37dUFf80rB2kGzv2p7zsH5c+HBFsFuPiq8HAFy89ICUAH6fxA8+0HMdPRBd8FevZK+asEtdZtDeYIi/lW+jAIH9kGCosHwvWzAMgE3twjEPsJI/cuAeoH7d62DQMJ9/T5B1oFKeP2EbUK8/pR7SwGjtNFAOgDTP9C8VEIWtmT/jsDOv/G7s4HIdex/eEC9vdp9KoFmdhbBe8FuPnh+vIIst/kBSUGdfYh+hQFTdz2CF4HXvUOAjAFCOL2DXoJyfaBAvQIB+WKC4MI/PQEB7YFE+XuDyUKj/uh7q4GctjI+z4CLfow70UGJdg5/dECZP5378QHNttj+rABbv2k87IIXt4a/cQC7veN9M0FpdsaAsIEgval+mMFgN++BpsGVPexAAgJ+uVYCF0H7vUHALMF7uJJCgUI4fRCBmwF2ObbDXEJg/UGBmoHhujqDBEJeP348/sIOOOt+1MCHP9Q7xoIh+Cs97sAoPvK7bUG+dxA+VsBG/n/8UoGS96b/RgD6/mA+lQJ2OUpAugE4/Z0+c8Fp+H/A6MFwvVoAAAGtuR9CfEHN/fXAC8Jkej2B1YHFvVlBScG5ueRDA0JnvUyBc8HWunvC8wIPvwC7hEHnuEH95gAjP/i73cIeeUT9jcAI/8i7gkI9uNY9e3/5/zs9a0JRujp+4oCdPed+GYGeOTaAIIEpPd8AP8JaeuEBuIGxvUKACgGaufFCMcHYPUpBAoHC+pmC7UIQ/9u7RQIsuhS9KT/XfxQ7SEHB+am9SsA/v/p7pAIMuol9fj/LfnC9BkHVudu/UUDy/rl+scKY+1rAdsE6PdyALcKD+4aBz0HHfaPABMHK+pPCJoHifUlBOkHI+xSC80ItP/h7WoIXOx/82//l/5D7fYHA+t/82//Svzn7nUHquny9WkAIAC08AsJLe669VMA8vlT8isHJOnc+fgBCvYyAEIHYuszB2YHp/lf/LUK5e5yAoIFIPafA6EJbe70CWEIbf827oEIp+/r8lT/RfvM8JIH+ey89tkA7P/Q7/EI0vAP9Mj/w/rz+iALB/J0/1IEifhT9RAHReyB+78CMPfj+ecGoOzJ/3QEP/bd/70HTu4CBaYG3vd0AOoKxvHrBH8Gn/UDBU8JrvB5CVAI0vqp9IMI4vAS+IEBTPto+GAKMvNi+9MCvPxX8w8JV/Ja9tIAsPZ/AbUJfvF4BHEGNPdz/P4HmO/X/7cEcfV3BOgIrPBXB5YH3Pqz99kJjPPX+rsCh/nP+DgJavIk/D8DQ/YYAQsJrvEaBIkG0PeP/9EKtPN7AuQFgvW+Aw4JqvGhBm0H0QKC6ysG6jkTCewGeAOM8f4GETQ+Cf0GegeQ7wgFzjUlDYsIDAVS7JAF9zgPC7YH/AUk+IIHkS1BC8oH8AnC9skDQi/ZD58J5gj8/7AGVCZtDg4JqArO/lsD+SdwEV8KxAr4BYkERx4dE+sKagYb7nIF4DXxCP4GdwWR7bQFTDYACJ4GmgQp7hQGozU7B08G9wOO8ewGOTLlBi0GjQjB8scE0DGYCwwILAm+AMgGgCQVDgoJiwptABUEuSWAEB8KIgssBzkEjx0nEw8LkwKE7cgGRjKyBGwFNQKp7zsHHTCHBFsFgAW37dUFhDIrB2kGEgQJ7TkGeDO5BdUFGgNA8+0H0izRBd8FSgeq8HAFODBICUAHdwZW+jAI4yYGCosHiAlK+asETSltDeYI+AgoAfUHFiGrDR0JWQqtANQEJSMZEBUKCwv5B1oF2hz2EbUKyQDG7s4H4Six/eECtwBC8VEIqCaT/jsDEAVR7SwGdSxFAOgDDQhp9KoFaidbBe8FSgbh+vIIUSDkBSUGjgkh+hQFtSP2CF4HOgmBAvQI/BqKC4MIpAoOAjAF+h32DXoJBwsEB7YF8BruDyUKngF378QHzCRj+rAB1gUw70UG3Sc5/dECdASh7q4GkSfI+z4ClAKk87IIpSEa/cQCFAiN9M0FXSQaAsIErwixAAgJCBpYCF0HgAml+mMFgiC+BpsGLQoBAMAFFB0/Ch8IfwoGBmoHfBfqDBEJIgtCBmwFKxnbDXEJYwTK7bUGCSNA+VsB5wBQ7xoIfB+s97sAigL48/sIyxyt+1MC6Ab/8UoGtyGb/RgDGAaA+lQJKxopAugEHwl0+c8FXB7/A6MFywjXAC8Jchf2B1YHKApuAPQFTRuICdcHZAoyBc8HqBbvC8wI7AplBScGHRiRDA0J3wAi7gkIDBxY9e3/dgDi73cIiRoT9jcAxQMC7hEHZR4H95gAHAPs9a0JvRfp+4oCjwid+GYGihvaAIIEXwh8AP8JmRSEBuIGPQoKACgGmRjFCMcHowopBAoH+BVmC7UIBQDp7pAI0RUl9fj/pgNQ7SEH/Bmm9SsAwABu7RQIURdS9KT/1QbC9BkHrRhu/UUDNwXl+scKoBJrAdsEGghyALcK9BEaBz0H5QmPABMH2BVPCJoHeQolBOkH4BNSC80ITwDh7WoIphN/82//4/+08AsJ1hG69VMAuAPn7nUHWRby9WkAbAFD7fYHABV/82//EAZT8isH3hbc+fgBXAZf/LUKHhFyAoIF+QkyAEIHoRQzB2YH4gmfA6EJlhH0CWEIFgDQ7/EIMQ8P9Mj/vQTM8JIHCRO89tkAlgA27oEIWxDr8lT/PwXz+iAL/A10/1IEeQdT9RAHvROB+78C0gjj+ecGYhPJ/3QEJAh0AOoKPQ7rBH8GxAnd/70HtRECBaYGYwoDBU8JVA95CVAIRgNX8w8Jqw1a9tIAtgRo+GAK0Qxi+9MCMQWp9IMIIA8S+IEBUwl/AbUJhA54BHEGzwhz/P4HahDX/7cEkgp3BOgIVg9XB5YHJgWz99kJdwzX+rsCMwiP/9EKTgx7AuQFwAkYAQsJVQ4aBIkGfAbP+DgJmQ0k/D8DgAq+Aw4JWQ6hBm0HKv1960UGGcYICQYHgPyH8RcH8cs0CRcHfviL7yEFNMobDaUI7vpO7KoFC8cFC9AH9Pke+JcHctI3C+QHAfa89t4DwdDPD7kJkPkX7owFIsrnCBgHg/qM7c8Ftsn2B7gGYPsk7i4GX8oxB2kGAfyJ8QYHyc3bBkcGaPe88t8EMs6NCyYIZ/1/7eIGvM2nBIYFxf2k71YH5c99BHUFevqy7e8Ff80hB4MG6PsE7VMGi8yvBe8F3fw78wUIMdPGBfkFrfil8IkFy88+CVoHd/lQ+kMIH9n7CaUHZ/ZE+b4EtdZjDQAJMf/C7ugHIden/fsCQv8+8WsIWtmJ/lUD6/pM7UYGjtM7AAIE5/dj9MEFmdhQBQkGpPnb+gQJst/ZBT8GYPYb+iYFTdzsCHgHXP5y794HNttZ+soBJPor718GJdgu/esChvuc7sgGcti++1gCYv2f88sIXt4P/d4C3/eH9OQFpdsQAtwEbvag+nQFgN+zBrUGl/vF7c8G+dw1+XUBE/9L7zQIh+Ci99UAbP3z8xMJOOOi+20CD/n68WMGS96R/TID1/l6+mYJ2OUeAgIFz/Zu+eIFp+H0A70FG/8e7iMI9uNO9QcAhP/e75EIeeUJ9lEANfz97SsHnuH99rIA2Pzm9cQJRujf+6QCYfeX+HoGeOTQAJwE9v/l7qoIMuoa9RIAVPxL7TsHB+ac9UUAOv9q7S4IsuhI9L7/Hvm99DAHVudk/V8Dt/rf+tkKY+1gAfUErP/c7YQIXOx084n/FwCv8CUJLe6w9W0AQvzj7o8Hquno9YMAj/4+7RAIA+t184n/5vlO8kMHJOnS+RIC5P/M7wsJ0vAF9OL/O/vH8KwH+eyx9vMAZf8y7psIp+/g8m7/r/rt+jILB/Jq/2wEefhN9SYHRex3+9kCHPfd+fkGoOy+/44EsPxR8ycJV/JQ9uwAOvti+HUKMvNY++0Cw/qk9JoI4vAI+JsBdPnJ+EwJavIZ/FkDy/qt9+4JjPPN+tUC2QJ960UG6jkICQYHFAVO7KoF9zgFC9AHhAeL7yEFzjUbDaUIgwOH8RcHETQ0CRcHDgYe+JcHkS03C+QHAgq89t4DQi/PD7kJogQk7i4GozUxB2kGfwWM7c8FTDb2B7gGcgYX7owF4DXnCBgHAgSJ8QYHOTLbBkcGmgi88t8E0DGNCyYImwJ/7eIGRjKnBIYFGgQE7VMGeDOvBe8FiAWy7e8FhDIhB4MGPgKk71YHHTB9BHUFVQel8IkFODA+CVoHJgM78wUI0izGBfkFnAlE+b4ETSljDQAJiwZQ+kMI4yb7CaUHGAVM7UYGdSw7AAIEwAA+8WsIqCaJ/lUD0QDC7ugH4Sin/fsCHAhj9MEFaidQBQkGXwbb+gQJUSDZBT8Gogkb+iYFtSPsCHgHfASc7sgGkSe++1gC3wUr718G3Scu/esCpwFy794HzCRZ+soBoQKf88sIpSEP/d4CIwiH9OQFXSQQAtwElQmg+nQFgiCzBrUGlwLz8xMJyxyi+20C7wBL7zQIfB+i99UAbATF7c8GCSM1+XUB9Ab68WMGtyGR/TIDLAZ6+mYJKxoeAgIFMwlu+eIFXB70A70FzQP97SsHZR799rIAfwDe75EIiRoJ9lEA5wAe7iMIDBxO9QcAKwPm9cQJvRff+6QCogiX+HoGihvQAJwEyABq7S4IURdI9L7/rgNL7TsH/Bmc9UUADQDl7qoI0RUa9RIA5Aa99DAHrRhk/V8DSwXf+tkKoBJgAfUEVwDc7YQIphN084n/dAE+7RAIABV184n/wQPj7o8HWRbo9YMA6/+v8CUJ1hGw9W0AHQZO8kMH3hbS+RICngAy7psIWxDg8m7/yATH8KwHCROx9vMAHwDM7wsJMQ8F9OL/VAXt+jIL/A1q/2wEiQdN9SYHvRN3+9kC5gjd+fkGYhO+/44EPwWk9JoIIA8I+JsByARi+HUK0QxY++0CUwNR8ycJqw1Q9uwAOAWt9+4JdwzN+tUCjgbJ+EwJmQ0Z/FkDbf+134MFDsKyFXULlvrt5S8EDsliFyEMcP8t4/sFxcRUFOkKEPs17ToFcs/7E8YKV/fX68wDP8/nF1YM2/QB9hoCRNnXF08Mj/eQ9p0ESdlKFAML2/Rw+8ABwt7iFgwMo/Xg/80CM+PJFBgLRP/l358FeML2En0KsQKt4WIGMsPEDzgJhgIC3/4F78AHEbgJ6wC75IkGe8YOEFUJZPpL52cElMljFA8LK/7p6LkFX8rPEKIJBfh76x0E0s1rFXgLy/lT8ogF0dN2EkoKF/Yz8WoDM9MwFsYLJfUw+14CJtyRFgsMofa1+18EeNxuFDELlvVfAAQD6OBSFW4LsgLz4GkG3cHgDZYIO//O4QIGSsMwEIIJ3AHp4pkGjcM6DVQISvwF5gEFA8hkEf0JfPoQ9GEGSdRkEJcJrvh263UEMs0zE7UKX/bm8q8DptOIFD0LHfc0/XYFxNwKE8MKSPU6/K4Cz9vCFdgLQvUiA+QCluE3FYILEf+q6VUGtchfC7YHugCX5LsGtMMpC6EH0//c438G9MLzC/IHiftD6BoFAcjWDhgJ5/fN7p4Eis4BEfUJHPkT90oG/tXhDhwJ5/U19nkDXtWPEpMKxvXpAZoEg99yEqYKJPVEAfECz94qFFULJfXuBHQDA+LYExYLkwAt4/sFPTtUFOkKbQXt5S8E9TZiFyEMlgC134MF9D2yFXUL8wQ17ToFkTD7E8YKrAjX68wDxDDnF1YMdAiQ9p0EuiZKFAMLKAsB9hoCvybXF08MEgt2+68BQCHsFvILYArg/80C0BzJFBgLfP0C3/4FFD8HEbgJUv2t4WIG0TzEDzgJvgDl358Fij32En0KF/+75IkGhzkOEFUJ1wHp6LkFozXPEKIJnwVL52cEbzZjFA8L/gd76x0EMTJrFXgLNwZT8ogFMix2EkoK7Akz8WoD0CwwFsYLTAm7+04EiiN4FBcL3gow+14C3SORFgsMbApfAAQDGx9SFW4LJ/7p4pkGdjw6DVQIyADO4QIGuDwwEIIJUf3z4GkGJT7gDZYIuAMF5gEF/zdkEf0JhgUQ9GEGuStkEJcJVAd263UE0TIzE7UKownm8q8DXSyIFD0L5gg0/XYFPyMKE8MKuwo6/K4CNCTCFdgLwQoiA+QCbR43FYILLwDc438GDz3zC/IHSf+X5LsGTjwpC6EH8QCq6VUGTTdfC7YHegRD6BoFAjjWDhgJHAjN7p4EeDEBEfUJ5gYT90oGBSrhDhwJGwo19nkDpSqPEpMKJArvAY8EgCB8EowK3wpEAfECMyEqFFUL3gruBHQDAB7YExYLav8p4xcGxcRKFAMLj/rp5UkEDslYFzsMZ/+x358FDsKoFY8LB/sw7VQFcs/xE+AKTvfT6+cDP8/dF3AMyvT79S8CRNnNF2kMgAL/3hsG78D8ENIJqgKp4X4GMsO6D1IJPv/h37sFeMLsEpcK5QC25KUGe8YDEG8JJP7l6NQFX8rFELwJXPpG54IElMlYFCkL/Pd26zgE0s1gFZILv/lN8qAF0dNsEmQKCvYt8YMDM9MlFuAL1gHl4rUGjcMwDW4INf/K4R0GSsMmEJwJrALw4IUG3cHWDbAIRPwB5hsFA8haERcKb/oK9HkGSdRaELEJpvhx648EMs0pE88KUfbg8sYDptN9FFcLzf/X45oG9MLpCwwItACS5NcGtMMeC7sHCv+l6XAGtchUC9AHgfs+6DUFAcjMDjIJ3vfJ7rcEis73EA8KC/kN918G/tXXDjYJ1vUv9o8DXtWFEq0KnACx358F9D2oFY8LdAXp5UkE9TZYFzsMmQAp4xcGPTtKFAML+wQw7VQFkTDxE+AKtAjT6+cDxDDdF3AMOQv79S8CvybNF2kMxQDh37sFij3sEpcKWP2p4X4G0Ty6D1IJgv3/3hsGFD/8ENIJHv+25KUGhzkDEG8JpgVG54IEbzZYFCkL3gHl6NQFozXFELwJBgh26zgEMTJgFZILQwZN8qAFMixsEmQK+Akt8YMD0CwlFuALV/3w4IUGJT7WDbAIzgDK4R0GuDwmEJwJLf7l4rUGdjwwDW4IvwMB5hsF/zdaERcKlAUK9HkGuStaELEJXQdx648E0TIpE88KsQng8sYDXSx9FFcL+QCl6XAGTTdUC9AHT/+S5NcGTjweC7sHNQDX45oGDz3pCwwIgQQ+6DUFAjjMDjIJJQjJ7rcEeDH3EA8K9wYN918GBSrXDjYJLQov9o8DpSqFEq0KnP1WCRPr3PxL/dDsMPwzCSDswvup/p7s//0dDHTrbPwQ+znrnf2hCDrqxPym/JHt9f2WCCLshv1k/i7t2PvmBk7ravuh/hvv/fzsBTLrlPyE/hPwh/wZBv3p6/tZ/fLvkPrgA5/qJ/p4/dbxD/qQA57so/kl/5zz6vtCAyLsfvuN/vTysft2A6LqR/tC/SvyJPqXC3Hs6fm7APnqsfl+C+bpZPki/6fskPhWDAbrTvhS/07rxPmUCv3qfPlhAJHspvmSCE7rQvn8ALLuuPkKB2XrTfncAAjwfPnTB5XpDvlq/1Dve/kWBYTqEvlp/hXx3PgMETzqifjT+jXqpfeOC2/sa/fJAOzqS/kOD//rCvle/XrpHPiLCv7q0/duAIjsQ/iDCFbr3/cDAbfux/nZB3XsY/nwAVXvfAG2DHrq7gU0+9jtZgJWCRPrdARH/tTsVAJrC83rlgWS/GDs0gMzCSDsRAW8/0TsDgKWCCLsggMu/5bsZQKhCDrqegTg/aTtuQR+BivreQWYABTvhAN8BVjrGQRuAM/vewMZBv3pmwRI/7Hv9AWQA57sXQYzAWbyvgVLBF/rNQY8AE3xGQRCAyLsagRjAEzyUgR2A6Lq+AQU/7vxJAfnEC7qiQe++tTqcwdWDAbrwQc+/zHqggcEDwDs1gfZ/ELp3gWXC3HsJQZ6AJvpUgZ+C+bppwZW/37rPgaUCv3qjgZ0ACfr3gXQBzHrQQYUAdvtPAbZB3XsmwZGAp7tYAYkBHLq1gZL/zDxnAWIBGzrBwZPAA/xXQiOC2/spAiJAJLp5weLCv7qNwiCACDrvweDCFbrIAgtASftNfepAIPryvbE+070xfaHAAPtVfYM/AD1xPXpAiDsNvVI/ozzwPeNA4jsVvch//jz6PUXA5/qr/Uj/aryn/fPADvqNPdb+w3zdvcABF7rEvdy/n7y9PfdAzvqivdx/d7x4PNfCUDrQPUY/VbtpPMtCCDsO/QD/mrtifPBC3HrcPYz+3PsF/WuCDrqQPZU/WPuYfXfCCLs+vWe/h7t5PQ2Bk7r8PSf/hDwT/aSBVjrCPY8/+zw7/UOBv3pOPb7/Z3wKvuTAB7tuvoD/On0n/qzAI3rMvpp/K/0FfrZAELqqvlq+xfztvdxBJfsS/ep/9vyGfjLB3Pstvf0AU7vOfj6BmHrzffZAAzwZ/ev/JDs//ah9+Dy/fed/OfpkPeA+fnwT/jQ+wjr5fdX+Evxh/iY/uLqG/gP+iHzpvq3/I3sPvqv9+Ly4/mm/OfpdvmJ+f/wnfmG/9brMvl5+lr0k/ku/0TqJvnH+tPySfh8/9Tr3/dk+lj0m/clAGzsMfcL+xP1uPjn9+vqT/j894fte/lu+fvrE/k19zfvU/owAHDs6Pm2+1H12vkxA4vtevmj/rD1kvkm/WnvKPk5+I32R/gj/Vzv3Pc9+I/2LPgtA4fty/ex/qH1pfnV/XvwSvmu+Lv3X/jW/XLwBPi1+MH3rvkn/DHySvkX9ov3mPl9+gnxJvlU9L/2KPh6+v3wtvdS9MP2RPgo/Cby4Pcb9pD3S/pj95jy5fmp8bb4Bfdk94Tyn/aw8cX4pvoE/L7zQvoC9qf3X/cR/KXzAvcq9kj4QfrM9yb07PlP8hv6tPbo97T0ZvaN8sH6Tfyj8/T0C/x579b84Pz4A430aPwe/eHzAQAQ8tr2AQDO8dX2AQAeAt3zAQDUAbDzO/aCAY323/Uk/B/33PY1BK72efZ//sj1cvVE/+31F/Xq+c73mfWv9+b2XvX986D8ovjQ9a/2avhG8kf9zgipAIPrOQnR/bLzGgoXA5/qLwqe/gXyPgrpAiDs1Qr+/yTyPgmHAAPtrQk2/urzQwiNA4jsrgg1AejyrgiDAyLsQQmLAN/xDwjdAzvqeQj6/lvxZAjPADvqzwg3/YbyHQniAyHq+AiA/mzxYgs2CRPrawnT/GPtDg0dDPvqigjI+RruXgwtCCDsCQsc/ejs6wquCDrqGwkv/UDuoQrfCCLsUgm8/YLsHgs2Bk7rvgrm/uDutAmSBVjrxAnV/3TvFAoOBv3pfQm2/svv2ASTAB7tRwU0/tbzYwWzAI3rswWc/jr07QXZAELqWQZJ/ZLyTQhxBJfstwhnAXHx6QfLB3PsSAhLAp3thgbTB5Xp8Qah/x3uygf6BmHrMAhXAZXuXQW3/I3sqwW/+SXyIAam/OfpfwbG+3fwbQZ3+yTssAZu+bPwqAe/+y/s7Adu+e3wBgid/OfpZAis+2rwmwiv/JDs6AiU+RXyuQeX/rzrHwiY+0/zbwYu/0Tq3Qa9/FTyZgaG/9br0AZ4/NTzaAglAGzs0Qgk/YH0wQcl/0PqLwix/FHyvAbr9/Lq3gY9+wDtrwUwAHDsGwbv/bT0KAYxA4vtigavAOP0cQYm/Wnv2AYy+tn0vAcj/VzvIwg1+tv01gctA4ftOgjBAMb0XgbV/XvwtwZ2+hb2pAfW/XLw/Qd7+hz2VQYn/DHyswYB+Jf1awZ9+gnx1gZo9nn02wd6+v3wRghm9nz0vwco/CbyHQgE+Jz1uAVj95jyFwZo8+71/ghk94TyXQlr8/v1XAUE/L7zuQXq98v1owgR/KXz+gjy92L2wQXM9yb0EQbL8273Tgno97T0mAno8xv4tQOj8/T09ANx8Ir5IwP4A430kAOm/5fzyAmCAY32HAoH/or2Jwk1BK72ggmbALj1kQpE/+315Aq1+772agqv9+b2ogrq9Dz6YAfQ9a/2lQcW84r61/x5GNQQ1/wYGkQQT/3iFwoQT/2uGY8PivzSFeEQivyDFxEQi/teFdIRi/vrFu0Qe/wBGDsOe/wVGsoNMvv9FFMOMvsNF18NJv7MGykQJv6HHUgQUf+jGvoQUf9BHOgQRvzYGMENRvzqGloN4PziGQwR4PyAG90QNf2bGeUMNf3eG7gMQ/r1FIULQ/ovFlMKV/pDEhMSV/rGE6oQ3PruFP4S3PpOFgQSDfkVE/MMDfnmE/8LTPjoE60KTPgkFPMJ2PidDVgNMPm+Dt0MkvfxECQLkvdVEXgKfPcoEvAHfPdNEnMIAQD/GEMKAQCjG/4JBP7iGGILBP5JGwQLp/zNFcsJp/ybFloI0flKFAEI0fk2FO4GgPi8Es8EgPjBElUE1f4iG38P1f76HIYPRv+sHb8MRv/pHzQNAQBYHkMPAQAvIMsPCADjIPILCAA2I+oMGQDIINULGQAgI8gM1v7LGacK1v5oHIgKcv+oHaQMcv/pHxgN2/ohFYEG2/qdFCAFS/q3EtwBS/qVEosBXvfODir7XveXDt76n/hzDvb5n/g4Dqz5c/rEDQwPc/pTDsoOAQC/ILALAQAdI6MMAQCKFnAHAQDDFusFSfyPFUgFSfzoFQkEwf3sFSgEwf3UFfwCvPsyE8r/vPsKE3f/ev2YE0z+ev1uE/n9WPoPDpD4WPrRDUb4BvyeDVX3BvxcDQ338f1iDSkS8f2RDu8RGvxMCUQOGvyeCecOjv2SCKIOjv35CF4PuvnBCv8MuvnZCj4NJP7vFCoUJP45Fv4SAQBdGckSAQC3GoASAQAUIeALAQBpI98MeAPSFeEQeAODFxEQswLiFwoQswKuGY8PKwN5GNQQKwMYGkQQeAReFdIReATrFu0QiAMBGDsOiAMVGsoNsAN/FcwOsAODF/YN0AT9FFMO0ASYFhcNvQPYGMENvQPqGloNsgCjGvoQsgBBHOgQ3QHMGykQ3QGHHUgQIgPiGQwRIgOAG90QwAX1FIULwAUwFlMKzgKbGeUMzgLeG7gMrAVDEhMSrAXGE6oQ9QYVE/MM9QbmE/8LJgXuFP4SJgVOFgQStwfoE60Ktwd6FPMJKgedDVgN0ga/DtsMcQjxECQLcQhUEXgKhwgoEvAHhwhMEnMIXAPNFcsJXAOgFlgIMgZKFAEIMgY2FO4Ggge8Es8Egge+ElYELQEiG38PLQH6HIYPvACsHb8MvADpHzQNkACoHaQMkADpHxgNLAHLGacKLAFoHIgKKAUhFYEGKAWcFCAFtwW3EtwBtwWUEosBpQjODir7pQiXDt76VAQNEqUSVASNEzYRjwXEDQwPjwUmDuAOuQOPFUgFuQPoFQkEQgLsFSgEQgLUFfwCRwQyE8r/RwQKE3f/iQKYE0z+iQJuE/n9/AOeDVX3/ANcDQ33OwO/DXMROwPJDisRAQAJDeQSAQBbDq4SdQKSCKIOdQL5CGAP6QNMCUQO6QOeCecOSQbBCv8MSQbZCj4NfvWnDCAL6vM+EF8LYPZsDzoK9/O7ECQK//V2D8IHF/QiEbwISfa8/8YCUvYXAJwCq/fN+/kFq/e1+94F9/UCBnwKAPUbBH4HUvZ8BsEJpPQBBOUDrfW2AtACvPQXBoMCXfRhAj3/PPWmA8H9HPn27psBG/nW7q8Bgfq07twDgfqV7gMEtvc/71P/tfcX71v/n/7H3voCkv763jUB7fStDE8Ds/PDDkYHxPSUDxkDyPRCD08Fa/fcCdQLofdtC7YLVPStCLsKy/OkDMwKQfbk8VD8Qfav8Uv8x/Pa/9r6+PO//gj77Pb28IH97PbE8H792PPOACn9bPTOADv8vvl+8/r2kvmS8Bz+AQCZEU0UAQAfE9USAQBLFZIBAQArFUUBAQCDEwT9AQBTE7D8AQCa+4AJAQCF+2MJK/3O++4IK/25+9AIzv2U7sEF0P1n7v8FoPsb6qf7f/vM6t/7B/456pT78P2l6rX7AQBXCDAPAQDYCPUPAQAxDQL3AQDvDLv25P5E4pkE5P4e4mwDc/mm+50Hc/mM+4AHbfuG+5cIbftv+3oIhAqnDCALGAw+EF8LowlsDzoKCwy7ECQKAwp2D8IH6wshEbwICwoCBnwKAgsZBIEHWAjN+/kFWAiz+94Fugm8/8YCsgnm/6cCsQl8BsEJYQt3A3oEpQthAj3/xQrvAzT+Vgq2AtACRwveBTEDgQW07twDggWV7gME5gb27psB6AbW7q8BTAg/71P/TQgX71v/YwHH3voCcQH63jUBHwFE4pkEHwEe4mwDPguUDxkDOgtCD08FFgutDE8DUAzDDkYHrwutCLsKOAykDMwKmAjcCdQLYQhsC7gLPAza/9r6BwzF/+X6wgnk8VD8wgmv8Uv8KwzOACn9lAt8AXX8RAZ+8/r2bwYf8TT7NQKU7sEFMgJn7v8F1wLO++4I1wK5+9AIYwQb6qf7hATM6t/7+wE56pT7EwKl6rX7kAam+50HkAaM+4AHlQSG+5cIlQRv+3oI5/amCMAFdfDPDwQIEvbsChQHNPBUEScJvfO8CkQI7+8UEVoLnvO2BLoI1O+KDAwLu/Xu/G4IH/CNBZ8GUPlw/vAHJ/BaBj8FyfQpEBX/FOT1E4cJzPPaEUD+l+RHFT8KN/JcEUL+fOT/FAQMAvKTDVYA1ePiEbYLuvXxAuMFjONuD/MJtvexAxsFleM5EG8IyPXk+/8BWN5fFjgLwvQ++w4B7933FvUL4vMj++ED5d3bFZsM6PSv++0Dfd51FHkLTfZU/L8D8d4PFJcKUvi6/IUIoe/LBJkFdfbzARQGD+OdDggJKPXA+XkCCN2oFtMLBPN8EoT9deSbFbwLUfSADdEH/O8IEpsK8AnsChQHzw9UEScJGwmmCMAFjg/PDwQIZQy2BLoILxCKDAwLRQy8CkQIFBAUEVoLSAru/G4I5A+NBZ8GswZw/vAH2w9aBj8FNwzaEUD+bBtHFT8KOgspEBX/7xv1E4cJAA6TDVYALhziEbYLzA1cEUL+hhv/FAQMSQrxAuMFdhxuD/MJTQixAxsFbhw5EG8IOwrk+/8BqyFfFjgLIQwj++EDHiLbFZsMQQs++w4BFCL3FvULGwuv++0DhiF1FHkLtQlU/L8DEiEPFJcKsQe6/IUIYRDLBJkFjQnzARQG9BydDggJ2wrA+XkC+iKoFtML/gx8EoT9jhubFbwLsQuADdEHBhAIEpsK",parts:"AgICAgICAgICAAACAgACAAICAgICAgICAgICAgICAgIAAgICAgICAgICAgICAgICAgICAgIAAgICAgICAgICAgICAgICAgICAgICAgICAgICAAACAgACAAICAgICAgICAgICAgICAgICAAICAgICAgICAgICAgICAgICAgACAgICAgICAgICAgICAgICAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQQFBQUFBQUFBQUFBQUFBQQFBQUFBQUFBQUFBQUFBQUFBQUEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAABQUFBAUFBQUFBQUFBQUFBQUEBQUFBQUFBQUFBQUFBQUFBQUFBQQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAwMDAwMDAwMDAwMDAwMDAAAAAAMDAwMAAwMDAwMDAwMAAAADAwMDAwAAAAADAwMAAwMDAwMDAwMDAwMDAwMDAwMDAwAAAAADAwADAwMDAwAAAwADAwAAAAMDAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQE=",index:"AAABAAIAAwAEAAUABAADAAYABwAEAAYAAwAIAAYABgAJAAoACgAHAAYACQAGAAgACwAHAAoACgAJAAsACAALAAkACwABAAcACwAIAAIACwACAAEADAANAA4ADwAOAA0AEAARABIAEwAQABQAEgAUABAAFQAQABYAEAAVABcAFwARABAAGAAZABoAGgAbABgAGwAcABgAHQAeABoAGgAfAB0AHQAcAB4AHgAgACEAIQAaAB4AIAAeABwAGwAaACEAIQAgABsAHAAbACAAIgAjACQAJAAlACIAIgAlACYAJwAlACQAJAAoACcAJgAlACcAKQAqACsALAAqACkALQArACoALAAuACoALgAtACoALwAwADEALwAyACwAMAAvADMALAAzAC8ANAAwADMAMwA1ADYANgA0ADMANQAzACwAKQA0ADYANgA1ACkALAApADUAKQArADQANwA4ADkAOQA6ADcAOwA8AD0APQA+ADsAPwA8ADsAOwA+AEAAOwANAAwADAA/ADsAQAAPAA0ADQA7AEAANwA/AAwADAAOADcAQAA3AA4ADgAPAEAANwA6AD8AQAA4ADcAQQBCAEMAQwBEAEEARQBBAEQARgBEAEMAQwBHAEYASABJAEoASwBMAE0ATgBNAEwATgBMAE8ATgBQAE0AUQBSAE4ATgBPAFEAUABOAFIAUwBSAFEAUQBPAFMAUgBTAFAATwBJAFMASABQAFMASQBIAFMAVABVAFYAVQBUAFcAWABZAFoAWwBaAFwAWgBbAFgAXQBaAF4AXwBeAFoAWgBZAF8AYABhAGIAYgBjAGAAYABkAGEAYgBlAGYAZgBnAGIAZQBkAGYAaABpAGUAZQBiAGgAZABlAGkAYQBpAGgAaABiAGEAaQBhAGQAagBrAGwAbABtAGoAbABrAG4AbgBvAGwAcABxAHIAcgBxAHMAcQBwAHQAcQB1AHMAcQB0AHUAcwB2AHcAeAB3AHkAdwB4AHMAeAB5AHoAewB8AHgAeAB6AHsAcwB4AHwAcgB8AHsAewB6AHIAfAByAHMAegBwAHIAfQB+AH8AfwCAAH0AgQCCAIMAgwCEAIEAgQCEAIUAhgCCAIEAVgBVAIEAgQCFAFYAVQBXAIYAhgCBAFUAfwBUAFYAVgCFAH8AhgBXAFQAVAB/AIYAhQCAAH8AfwB+AIYAhwCIAIkAhwCJAIoAhwCKAIsAigCMAIsAjQCOAI8AjwCQAI0AkACPAJEAkgCQAJEAkQCTAJIAkgCTAJQAlACVAJIAlQCUAJYAlgCXAJUAmACZAJoAmgCbAJgAnACaAJkAnACZAJ0AnQCeAJwAnQCVAJQAlACeAJ0AlQCXAJYAlgCUAJUAnwCgAKEAoQCiAJ8AowChAKAAowCgAKQApAClAKMApACmAKcApwClAKQApgCoAKkAqQCnAKYAqgCrAKwArACtAKoArQCsAK4ArwCtAK4ArgCwAK8ArwCwAKcApwCmAK8ApgCnAKkAqQCoAKYAsQCyALMAsQC0ALUAtQCyALEAtgC1ALQAtwC2ALQAuAC5ALoAugC5ALsAuwC8ALoAvAC7AL0AvAC9AL4AvwDAAMEAwADCAMEAwADDAMIAwgDDAMQAxQDGAMcAxwDIAMUAxgDJAMoAygDHAMYAywDKAMkAzADNAM4AzgDPAMwAzADPANAA0QDSANMA0wDUANEA0QDUANUA1gDXANgA1gDYANkA2QDaANYA2wDaANkA3ADbANkA3QDeAN8A4ADeAN0A3QDhAOAA4gDgAOEA4wDkAOUA4wDmAOQA5ADmAOcA6ADpAOoA6ADrAOkA7ADpAOsA7QDuAO8A7gDwAPEA8QDvAO4A8gDxAPAA8wD0APUA9QD0APYA9gD3APUA9wD2APgA+QD6APsA+gD5APwA/AD9APoA/QD8AP4A/wAAAQEB/wACAQMBAwEAAf8ABAEDAQIBBQEGAQcBCAEHAQYBCQEIAQYBCgELAQwBCwENAQ4BDgEMAQsBDwEOAQ0BEAERARIBEgETARABFAETARIBEgEVARQBFgEUARUBFwEYARkBFwEaARgBGwEYARoBHAEbARoBHQEeAR8BHQEgAR4BIAEhAR4BIgEhASABIwEkASUBJQEmASMBJgElAScBJwEoASYBKAEnASkBKgErASwBLAEtASoBLgEtASwBLwEwATEBMQEyAS8BMwEyATEBNAE1ATYBNgE3ATgBOAE0ATYBOAE3ATkBOAE5AToBOwE8AT0BPQE8AT4BPgE/AT0BPwE+AUABQQFCAUMBQgFEAUMBRQFEAUIBRgFHAUgBRwFJAUgBSQFHAUoBSwFMAU0BTAFLAU4BTgFPAUwBTwFOAVABUQFSAVMBUgFRAVQBVQFSAVQBVgFVAVQBVwFYAVkBWgFZAVgBWAFbAVoBXAFaAVsBXQFeAV8BXwFeAWABYAFhAV8BYQFgAWIBYwFkAWUBZQFmAWMBZgFlAWcBaAFpAWoBaQFoAWsBawFsAWkBbAFrAW0BbgFvAXABcAFxAW4BbgFxAXIBcgFzAW4BcwFyAXQBdQF2AXcBdgF4AXcBeAF2AXkBeAF5AXoBewF8AX0BfAF+AX8BfwF9AXwBfgGAAX8BgAF+AYEBggGDAYQBgwGCAYUBhQGGAYMBhQGHAYYBiAGGAYcBiQGKAYsBigGMAY0BjQGLAYoBjQGMAY4BjgGPAY0BkAGPAY4BkQGSAZMBkgGRAZQBlAGVAZIBlgGVAZQBlAGXAZYBlgGXAZgBmQGaAZsBmQGcAZ0BnQGaAZkBnQGcAZ4BngGfAZ0BnwGeAaABoQGiAaMBowGiAaQBpAGlAaMBpgGlAaQBpAGnAaYBqAGmAacBqQGqAasBqwGqAawBrAG0AKsBtACsAbYAtAC2ALcArQGuAa8BrQG8ALABsAGuAa0BvQCwAbwAvgC9ALwAsQGyAbMBsgGxAcIAwgDDALIBxADDAMIAtAG1AbYBtgG3AbQBtwG2AcoAygDJALcByQDKAMsAuAG5AcwAzADPALgB0ADPAMwA1QC6AdEAuwG8AboBugG9AbsB1QC9AboBvgG/AcABwAHBAdkA2QC+AcAB2QDBAdsA2QDbANwAwgHDAcQBxAHDAeAA4ADhAMQB4QDgAOIAxQHkAMYB5ADmAMYB5wDmAOQA6wDHAcgByAHpAOsA6wDpAOwAyQHKAcsBygHJAfEA8QDwAMoB8ADxAPIAzAHNAc4BzQHMAfcA9gDNAfcA+AD2APcAzwHQAdEB/ADRAdAB0AH9APwA/gD8AP0A0gHTAdQB1AHTAQMBAwECAdQBAgEDAQQB1QHWAQgBCAEGAdUBBgEIAQkB1wHYAdkB2AHXAQ4BDgENAdgBDQEOAQ8B2gHbAdwB3AHdAdoB2gHdARQBFAEVAdoBFQEUARYB3gHfAeAB3wEaAeABGgHfARsBGgEbARwB4QHiAeMB4gEhASABIAHjAeIBIAEhASIB5AHlAeYB5gHnAeQB5QEoAScBJwHmAeUBKQEnASgBLAHoAekB6QEtASwBLAEtAS4BMQHqATMB6gHrAewB7AHtAeoB6gHtATMB7gHvAfAB7gHwATgBOAHxAe4BOQHxATgBOgE5ATgB8gHzAfQBPgHzAfIB8gE/AT4BQAE+AT8B9QFCAfYB9QFEAUIBQgFEAUUB9wH4AUkBSQFHAfcBSgFHAUkB+QH6AfsB+gFPAU4BTgH7AfoBUAFOAU8B/AH9Af4B/gH9AVUBVQFUAf4BVAFVAVYB/wEAAgECAAL/AVoBWgFbAQACWwFaAVwBAgIDAgQCAgJhAWABYAEDAgICYgFgAWEBBQJmAQYCZQEGAmYBZwFlAWYBBwIIAgkCCAJsAWsBawEJAggCbQFrAWwBCgILAgwCDAINAgoCDAJzAXIBcgENAgwCdAFyAXMBDgIPAhACDgJ4AQ8CeQEPAngBegF5AXgBEQISAhMCEgIRAhQCfgESAhQCFAKAAX4BgQF+AYABFQIWAhcCGAIXAhYCGAIWAoYBhgGHARgChwGGAYgBGQIaAhsCGgIZAhwCHAIdAhoCjgEdAhwCHAKPAY4BjgGPAZABHgIfAiACHwIhAiICIgIgAh8CIgIhApYBlgGXASICmAGXAZYBIwIkAiUCJQIkAiYCJgInAiUCngEnAiYCJgKfAZ4BoAGeAZ8BKAIpAioCKAIrAiwCLAIpAigCLAIrAqYBpgGnASwCpwGmAagBLQIuAi8CLwIwAi0CMQIwAi8CLwIyAjECMQIyAjMCMwI0AjECNAIzAjUCNgI3AjgCOAI5AjYCOQI4AjoCOwI5AjoCOgI8AjsCPQI7AjwCPgI/AkACQAJBAj4CQQJAAkICQgJDAkECQwJCAkQCRAJFAkMCRQJEAkYCRgJHAkUCRwJGAkgCSQJKAksCSgJJAkwCTQJKAkwCTAJOAk0CTQJOAk8CTwJQAk0CUQJQAk8CUgJTAlQCUwJVAlQCVQJTAlYCVQJWAlcCVwJYAlUCWAJXAlkCWAJZAloCWgJbAlgCXAJdAl4CXgJfAlwCYAJcAl8CXwJhAmACYAJhAmICYgJjAmACYwJiAmQCZAJlAmMCZgJnAmgCaQJnAmYCZgJqAmkCawJpAmoCagJsAmsCbQJrAmwCbgJvAnACcAJvAnECcQJyAnACcwJyAnECcQJ0AnMCdQJzAnQCdgJ3AngCeAJ5AnYCeAJ6AnkCeQJ6AnsCewJ8AnkCfAJ7An0CfgJ/AoACgQKAAn8CfwKCAoECggKDAoECgQKDAoQChAKFAoEChQKEAoYChwKIAokCigKIAocChwKLAooCigKLAowCjQKOAo8CjwKQAo0CkQKQAo8CkgKTApQClAKVApIClAKTApYClgKXApQClgKYApkCmQKXApYCmgKZApgCmwKcAp0CnQKeApsCnwKbAp4CnwKeAqACoAKhAp8CoQKgAqICowKkAqUCpQKmAqMCpAKnAqgCqAKlAqQCpwKpAqoCqgKoAqcCqQKrAqwCrAKqAqkCrQKsAqsCrgKvArACsQKwAq8CsQKvArICsgKzArECsgK0ArUCtQKzArICtQK0ArYCtwK4ArkCtwK6ArgCuwK4AroCugK8Ar0CvQK7AroCvgK9ArwCvAK/AsACwAK+ArwCwQLCAsMCwwLEAsECxALDAsUCxQLGAsQCxQLHAsgCyALGAsUCxwLJAsoCygLIAscCywLMAs0CzQLMAs4CzgLPAs0CzwLOAtAC0ALRAs8C0QLQAtIC0wLUAtUC1gLUAtMC0wLXAtYC1gLXAtgC2ALZAtYC2QLYAtoC2wLcAt0C3QLeAtsC3ALfAt0C3ALgAuEC4QLfAtwC4gLhAuAC4wLkAuUC5ALjAuYC5gLnAuQC5gLoAucC5gLpAuoC6gLoAuYC6wLqAukC7ALtAu4C7gLtAu8C7wLwAu4C8QLwAu8C8gLzAvQC9AL1AvIC9ALzAvYC9wL4AvkC+QL6AvcC+QL4AvsC+wL8AvkC+wI0AjMCMwL8AvsCNQIzAjQC/QL+Av8C/wIAA/0CAQP9AgADAQMAAzsCOwI8AgEDPAI7Aj0CAgMDAwQDBAMFAwIDAwMGAwcDBwMEAwMDBgMIAwkDCQMHAwYDCANHAkYCRgIJAwgDSAJGAkcCCgMLAwwDDQMMAwsDDQMLAw4DDgMPAw0DDgNQAk8CTwIPAw4DTwJQAlECEAMRAxIDEAMTAxEDFAMRAxMDEwNYAhUDFQMUAxMDWQIVA1gCWAJbAloCWgJZAlgCFgMXAxgDGAMZAxYDGQMYAxoDGgMbAxkDGgNjAmICYgIbAxoDYwJlAmQCZAJiAmMCHAMdAx4DHgMdAx8DHwMgAx4DIAMfA2sCawJsAiADbAJrAm0CIQMiAyMDJAMiAyEDIQMlAyQDJAMlA3MCcwJ0AiQDdAJzAnUCJgMnAygDKAMpAyYDJwMqAygDJwN8AnsCewIqAycDfQJ7AnwCKwMsAy0DLAMrAy4DLgMvAywDLgMwAy8DLgOFAoQChAIwAy4DhgKEAoUCMQMyAzMDMgOLAjMDMgOKAosCjAKLAooCNAM1A5ACjwI0A5ACjwKQApECNgM3AzgDOAM5AzYDOgM5AzgDOAM7AzoDOgM7A5kCmQKYAjoDmAKZApoCPAM9Az4DPgM/AzwDPwM+A0ADoAI/A0ADQAOhAqACogKgAqECQQNCA0MDQwNEA0EDRANDA0UDRQNGA0QDRgNFA0cDRwNIA0YDSANHA6wCrAKrAkgDqwKsAq0CSQNKA0sDSgNJA0wDTQNKA0wDTANOA00DTQNOA7UCtQK0Ak0DtgK0ArUCTwNQA1EDUANSA1EDUgNQA1MDUgNTA1QDVAO8AlIDvAJUA74CvAK+AsACwAK/ArwCVQNWA1cDVwNYA1UDWQNVA1gDWANaA1kDWQNaA8gCyALHAlkDxwLIAsoCygLJAscCWwNcA10DXgNcA1sDWwNfA14D0AJeA18DXwPRAtAC0gLQAtECYANhA2IDYgNhA2MDYwNkA2ID2AJkA2MDYwPZAtgC2gLYAtkCZQNmA2cDZwNoA2UDZwNpA2gDaANpA+EC4QLgAmgD4ALhAuICagNrA2wDbQNsA2sDawNuA20DbgNvA20DbQNvA+oC6gLpAm0D6QLqAusCcANxA3IDcAPwAnED8ALvAnED7wLwAvECcwN0A/QC9ALzAnMD9gLzAvQCdQN2A3cDeAN3A3YDdgN5A3gDeAN5A3oDegN7A3gDewN6A3wDewN8A30DfgN/A4ADfgOBA38DgQN+A4IDggODA4EDggOEA4MDhQODA4QDhAOGA4UDhQOGA4cDhwOIA4UDiAOHA4kDigOLA4wDiwONA4wDjgOMA40DjQOPA44DjwOQA44DkQOOA5ADkAOSA5EDkQOSA5MDlAOVA5YDlgOXA5QDlwOYA5QDmQOUA5gDmAOaA5kDmwOZA5oDmgOcA5sDmwOcA50DngOfA6ADnwOeA6EDoQOiA58DoQOjA6QDpAOiA6EDpQOkA6MDpgOlA6MDpwOoA6kDqAOqA6kDqgOrA6wDrAOpA6oDqwOtA6wDrQOrA64DrgOvA60DrgOwA7EDsQOvA64DsgOxA7ADswO0A7UDswO2A7QDtgOzA7cDtwO4A7YDtwO5A7gDuQO3A7oDugO7A7kDvAO7A7oDvQO+A78DvwPAA70DvwPBA8ADwQO/A8IDwgPDA8EDwwPCA8QDxAPFA8MDxgPFA8QDxwPIA8kDyAPHA8oDygPLA8gDygN7A8wDzAPLA8oDfAPMA3sDfQN8A3sDzQPOA88DzgPQA88D0APRA9ID0gPPA9AD0QPTA9ID0wPRA9QD1APVA9MD1AOIA4cDhwPVA9QDiQOHA4gD1gPXA9gD1gPZA9cD2QPWA9oD2gPbA9kD2gPcA9sD3APaA5EDkQOSA9wDkwOSA5ED3QPeA98D3wPgA90D3wPhA+AD4QPfA+ID4gPjA+ED4wPiA5sDmwOcA+MDnQOcA5sD5APlA+YD5wPmA+UD5QPoA+cD5wPoA+kD6QOjA+cDowPpA6UDowOlA6YD6gPrA+wD6gPtA+sD7QPqA+4D7gPvA+0D7gPwA+8D8QPvA/AD8APyA/ED8QPyA7EDsQOwA/EDsAOxA7ID8wP0A/UD9AP2A/UD9wP1A/YD9gP4A/cD+AP5A/cDugP3A/kD+QO7A7oDugO7A7wD+gP7A/wD/AP9A/oD/QP+A/oD/wP6A/4D/gMABP8DxAP/AwAEAATFA8QDxAPFA8YDAQQCBAMEAQQEBAIEBQQEBAEEAgQEBAYEBwQEBAUEAwQCBAUEAwQFBAEEAgQGBAcEBwQFBAIEBwQGBAQEBgQHBAgEBwQGBAgEBgQJBAoEBgQKBAsECwQHBAYECwQMBAcEBgQHBAwEDAQJBAYEDQQOBA8EDgQNBBAEEQQOBBAEEgQTBBEEEgQJBBQEFQQWBBcEFQQPBBYEFwQPBBUEDQQXBBYEDQQPBBcEGAQZBBEEEQQQBBgEEQQZBA4EEQQaBBIECgQJBBIEGwQcBB0EHQQeBBwEHAQfBB0EHgQgBBwEHAQgBB8EIQQgBB4EHwQgBCIEHAQbBB0EHwQeBB0EHgQfBCIEIgQhBB4EIAQhBCIEIwQiBCEEIwQhBCIEJAQlBCEEIQQiBCYEJgQkBCEEIgQnBCYEIQQlBCcEJwQiBCEEKAQpBCoEKQQrBCoEKQQsBCsELQQrBCwELgQvBC0ELQQsBC4EMAQxBC4EKQQoBCoEKgQyBCkEKwQyBCoEMwQtBC8ELwQ0BDMELAQ0BC4ENQQ2BDcENwQ2BDgEOQQ6BDUENQQ3BDkEOwQ4BDwEPAQ6BDkEOQQ7BDwENwQ4BDsEPQQ+BD8EPQRABD4EQQRABD0EPgRABEIEQwRABEEEOQQ3BEIEQQQ9BD8EPwQ+BEEEPgRCBEMEQwRBBD4EQwRCBEAEQgRDBEQEQwRCBEQEQgQ3BDsEOwRDBEIEQgRDBDsEOwQ5BEIECgRFBAsERgQMBAsECwRFBEYERgRHBAwEDARHBAkEPAQ4BEgECgRIBDgEPAQUBAkEDwQOBBYEGAQWBA4EGAQOBBkEGQQTBEkESQQTBEoEPARIBEoEDQQWBBgEGAQQBA0EGQRJBBoEGgQRBBkEGQQRBBMESQRKBBIEEgQaBEkEEgRKBBMESgRIBAoECgQSBEoESgQSBBQEFAQ8BEoESwRMBE0ETgRMBEsETwRQBE4ETgRRBE8EUgRRBE4EUQRSBEcEOgROBFMEUwRUBDoEOgRUBDUETQRVBFYETQRQBFYEVgRVBE0EUARPBFYEVgRPBEsEVgRLBE0EUARNBEwEUARMBE4ETwRRBFMEUwRLBE8ETgRLBFMERwRXBFEEUQRXBFQEVARTBFEEUgROBDoEOgRHBFIERgRFBFcEVwRHBEYEVwRFBDYENgRUBFcEVAQ2BDUECQRHBDoEOgQ8BAkEWARZBEUERQQKBFgEWQRaBDYENgRFBFkEWwQ4BDYENgRaBFsEWwRYBAoECgQ4BFsEWQRYBFwEXARYBFsEXQRbBFoEXARbBF0EXgRfBFkEWQRcBF4EXwRgBFoEWgRZBF8EYQRdBFoEWgRgBGEEXgRcBF0EXQRhBF4EXgRiBF8EYgRjBGAEYARfBGIEYARjBGEEYgReBGQEZQRhBGMEZQRkBF4EXgRhBGUEZgRiBGQEYgRmBGcEZwRjBGIEZQRjBGcEaARmBGQEZARpBGgEagRoBGkEaQRrBGoEbARtBGkEaQRkBGwEZQRuBGwEbARkBGUEbwRuBGUEZQRnBG8EcARvBGcEZwRmBHAEcQRyBHMEcwR0BHEEdQR0BHMEcwR2BHUEdwR1BHYEcQR4BHIEdwR2BHIEdgR5BHIEcgR4BHcEegR7BHwEfAR9BHoEegR9BH4EfwR9BHwEfgR9BIAEeQR2BIAEfAR7BH4EewR6BH4EfAR+BIAEgAR/BHwEfQR/BIAEgQSABH8EgQR/BIAEcwRyBH8EfwSABHYEdgRzBH8EfwRyBHkEeQSABH8EJgSCBCQEJgQnBIMEgwSCBCYEJAQwBCUEJwSEBIMEMASEBCcEJwQlBDAEhQR1BHcEdQSFBCQEMAQkBDEEMQQkBIUEMgQsBCkELAQyBDMENAQsBDMEhgSHBDQEiASHBIYEiASFBHcEMwQyBCsEKwQtBDMELwSGBDQEhwQuBDQEhgQvBC4ELgSIBIYEhwSIBC4EiAQuBDEEMQSFBIgEiAR3BDAEMAQuBIgEiQSKBIsEjASNBI4EjQSPBI4EkASKBIkEhASQBJEEeASSBI8EjwSTBHgEcQSSBHgEjASLBJQElASLBIwEiwSMBI4EjgSJBIsEiwSKBI0EjQSMBIsEjgSPBIkEkQSQBIkEjwSRBIkEigSQBI8EjwSNBIoEkwSPBJAEkQSVBIQEkQSPBJIEkgSVBJEEkASEBHgEeASTBJAElQSCBIMEgwSEBJUElQSSBHQEdASCBJUEcQR0BJIEeASEBDAEMAR3BHgElgQkBIIEggSXBJYElwSCBHQEdASYBJcEmQSYBHQEdAR1BJkEJASWBJkEmQR1BCQEmgSWBJcEmQSWBJoEmASZBJsEmwSZBJoEnASaBJcElwSdBJwEnQSXBJgEmASeBJ0EnwSeBJgEmASbBJ8EnASfBJsEmwSaBJwEnQSgBJwEoASdBJ4EngShBKAEnwShBJ4EogScBKAEoQSfBKMEowSfBJwEnASiBKMEogSgBKQEpQSkBKAEoAShBKUEpQShBKMEpgSnBKIEogSkBKYEagRrBKcEpwSmBGoEqASiBKcEpwSpBKgEqASqBKMEowSiBKgEqwSlBKMEowSqBKsErASkBKUEpQSrBKwErQSuBK8ErwSwBK0ErQSxBK4EsgSuBLEEsASvBLIEswS0BLUEtgSzBLUEtQS3BLgEuQS6BLgEuAS7BLkEuAS8BLsEvQS5BLsEuwS+BL0EvgS7BLwEvAS/BL4EtwTABMEEtwTBBMIEwgS4BLcEuATCBMMEwwS8BLgEvwS8BMMEwwTEBL8ExQS1BLQExgTFBMcEtwS1BMUExQTGBLcEyATGBMcEugSwBLIEsgS4BLoEsgSxBLUEtQS4BLIEtQSxBK0ErQS2BLUErQSwBLoEugS2BK0ErgSyBK8EyQTKBMsEygS3BMsEwgTMBMMExATDBMwEzATNBMQEzgTEBM0EzQTPBM4EuQS9BNAExQS0BMcE0QTKBMkEwQTSBMIE0wTCBNIE0gTUBNMEwgTTBMwE1QTTBNQE1ATWBNUEzQTMBNME0wTVBM0E1wTVBNYE1gTYBNcEzwTNBNUE1QTXBM8EaQTXBNgE2QTaBNsE0ATcBNoE2gTZBNAEuQTQBNkEuQTdBLoE3gS2BN0EtgS6BN0EtgTeBLME3wTIBMcEygTABLcE4AThBOIE4gTjBOAE4QTkBOIE5QTmBOQE5AThBOUE5QTgBOME4wTmBOUE5wToBOkE5wTpBOoE6wTsBOcE7QTuBOsE6wTvBO0E7gTwBOsE8QTyBO4E7gTtBPEE8gTzBPAE8ATuBPIE7ATrBPQE9ATABOwE6wTwBPUE9QT0BOsE9QTwBPME8wT2BPUE6ATnBPcExwT3BPgE7AT4BPcE9wTnBOwE5gTjBO8E7wTrBOYE5gTrBOcE5wTkBOYE4gTkBOcE5wTqBOIE4gTqBO8E7wTjBOIE4ATlBOEE+QTsBPoE9QT7BPQE9gT8BPsE+wT1BPYE/AT2BP0E7QT+BP8E/wTxBO0E/gTtBO8ExwToBPcE+QT6BNEE+QTRBMkE+ATIBN8E3wTHBPgE+gTABNEE9ATSBMAEAAUBBdIE0gT0BAAF+wQABfQEAgUDBQEFAQUABQIF/AQCBQAFAAX7BPwEAwUCBQQF/QQEBQIFAgX8BP0EBQUGBQcFBwUIBQUF/wQFBQgFCAUJBf8EBgUFBf4EBQX/BP4E7wTqBN4E6QTeBOoE7ATABPoEtASzBN4ECgW9BL4EvgQLBQoFDAULBb4EvgS/BAwFDQUOBQ8FDwUQBQ0FDQUQBREFEQUSBQ0FEwUUBQ4FDgUNBRMFFQUTBQ0FDQUSBRUFEwUWBRQFFgUTBRUFEQUXBRgFGAUSBREFGQUaBQ8FDwUOBRkFCgUaBRkFGQW9BAoFDAW/BBgFGAUXBQwFbwQbBRwFHAVuBG8EcAQdBRsFGwVvBHAEHgUcBRsFGwUdBR4FHAUeBWwEbARuBBwFHwUVBR0FHQVwBB8FEgUeBR0FHQUVBRIFHgUSBW0EbQRsBB4F0gTBBMAE3QS5BCAF0gQhBdQEuQTZBAYFBgUgBbkE1gTUBCEFIQUiBdYEIwUkBSUFFQUfBSYFJgUWBRUFJwVoBGoEIwUoBdsE2wQkBSMFKAUGBdkE2QTbBCgFzgRtBBIFEgUYBc4EGAW/BMQExATOBBgFaQTYBCkFKQVrBGkEIgUpBdgE2ATWBCIFygTRBMAEbQTOBM8EHwUnBSYFFgUmBScFKgUUBRYFKwUOBRQFGQUOBSsFKwXcBBkFvQQZBdwE3ATQBL0EbQTPBNcE1wRpBG0EaAQfBXAEcARmBGgEJwUfBWgEJQUUBSoFJQUkBSwFLAUrBRQFFAUlBSwF2gQsBSQFJAXbBNoE2gTcBCsFKwUsBdoE6QToBLQE3gTpBLQELQUuBfIE8gTxBC0F8gQuBS8FLwXzBPIEMAUxBTIFMgUzBTAFMgU0BTUFNQUzBTIFMQU2BTcFNwUyBTEFMgU3BTgFOAU0BTIFNwU2BTkFOAU3BTkFKgUWBTkFOQU6BSoFOwU8BTUFNQU0BTsFMAU9BT4FPgUxBTAFLQXxBD4FPgU9BS0FLwU8BTsFOwXzBC8FqwSqBD8FPwVABasErASrBEAFQAU/BUEFqARBBT8FPwWqBKgEQAU4BUIFQgWsBEAFNAU4BUAFQAVBBTQFqQQ0BUEFQQWoBKkE3QTvBN4E7wTdBCAFIAX+BO8EAQUhBdIE/gQgBQYFIQUBBQMFAwUiBSEFJQUqBToFOgVDBSUFIwUlBUMFQwVEBSMFOAU5BUUFRQVCBTgFagSmBEYFRgUnBWoEBwUoBSMFIwVEBQcFKAUHBQYFNAWpBP0E/QQ7BTQF9gTzBDsFOwX9BPYEKQUEBacEpwRrBCkFBAUpBSIFIgUDBQQFOQUWBScFJwVGBTkFtAToBMcENgU6BTkFNgUxBUcFPgUJBUcFRwUxBT4F8QT/BAkFCQU+BfEEqQSnBAQFBAX9BKkErARCBaYEpgSkBKwERQVGBaYEpgRCBUUFRgVFBTkFOgU2BUMFSAVEBUMFNgVHBUgFSAVDBTYFCAUHBUQFRAVIBQgFRwUJBQgFCAVIBUcFSQVKBQwFDAUXBUkFCgVLBUwFTAUaBQoFGgVMBU0FTQUPBRoFTgVJBRcFFwURBU4FTwVQBUoFSgVJBU8FSwVRBVIFUgVMBUsFTAVSBVMFUwVNBUwFVAVPBUkFSQVOBVQFVQVQBU8FUQVWBVcFVwVSBVEFUgVXBVgFWAVTBVIFWQVVBU8FTwVUBVkFEQUQBVoFWgVOBREFEAUPBU0FTQVaBRAFTgVaBVsFWwVUBU4FTQVTBVsFWwVaBU0FWQVUBVsFUwVYBVkFWQVbBVMFWQVcBVUFWQVYBVcFVwVcBVkFVQVcBVYFXAVXBVYFVQVWBV0FXQVQBVUFVgVRBV0FUAVdBV4FXgVKBVAFUQVLBV4FXgVdBVEFSgVeBQsFCwUMBUoFSwUKBQsFCwVeBUsFLwVfBWAFYAU8BS8FYQViBS0FLQU9BWEFYwVhBT0FPQUwBWMFPAVgBWQFZAU1BTwFXwVlBWYFZgVgBV8FZwVoBWIFYgVhBWcFaQVnBWEFYQVjBWkFYAVmBWoFagVkBWAFZgVlBWsFbAVtBWgFaAVnBWwFbgVsBWcFZwVpBW4FZgVrBW8FbwVqBWYFcAUzBTUFNQVkBXAFYwUwBTMFMwVwBWMFcQVwBWQFZAVqBXEFYwVwBXEFcQVpBWMFcQVqBW8FaQVxBW8FbwVuBWkFawVyBW8FbAVuBW8FbwVyBWwFbQVyBWsFbQVsBXIFcwVtBWsFawVlBXMFcwVoBW0FdAVzBWUFZQVfBXQFaAVzBXQFdAViBWgFLgV0BV8FXwUvBS4FYgV0BS4FLgUtBWIF"},n0={at:"N/3O4/QAuvrE4x0AG/WP1UMAmuwf22D7gvqk5L0Arfj85dH/qPg617QAmvDC2n/8tP475GsDr/435MAC6fxD5FQD4vxI5KQC2v7T2OkF3f6Y2AMD2/7N2M0F3f6X2OcCM/3d4lUDzfzn4j8CYPzl4qQC/vso45UBNP091fEDb/t61RIAj/3y5WkCe/3d5TgCPP1d5lgCNP1S5jIC//2B4oED+P2M4mkCwvxw4i8DuPyJ4h8Cnfy/0q8EkvzV0sUApPy90pQEmfzX0qoA7fsa4/8BO/q44+gAtvaO03cB5e8W17n8uPz23KgB6fi53UD/3/oy42YBUflQ5EwA8PsZ4+MBQfq748wAV/zv5kUB+PsK5ywBkfyZ5kQBEfyi5iQBg/1e4n8Cdvxo4ksB5fvi1OIC+vew1bb+bfxy4poCZvux4mUBfft54gsChPoM49YAd/wR59QBcvwS58EBxfx65t8Bnfxs5rwB3/vk1P0C8/et1dH+WAc415kAYg/F2mT8ywLO4/QASQXE4x0AfgWi5KIATwf+5bb/KAHT2OkFJgGY2AMDGgND5FQDIANI5KMCTgE75GsDUwE35MACKAHN2M0FJgGX2OcCzgI91fEDlAR61RIAqQPo4r8CCwQl47AB0ALd4lUDNgPn4j8CdALy5WkChwLd5TgCxwJd5lgCzwJS5jICSwP23KgBGQe53UD/TQmO03cBHhAW17n8FQQa4/8BxwW44+gAIwUy42YBsQZQ5EwAEwQZ4+MBwgW748wAcgOZ5kQB8gOi5iQBqQPw5ikBBQQN5xEBlQNy4poCnASx4mUBHQTi1OICCAiw1bb+gAJe4n8CjQNo4ksBhQR54gsCfwUM49YAPgN65t8BZgNs5rwBiwMR59QBkQMS58EBIwTk1P0CDwit1dH+ggAV0+4FhADx0voBUgA64aMDWgBF4UQCRgE04YEDTgFF4SgCgwAZ0wkGhADw0hYC7/6K75IHatNGAQAEfvp67cgF7s9JBDQFcPWCArwEauBrEAgKzfbqAnYINuMtDiQJ5v5c78oHatMSATgEdfpM7QAG7s8VBGwFFAGK75IHmCxGAQAENgnqAnYIzBwtDiQJrApTAuMEmR83EEAKhQV67cgFFTBJBDQFHAFc78oHmCwSATgEjQVM7QAGFTAVBGwFifZs+1oFBOF7DSwJDvVlAPsDhOT1EKoKuvXGAH0FjuXCDysKmvTzAvMDWuZWDzsKUfVDAyAGb+hiDtcJ0Paw/YgGqeWzCdoHhPWeAg8IevFLCUEIcPcF+8wHXe9YAnoF7vXj+0gGue2+AykGUvja+FwIn/P6/8AEA/XJ/0UGPfL5Bq0Hg/gK+10JPPW4AXEFMArMAHEFdRrMDxEK9QplAPsDfhv1EKoKeQls+1oF/h57DSwJMwmw/YgGWRqzCdoHsQpDAyAGlBdiDtcJaQvzAvMDqBlWDzsKFQrj+0gGSRK+AykGkggF+8wHphBYAnoFfwqeAg8IiQ5LCUEIgAcK+10Jxgq4AXEF/wrJ/0UGxg35Bq0HsAfa+FwIYwz6/8AEovhh/KcKPvb0/uIEzfp+87sIH/QA95wBaPgK9ZwHu/Io+WsCmwcK9ZwHRw0o+WsCNgV+87sI5AsA95wBSwdn/JYKxAn+/sgEdPZn+2sFBOFwDUUJufaq/ZcGqeWoCfQHXPf/+t4HXe9NApQFQPjU+HAIoPPv/9oEjwln+2sF/h5wDUUJSQmq/ZcGWRqoCfQHpwj/+t4HpRBNApQFwwfU+HAIYwzv/9oEv/p589MIHvT19rYBQwV589MI5Av19rYBjQEA78IIvgyo8qr/hAEF76cIvgyz8pD/VgjU/+EK5Qv6AiIGBPf2/70GrtljDigJMv2C6ysGGcYTCewGc/XU/k4DCth7EUUKmfkb7nIFIsrxCP4GkPVzAAkESdqLEAUK1/a+AMgGgtsVDgoJevZK+asEtdZtDeYII/cuAeoH7d62DQMJcP2E7cgGvM2yBGwFyfaBAvQIB+WKC4MIOv/G7s4HIdex/eECdfYh+hQFTdz2CF4Hgval+mMFgN++BpsGVPexAAgJ+uVYCF0HZP5378QHNttj+rABI/8i7gkI9uNY9e3/xvUKACgGaufFCMcHG/8e7iMI9uNO9QcACvYyAEIHYuszB2YHj/4+7RAIA+t184n/l/5D7fYHA+t/82//qArO/lsD+SdwEV8K0QKC6ysG6jkTCewG5gj8/7AGVCZtDg4JLAm+AMgGgCQVDgoJiwptABUEuSWAEB8KagYb7nIF4DXxCP4Gjgkh+hQFtSP2CF4HyQDG7s4H4Six/eECOgmBAvQI/BqKC4MIngF378QHzCRj+rABrwixAAgJCBpYCF0HgAml+mMFgiC+BpsG5wAe7iMIDBxO9QcAPQoKACgGmRjFCMcH3wAi7gkIDBxY9e3/bAFD7fYHABV/82//dAE+7RAIABV184n/+QkyAEIHoRQzB2YHKv1960UGGcYICQYHkPkX7owFIsrnCBgHZ/1/7eIGvM2nBIYFMf/C7ugHIden/fsCXP5y794HNttZ+soBE/9L7zQIh+Ci99UAN/fXAC8Jkej2B1YHoPvK7bUG+dxA+VsBifhT9RAHReyB+78CefhN9SYHRex3+9kCZf8y7psIp+/g8m7/2QJ960UG6jkICQYHcgYX7owF4DXnCBgHSgeq8HAFODBICUAH+AgoAfUHFiGrDR0JmwJ/7eIGRjKnBIYF0QDC7ugH4Sin/fsCpwFy794HzCRZ+soBYwTK7bUGCSNA+VsBywjXAC8Jchf2B1YH7wBL7zQIfB+i99UAngAy7psIWxDg8m7/iQdN9SYHvRN3+9kCeQdT9RAHvROB+78CEPs17ToFcs/7E8YKbf+134MFDsKyFXUL2/QB9hoCRNnXF08MF/Yz8WoDM9MwFsYLv/lN8qAF0dNsEmQKhgIC3/4F78AHEbgJJfUw+14CJtyRFgsMHfc0/XYFxNwKE8MKsgLz4GkG3cHgDZYIrvh263UEMs0zE7UKxvXpAZoEg99yEqYKugCX5LsGtMMpC6EH5/fN7p4Eis4BEfUJKAsB9hoCvybXF08MlgC134MF9D2yFXUL8wQ17ToFkTD7E8YKfP0C3/4FFD8HEbgJQwZN8qAFMixsEmQK7Akz8WoD0CwwFsYL3gow+14C3SORFgsMVAd263UE0TIzE7UKUf3z4GkGJT7gDZYI5gg0/XYFPyMKE8MKHAjN7p4EeDEBEfUJSf+X5LsGTjwpC6EH9wYN918GBSrXDjYJgAL/3hsG78D8ENIJCvYt8YMDM9MlFuALrALw4IUG3cHWDbAItACS5NcGtMMeC7sH+Akt8YMD0CwlFuALgv3/3hsGFD/8ENIJV/3w4IUGJT7WDbAIT/+S5NcGTjweC7sH3ALzCUDrLwUe/s7sQwiNA4jsrgg1AejyGQRCAyLsagRjAEzyNfepAIPryvbE+070xfaHAAPtVfYM/AD1D/qQA57so/kl/5zzKvuTAB7tuvoD/On0U/owAHDs6Pm2+1H1kvkm/WnvKPk5+I32RPgo/Cby4Pcb9pD3mPl9+gnxJvlU9L/2mfWv9+b2XvX986D84Pz4A430aPwe/eHzTfyj8/T0C/x579b8AQAQ8tr2AQDO8dX2AQAeAt3zAQDUAbDz3PY1BK72efZ//sj1PgmHAAPtrQk2/urzzgipAIPrOQnR/bLz2ASTAB7tRwU0/tbzrwUwAHDsGwbv/bT01gctA4ftOgjBAMb0cQYm/Wnv2AYy+tn0awZ9+gnx1gZo9nn0vwco/CbyHQgE+Jz1agqv9+b2ogrq9Dz6tQOj8/T09ANx8Ir5IwP4A430kAOm/5fzJwk1BK72ggmbALj1Q/r1FIULQ/ovFlMKDfkVE/MMDfnmE/8LV/pDEhMSV/rGE6oQTPjoE60KTPgkFPMJ2PidDVgNMPm+Dt0MkvfxECQLkvdVEXgKfPcoEvAHfPdNEnMI0flKFAEI0fk2FO4GS/q3EtwBS/qVEosBkACoHaQMkADpHxgNNf2bGeUMNf3eG7gMAQBYHkMPAQAvIMsPc/rEDQwPc/pTDsoOAQCKFnAHAQDDFusFwf3sFSgEwf3UFfwCev2YE0z+ev1uE/n9XvfODir7XveXDt76uvnBCv8MuvnZCj4NGvxMCUQOGvyeCecOAQBXCDAPAQDYCPUPVAQNEqUSVASNEzYR9QYVE/MM9QbmE/8LwAX1FIULwAUwFlMKtwfoE60Ktwd6FPMJKgedDVgN0ga/DtsMcQjxECQLcQhUEXgKhwgoEvAHhwhMEnMIMgZKFAEIMgY2FO4GtwW3EtwBtwWUEosBjwXEDQwPjwUmDuAOQgLsFSgEQgLUFfwCiQKYE0z+iQJuE/n9pQjODir7pQiXDt76AQAxDQL3AQDvDLv26QNMCUQO6QOeCecOOwO/DXMROwPJDisRSQbBCv8MSQbZCj4NYPZsDzoK9/O7ECQKSfa8/8YCUvYXAJwCc/mm+50Hc/mM+4AHUvZ8BsEJpPQBBOUDrfW2AtACvPQXBoMCXfRhAj3/PPWmA8H9tvc/71P/tfcX71v/7fStDE8Ds/PDDkYHVPStCLsKy/OkDMwKAQBLFZIBAQArFUUBB/456pT78P2l6rX7n/7H3voCkv763jUBK/3O++4IK/25+9AIowlsDzoKCwy7ECQKsQl8BsEJYQt3A3oEkAam+50HkAaM+4AHugm8/8YCsgnm/6cCpQthAj3/xQrvAzT+Vgq2AtACRwveBTEDYwHH3voCcQH63jUBTAg/71P/TQgX71v/FgutDE8DUAzDDkYHrwutCLsKOAykDMwKYwQb6qf7hATM6t/75/amCMAFdfDPDwQIUfSADdEH/O8IEpsKnvO2BLoI1O+KDAwLu/Xu/G4IH/CNBZ8GUvi6/IUIoe/LBJkFBPN8EoT9deSbFbwLAvKTDVYA1ePiEbYLdfbzARQGD+OdDggJ4vMj++ED5d3bFZsMGwmmCMAFjg/PDwQIZQy2BLoILxCKDAwLsQuADdEHBhAIEpsKSAru/G4I5A+NBZ8GsQe6/IUIYRDLBJkFAA6TDVYALhziEbYL/gx8EoT9jhubFbwLjQnzARQG9BydDggJIQwj++EDHiLbFZsM",parts:"AgICAgICAgICAgICAAICAgICAgICAgACAgICAgACAgICAgICAgICAgICAAICAgICAgACAgICAgACAgICAgEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBBQUFBQQFBAUEAAAAAAAAAAAEBQQFBAQAAAAAAAADAwMAAAAAAwADAwMDAwMAAAADAwMDAwAAAAADAAADAAAAAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEB",index:"AAABAAIAAgADAAAABAAFAAYABwAFAAQACAAJAAoACgAJAAsADAALAAkACAAKAAsACwAMAAgACQAIAAwADQAOAA8AEAAOAA0AEQASABMAFAASABEAFAAVABMAFQAWABcAFwATABUAFgAVABQAEQATABcAFwAWABEAFAARABYAGAAZABoAGgAZABsAGgAcAB0AHQAYABoAHAAaABsAGwAYAB0AHQAcABsAGwAeABgAHwAgACEAIgAjACQAJAAjACUAJgAnACgAKQAnACYAJwApACoAKAAqACkAKQAmACgAKgAoACcAKwAsAC0ALQAsAC4AKwAvAC4AMAAxAC8ALwArADAALgAvADEALQAxADAAMAArAC0AMQAtAC4AMgAzADQANQAzADIANgA3ADIAMgA0ADYANQAyADcANQA3ADYANgA0ADUANAA4ADUAOQA6ADsAPAA7ADoAPQA+AD8APwBAAD0AQQBAAD8APwBCAEEAQwBEAEUARQBGAEMARwBIAEUARQBEAEcASQBKAEsATABNAE4ATwBQAFEAUgBTAFQAVQBWAFcAWABZAFoAWwBcAF0AXgBfAGAAYQBiAGMAZABlAGYASwBKAGcAaABNAEwAUQBpAE8AVABTAGoAawBWAFUAWgBZAGwAXQBtAFsAbgBfAF4AYwBvAGEAZgBwAGQAcQByAHMAdAB1AHYAdwB4AHkAegB7AHwAfQB+AH8AgACBAIIAgwCEAIUAhgCHAIgAiQCKAIsAjACNAI4AjwCQAJEAkgCTAJQAlQCWAJcAmACZAJoAdgCbAHQAeQB4AJwAnQB7AHoAfwCeAH0AnwCBAIAAoAChAKIAowCkAKUAiwCmAIkApwCNAIwAqACpAKoAkQCrAI8AlACTAKwArQCuAK8AsACxALIAswC0ALUAtgC3ALgAtwC2ALkAugC7ALwAvQC+AL8AwADBAMIAwwDEAMUAxgDFAMQAxwDIAMkAygDLAMwAzQC3AM4AuQDOALcAvADPALoAvwDQAL0A0QDEANIAxADRAMYAyQDTAMcAzADUAMoA1QDWANcA1wDWANUA2ADZANoA2gDbANwA3ADYANoA3ADbANkA2QDYANwA2QDdANsA2wDaANkA2QDbAN0A3gDfAN0A3QDfAN4A3wDgAN4A3wDhAOIA4wDiAOEA4QDkAOMA4QDfAOUA5QDfAN4A4ADlAN4A4ADfAOIA1gDmAOcA1gDnANcA1wDoANYA6QDoANcA6QDnAOYA5gDoAOkA5wDpANcA6gDWAOgA6ADrAOoA6wDoAOYA6gDrAOYA5gDWAOoA6wDsAO0A7QDsAOsA7QDuAOwA7wDwAOwA4wDkAPAA8ADvAOMA8QDsAPAA7QDsAPEA7QDxAO4A7wDsAO4A8gDzAPQA8gD1APMA9gD0APMA8wD3APYA9wDzAPUA9QD4APcA+QD1APIA+AD1APkA+QD6APgA+wD8AP0A/ADyAPQA9AD9APwA9AD2AP4A/AD/APIA+QDyAP8A/wAAAfkAAQH5AAAB+QABAfoAAgH6AAEB/gADAQQBBAEFAf4A9AD+AAUBBgEHAQgBBwEJAQgBCgELAQcBBwEGAQoBCwEMAQkBCQEHAQsBCAH8APsACAEJAQ0BDQEJAQwBDAEOAQ0B/QAIAfsACAH9AAYBDwEKAQYBCAH/APwADQEQAf8A/wAIAQ0BEAENAREBDgERAQ0BEgETAREBEQEOARIBBQEUARUBDwEVARQBFAEWAQ8BBQEVAQYBFQEPAQYBFwH2APcA9wD4ABcBGAEZARoBGAEaARsBGwEcARgBGQEYAR0BGAEcAR0BHgEcARsB9gAfARoBGgEZAfYAFwEfAfYAFwH4AB4B4AAdARwBHAHlAOAAHQHgAOIA/wAgAQABAQEAASABHQHiACEBIQEiAR0BIQHiAOMAAgHlABwBHAEeAQIBHgH4APoA+gACAR4B4QACARMBEwHkAOEAAQETAQIBGQEDAfYAAwH+APYAAgHhAOUAIwEdASIBHQEjARkBBAEZASMBIwEFAQQBBAEDARkBCwEKASQBJAEMAQsBJQEmAScBJwEoASkBKQElAScBJgEqASsBKwEnASYBKwEoAScBKQEoASwBJQEtAQoBCgEmASUBCgEtASQBLAEMASQB7gDxACgBKAErAe4A7wDuACsB9AAGAf0AEAEgAf8ABgH0AAUBIAEQAREBEQEBASABIwEiASoBKgEmASMBKwEqAS4BLgHvACsB4wDvAC4BLgEhAeMAIwEmAQUBKAHxABIBEgEsASgBDgEMASwBLAESAQ4B8ADkABMBAQERARMBKgEiASEBIQEuASoBCgEWASYBCgEPARYB8QDwABMBEwESAfEAFAEFASYBJgEWARQBFwEeAS8BFwEwATEBMQEfARcBHwExATIBMgEaAR8BMwEvAR4BHgEbATMBMAE0ATUBNQExATABMQE1ATYBNgEyATEBNgE0AS8BLwEzATYBNwE1ATQBNwE2ATUBNgE3ATQBGwEaATMBMgEzARoBNgEzATIBMAEvATQBLwEwARcBOAEsASQBOQE6ASQBJAEtATkBOwE5AS0BLQElATsBLAE4ATwBPAEpASwBPQE+AToBOgE5AT0BPwE9ATkBOQE7AT8BOAE+AT8BPwE8ATgBPgE9AUABPQE/AUABPgFAAT8BPAElASkBJQE8ATsBOwE8AT8BPgE4AToBJAE6ATgB"},Vn=0,uo=1,po=2,oi=3,As=4,Un=5,gr=n=>Uint8Array.from(atob(n),e=>e.charCodeAt(0)),lc=({at:n,parts:e,index:t})=>{const i=new Int16Array(gr(n).buffer),a=[...gr(e)],s=(r,o)=>[i[r*6+o]/1e3,i[r*6+o+1]/1e3,i[r*6+o+2]/1e3];return{rest:a.map((r,o)=>s(o,0)),open:a.map((r,o)=>s(o,3)),part:a,faces:[...new Uint16Array(gr(t).buffer)]}},mr={beak:17.6,beakWidth:5.8,beakDepth:8.9,leg:24.7,wing:105,tip:33.9,inner:68.8,tail:69.8,weight:40.3};let a0,s0;const Rt=(n,e,t)=>n+(e-n)*t,Ei=(n,e,t)=>{const i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},cc=(n,e)=>[(n[0]+e[0])/2,(n[1]+e[1])/2,(n[2]+e[2])/2],gn=([,n,e])=>Ei(0,1,(n-3+(e-2.4)*1.1)/3);function r0(n,e){let t={rest:[...n.rest],open:[...n.open],part:[...n.part],faces:n.faces};for(let i=0;i<e;i++){const a=new Map,s=[],{rest:r,open:o,part:l,faces:c}=t,f=r.length,g=(d,p)=>{if(l[d]!==oi&&l[d]!==Vn||l[p]!==oi&&l[p]!==Vn||Math.abs(gn(r[d])-gn(r[p]))<.13)return-1;const A=Math.min(d,p)*f+Math.max(d,p),_=a.get(A);return _!==void 0?_:(r.push(cc(r[d],r[p])),o.push(cc(o[d],o[p])),l.push(gn(r[r.length-1])>.5?oi:Vn),a.set(A,r.length-1),r.length-1)};for(let d=0;d<c.length;d+=3){const p=[c[d],c[d+1],c[d+2]],A=[g(p[0],p[1]),g(p[1],p[2]),g(p[2],p[0])],_=A.filter(u=>u>=0).length;if(!_)s.push(...p);else if(_===3)s.push(p[0],A[0],A[2],A[0],p[1],A[1],A[2],A[1],p[2],A[0],A[1],A[2]);else{const u=_===1?A.findIndex(v=>v>=0):(A.findIndex(v=>v<0)+1)%3,[h,w,S]=[p[u],p[(u+1)%3],p[(u+2)%3]],x=A[u],y=A[(u+1)%3];_===1?s.push(h,x,S,x,w,S):s.push(x,w,y,h,x,S,x,y,S)}}t={rest:r,open:o,part:l,faces:s}}return t}function Cs(n,e=!1){const{size:t}=n,i=B=>t[B]/mr[B]*(n.scale??1)**(B==="weight"?3:1),a=i("beak"),s=i("beakWidth"),r=i("beakDepth"),o=i("leg"),l=i("wing"),c=i("inner"),f=i("tail"),g=i("weight"),d=f*(n.tail??1),p=Math.cbrt(g),A=p**.8*(n.head??1),_=(n.neck??0)*p,u=(t.tip/t.wing-mr.tip/mr.wing)*1.6;let h=e?s0??=lc(n0):a0??=lc(i0);_>1.2*p&&(h=r0(h,e?2:3));const{part:w,faces:S}=h,x=w.length,y=(n.lean??0)*Math.PI/180,v=[Math.cos(y),Math.sin(y)],m=n.wide??.94,M=n.long??1.1,k=n.deep??.92,C=p**.9*.85*(n.foot??1),I=n.thick??1,G=1-(n.slender??.5),P=(n.tibia??0)*p,N=([B,L,q])=>[B*p*m,L*p*M,q*p*k+(n.arch??0)*p*.9*Ei(-3.5,-8.5,L)],H=[0,4.2,3.2],ee=6.55,V=3.25,ie=(B,L,q=!0)=>{const Y=gn(B),re=N(B),J=N(H),ye=L?_*(n.tucks?.05:.1):_*(n.tucks?.45:.92),pe=L?_*(n.tucks?.12:.95):_*.32;let se=[J[0]+(B[0]-H[0])*A*(n.broad??1),J[1]+(B[1]-H[1])*A*(n.flat??1),J[2]+(B[2]-H[2])*A];if(q&&B[1]>ee-.3&&Math.abs(B[0])<.8){const Hi=Ei(ee-.3,ee+.35,B[1]),Si=Math.max(0,B[1]-ee),zs=J[1]+(ee-H[1])*A*(n.flat??1),Fa=J[2]+(V-H[2])*A,ia=a*(n.bill??1),Mn=Si/2;se=[Rt(se[0],B[0]*s*I*(n.spoon?1+.5*Mn:1),Hi),Si>0?zs+Si*ia:se[1],Rt(se[2],Fa+(B[2]-V)*r*I*(n.spoon?1-.35*Mn:1),Hi)-(n.hook??0)*Mn*Mn*ia]}const Te=[se[0],se[1]+pe,se[2]+ye];if(_<=1.2*p&&!n.slender||Y<=0||Y>=1)return[Rt(re[0],Te[0],Y),Rt(re[1],Te[1],Y),Rt(re[2],Te[2],Y)];const Ke=Hi=>[0,Rt(3.1,5.1,Hi),Rt(1.9,4,Hi)],ht=Ke(Y),Ht=N(Ke(0)),Jt=Ke(1),Qi=[0,J[1]+(Jt[1]-H[1])*A*(n.flat??1)+pe,J[2]+(Jt[2]-H[2])*A+ye],zi=Y*Y,sn=zi*Y,pi=2*sn-3*zi+1,wn=sn-2*zi+Y,ea=3*zi-2*sn,ta=sn-zi,rn=L?.4*_+p:n.tucks?2.2*_+p:1.1*_+p,vn=Rt(Rt(p,p*G,Ei(0,.4,Y)),A,Ei(.6,1,Y));return[(B[0]-ht[0])*vn,pi*Ht[1]+wn*rn+ea*Qi[1]+ta*rn+(B[1]-ht[1])*vn,pi*Ht[2]+wn*(L?0:p*.6)+ea*Qi[2]+ta*p*.4+(B[2]-ht[2])*vn]},X=[1.88,-1.9,-3.3],ne=(B,L)=>{const q=Math.sign(B[0]),Y=N([X[0]*q,X[1],X[2]]),re=Math.min(1,Math.max(0,(X[2]-B[2])/1.6)),J=Math.min(1,o/p/1.8),ye=3.08*o,pe=ge===Un?C:p,se=[Y[0],Y[1]+ye*.75*(1-.8*J),Y[2]-P-ye*(.62+.36*J)],Te=p*.75;let Ke=ge===Un?[se[0]+(B[0]-q*1.87)*pe,se[1]+(B[1]-.47)*pe,se[2]+(B[2]+4.92)*pe]:[Y[0]+(B[0]-q*X[0])*Te,Rt(Y[1],se[1],re)+(B[1]-Rt(-1.9,.47,re))*Te,Rt(Y[2],se[2],re)];if(L){const ht=Ke[1]-Y[1],Ht=Ke[2]-Y[2];Ke=[Rt(Ke[0],Ke[0]*.75,1),Y[1]+Ht*.95-ht*.2,Y[2]+.9*p+(ht*.35+Ht*.12)*.6]}return Ke};let ge=0;const _e=[2.7,4,2.7],Qe=7.8,$=Rt(p,l,.5)*(n.arm??1),ue=16.15,we=B=>{const L=Math.sign(B[0])||1,q=Math.abs(B[0]),Y=N(_e),re=Math.min(q,Qe)-_e[0],J=Math.max(0,q-Qe),ye=J/(ue-Qe),pe=c*(n.chord??1)*(1-Math.max(-.35,Math.min(.75,u))*ye**1.5),se=-Math.max(0,u)*5*p*ye*ye;return[L*(Y[0]+re*(re<0?p:$)+J*l),Y[1]+(B[1]-_e[1])*Rt(p,pe,Ei(3,5,q))+se,Y[2]+(B[2]-_e[2])*p]},Be=B=>{const q=2.1-B[1],Y=q<0?p*.7:Math.min(l*(n.folds??1),p*1.75),re=q<0?1+q*.1:1,J=N(B),ye=Math.max(0,q*Y-9.5*p)/p;return[J[0]*(1.04-Math.min(.5,ye*.12))*re,2.1*p*M-q*Y,J[2]+.05*p+ye*.12*p]},me=(B,L)=>{const Y=N([0,-6.4,1]),re=-6.4-B[1],J=Math.min(1,Math.abs(B[0])/(L?5:2.8)),ye=d*1.22*(1+(n.fork??0)*(J-.6)),pe=p**.4*d**.6,se=(L?.8:.5)*pe*(n.fan??1);if(re<=0)return N(B);const Te=re/5.2;return[B[0]*Rt(p*.9,se,Math.min(1,Te*2)),Y[1]-re*ye,Y[2]+(B[2]-1)*p*(L?.7:.4)*(1-.5*Math.min(1,Te))+(n.arch&&!L?(1-J)*p*Te*2.2:0)+(n.arch??0)*p*(Te*5-Te*Te*(n.droop??0))]},Ue=(B,L,q,Y=!0)=>{if(ge=L,L===uo)return q?we(B):Be(B);if(L===po)return me(B,q);if(L===As||L===Un)return ne(B,q);const re=ie(B,q,Y),J=Ei(-1.6,-3.4,B[2])*(Math.abs(B[0])>.6?1:0);return[re[0],re[1],re[2]-(q?0:P*J)]},ot=N([0,-1,-2.2]),De=(B,L,q)=>{const Y=q===As||q===Un?0:q===Vn?1-Ei(-2.4,-3.6,L[2])*Ei(.4,1,Math.abs(L[0])):1,re=B[1]-ot[1],J=B[2]-ot[2];return[B[0],Rt(B[1],ot[1]+re*v[0]-J*v[1],Y),Rt(B[2],ot[2]+re*v[1]+J*v[0],Y)]},qe=(B,L)=>{if(!y||L<=0)return B;const q=De(ie(H,!1),H,oi),Y=-y*.85*L,re=B[1]-q[1],J=B[2]-q[2];return[B[0],q[1]+re*Math.cos(Y)-J*Math.sin(Y),q[2]+re*Math.sin(Y)+J*Math.cos(Y)]},nt=(B,L,q=!0)=>{const Y=De(Ue(B,L,!1,q),B,L);return L===oi||L===Vn?qe(Y,Ei(.5,1,gn(B))):Y},Ne=[],Et=[],lt=[],Ct=[],et=[],Nt=[],_t=[...S];for(let B=0;B<x;B++){const L=w[B],q=h.rest[B];Ne.push(nt(q,L)),Et.push(Ue(L===uo||L===po?h.open[B]:q,L,!0)),lt.push(...o0(n,L,q,h.open[B])),Ct.push(L===As||L===Un?4:L),et.push(L===oi||L===Vn?gn(q):0),Nt.push(...q)}const at=(B,L,q,Y=3,re=6)=>{const J=Td(q),ye=Ne.length;for(let pe=0;pe<=Y;pe++)for(let se=0;se<re;se++){const Te=(pe/Y-.5)*Math.PI,Ke=se/re*Math.PI*2,ht=[L[0]*Math.cos(Te)*Math.cos(Ke)*A,L[1]*Math.cos(Te)*Math.sin(Ke)*A,L[2]*Math.sin(Te)*A];for(const[Ht,Jt]of[[Ne,!1],[Et,!0]]){const Qi=Jt?ie(B,!0,!1):nt(B,oi,!1);Ht.push([Qi[0]+ht[0],Qi[1]+ht[1],Qi[2]+ht[2]])}if(lt.push(...J),Ct.push(oi),et.push(1),Nt.push(B[0]+ht[0]/A,B[1]+ht[1]/A,B[2]+ht[2]/A),pe<Y){const Ht=ye+pe*re+se,Jt=ye+pe*re+(se+1)%re;_t.push(Ht,Jt,Ht+re,Jt,Jt+re,Ht+re)}}},pt=n.eye??1;if(n.owl){const B=n.paint,L=B.face??B.brow??B.throat??B.breast??B.body,q=B.crown??B.head??B.body,Y=re=>H[1]+re/(n.flat??1);at([0,Y(.5),3.95],[1.7,1.15,1.6],q,e?3:6,e?6:12);for(const re of[-1,1])at([re*.64,Y(1.15),3.8],[1.02,.62,1.24],q,e?2:5,e?5:10),at([re*.62,Y(1.2),3.8],[.86,.72,1.06],L,e?2:5,e?5:10);at([0,Y(1.72),3.45],[.17,.3,.42],B.beak,3,6)}if(!e||n.owl)for(const B of[-1,1]){const L=n.owl?[B*.62,H[1]+1.88/(n.flat??1),4]:[B*1.12,5.8,4.05];n.paint.ring&&at([L[0]*.98,L[1],L[2]],[.16,.34*pt,.34*pt],n.paint.ring,e?2:3,e?4:7),n.owl?(at(L,[.36*pt,.16,.36*pt],n.paint.iris??"#1a1512",3,7),at([L[0],L[1]+.12/(n.flat??1),L[2]],[.2*pt,.1,.2*pt],"#0b0a0a",2,6)):(n.paint.iris&&at(L,[.15,.27*pt,.27*pt],n.paint.iris),at([L[0]*1.05,L[1],L[2]],[.13,.18*pt,.18*pt],"#0b0a0a"))}if(n.comb){for(let B=0;B<5;B++)at([0,6.5-B*.42,5+.25*Math.sin((B+1)*.6)],[.09,.32,.5*n.comb*(1-.1*B)],"#b3261c",3,5);for(const B of[-1,1])at([B*.3,6.3,2.5],[.12,.25,.55*n.comb],"#b3261c",3,5)}if(n.crest)for(let B=0;B<6;B++){const L=B/5;at([0,6-L*1.9,4.6+L*n.crest*.55],[.7*(1-L*.6),.75*(1-L*.45),.55+L*n.crest*.75],n.paint.crest??n.paint.crown??n.paint.head??n.paint.body,3,e?5:7)}if(n.ears)for(const B of[-1,1])at([B*1.05,5.7,5.2],[.24,.24,n.ears],n.paint.crown??n.paint.head??n.paint.body,3,5);const Bt=Ne.filter((B,L)=>Ct[L]===4),F=Math.min(...(Bt.length?Bt:Ne).map(B=>B[2])),Ut=Bt.length?Bt.reduce((B,L)=>B+L[1],0)/Bt.length:0,tt=N([0,0,.5]),st=(B,L,q)=>new wt(B.flatMap(Y=>[Y[0]/100,(Y[2]-q)/100,-(Y[1]-L)/100]),3),le=new Kt().setIndex(_t),gt=B=>{const L=new Kt().setIndex(_t).setAttribute("position",B);return L.computeVertexNormals(),L.getAttribute("normal")},Re=st(Ne,Ut,F),Fe=st(Et,tt[1],tt[2]);le.setAttribute("position",Re).setAttribute("normal",gt(Re)).setAttribute("aOpen",Fe).setAttribute("aFan",gt(Fe)),le.setAttribute("aColor",new wt(lt,3)).setAttribute("aLimb",new wt(Ct,1)).setAttribute("aBend",new wt(et,1)).setAttribute("aAt",new wt(Nt,3));const T=we([Qe,4,2.7]),b=we([ue,4,2.7]),U=N(_e),ae=Ne.map(B=>B[1]),te=B=>[(B[2]-F)/100,-(B[1]-Ut)/100],oe=te(De(N(H),H,oi)),de=te(ot);let Z=0;for(let B=0;B<x;B++)w[B]===oi&&h.rest[B][1]>h.rest[Z][1]&&(Z=B);const j=([B,L],[q,Y],re)=>{const J=Math.sin(-re),ye=Math.cos(-re);return[q+(B-q)*ye-(L-Y)*J,Y+(B-q)*J+(L-Y)*ye]},ce=_>1.2*p?1.7:.75,ve=B=>[Math.min(ce,B*1.1),Math.min(1.05,B*.6)],D=([B,L])=>j(j(te(Ne[Z]),oe,B),de,L)[0];let K=ve(.3);for(let B=.35;B<1.9&&D(K)>.004;B+=.05)K=ve(B);return{geometry:le,measures:{shoulder:U[0]/100,wrist:T[0]/100,tip:b[0]/100,high:(U[2]-tt[2])/100,tall:(Math.max(...Ne.map(B=>B[2]))-F)/100,belly:(Math.min(...Ne.filter((B,L)=>Ct[L]===0).map(B=>B[2]))-F)/100,long:(Math.max(...ae)-Math.min(...ae))/100,neck:oe,hip:de,bend:K}}}const dc=new Map,Td=n=>{let e=dc.get(n);if(!e){const t=new We().setStyle(n,wa);dc.set(n,e=[t.r,t.g,t.b])}return e};function o0(n,e,t,i){const a=n.paint,s=a.body,r=a.wing??s,o=a.head??s,l=a.breast??s,c=a.back??r,[f,g,d]=t,p=Math.abs(f);return Td((()=>{if(e===As||e===Un)return a.legs;if(e===po){const u=(-6.4-g)/5.2,h=Math.abs(i[0])/5;return a.tailTip&&u>.8?a.tailTip:a.tailEdge&&h>.72?a.tailEdge:a.tail??r}if(e===uo){const u=(Math.abs(i[0])-2.7)/13.45,h=5.2-i[1];return a.patch&&u>.42&&u<.72&&h>.6&&h<3.6?a.patch:a.bar&&u<.45&&(h>2.7&&h<3.9||h>6.2)?a.bar:a.tipSpot&&u>.93?a.tipSpot:u>(n.tipsFrom??.62)?a.tips??r:h<2.6&&u<.55?a.coverts??r:a.flight??r}const _=gn(t);return e===oi||_>.55?g>6.5&&p<.75&&d<4.15&&!n.owl?a.bill&&g>7.6?a.bill:a.beak:a.brow&&d>4.25&&d<4.75&&g>4.6&&p>.5?a.brow:a.mask&&d>3.5&&d<4.45&&g>4.7?a.mask:d>4.5-Math.max(0,5-g)*.5&&!(d<3.2)?g<4.9&&a.nape?a.nape:a.crown??o:a.cheek&&d>2.5&&d<3.7&&g<6&&p>.7?a.cheek:d<2.9&&g>4.2?n.neck&&n.neck>1.5&&a.collar&&g<5.4?a.collar:a.throat??o:g<4.9&&a.nape&&d>3?a.nape:o:_>.12?d>2.6?a.nape??(_>.3?o:c):_>.3?a.collar??a.throat??l:a.collar??l:d>1.5?g<-4.5?a.rump??c:c:g<-5.2?d>.6?a.rump??c:a.vent??a.belly??l:g>1.2&&d>-2?l:p>2.2&&d>.4?a.flank??a.belly??l:a.belly??l})())}function Cd(n){if(typeof n!="string")return"look"in n?n.look:n;const e=Md(n);if(!e)throw new Error(`The catalog has no bird like "${n}"`);return e.look}const Bd=n=>Math.min(11,2.2*n.tip**-.85)*.9,pn=(n,e,t)=>n+(e-n)*t;function l0(n,e,{fold:t,beat:i,look:a,down:s}){const r=n.getAttribute("position"),o=n.getAttribute("aOpen"),l=n.getAttribute("aLimb"),c=n.getAttribute("aBend"),f=new Float32Array(r.count*3),g=Math.min(1,t),d=i>=0?1:0,p=pn(.13,Math.sin(i)*.72+.14,d),A=pn(-.03,p*.35+Math.sin(i-1.15)*.75,d),_=d*Math.max(0,Math.cos(i))*.35;for(let u=0;u<r.count;u++){let h=o.getX(u),w=o.getY(u),S=o.getZ(u);const x=l.getX(u),y=c.getX(u);if(x===1){const m=Math.sign(h),M=Math.max(0,Math.abs(h)-e.shoulder),k=Math.max(0,Math.abs(h)-e.wrist),C=M-k;w+=Math.sin(p)*C+Math.sin(A)*k,S+=_*k*.45,h=m*(Math.min(Math.abs(h),e.shoulder)+Math.cos(p)*C+Math.cos(A)*k*(1-_))}h=pn(h,r.getX(u),g),w=pn(w,r.getY(u),g),S=pn(S,r.getZ(u),g);const v=(m,M,k)=>{const C=Math.sin(k),I=Math.cos(k),G=w-m,P=S-M;w=m+I*G-C*P,S=M+C*G+I*P};if(y>0){const m=pn(0,e.neck[0],g),M=pn(S,e.neck[1],g),k=Math.sin(a*g*y),C=Math.cos(a*g*y),I=S-M;S=I*C-h*k+M,h=h*C+I*k,v(m,M,-s*e.bend[0]*y*g)}x===4?w+=Math.max(0,t-1)*e.belly*yd:s>0&&v(e.hip[0],e.hip[1],-s*e.bend[1]*g),f.set([h,w,S],u*3)}return new di(f,3)}const c0={stand:{fold:1,beat:0,look:0,down:0},feed:{fold:1,beat:0,look:0,down:1},rest:{fold:2,beat:0,look:0,down:0},glide:{fold:0,beat:-1,look:0,down:0},fly:{fold:0,beat:0,look:0,down:0}};function d0(n,{pose:e="stand",look:t=0,plain:i=!1}={}){const a=Cd(n),{geometry:s,measures:r}=Cs(a,i),o={...c0[e],look:t},l=new Kt().setIndex(s.index),c=8,f=[],g=h=>{const w=new Kt().setIndex(s.index).setAttribute("position",l0(s,r,{...o,beat:h}));return w.computeVertexNormals(),w},d=g(o.beat);l.setAttribute("position",d.getAttribute("position")).setAttribute("normal",d.getAttribute("normal"));const p=new We,A=s.getAttribute("aColor"),_=new Float32Array(A.count*3);for(let h=0;h<A.count;h++)p.setRGB(A.getX(h),A.getY(h),A.getZ(h),Xt).toArray(_,h*3);if(l.setAttribute("color",new di(_,3)),e==="fly"){const h=Array.from({length:c-1},(x,y)=>g((y+1)/c*Math.PI*2)),w=(x,y)=>new wt(Array.from(x.array,(v,m)=>v-y.array[m]),3);l.morphTargetsRelative=!0;for(const x of["position","normal"])l.morphAttributes[x]=h.map(y=>w(y.getAttribute(x),d.getAttribute(x)));const S=1/Bd(r);f.push(new Qf("fly",S,[new Ls(".morphTargetInfluences",Array.from({length:c+1},(x,y)=>y/c*S),Array.from({length:c+1},(x,y)=>h.map((v,m)=>m+1===y?1:0)).flat())]))}l.setAttribute("aAt",new di(Float32Array.from({length:A.count*4},(h,w)=>{const S=w>>2,x=w&3;return x===3?s.getAttribute("aLimb").getX(S)<3.5?1:0:s.getAttribute("aAt").array[S*3+x]}),4));const u=new Cf({vertexColors:!0,roughness:.85,side:li});return u.onBeforeCompile=h=>{h.uniforms.uMarks={value:new ke(a.grain??0,a.spots??0)},h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aAt; varying vec4 vAt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAt = aAt;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 uMarks; varying vec4 vAt;
${Sd}`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = marked(diffuseColor.rgb, vAt, length(vViewPosition));`)},s.dispose(),Object.assign(new ti(l,u),{measures:r,animations:f,dispose(){l.dispose(),u.dispose()}})}const Bs={flock:{about:"In flocks on pavement and roofs, like pigeons, sparrows and starlings",many:[4,12],shy:1.9,fast:11,seats:{ground:5,lawn:2,roof:3,lamp:.4,tree:.6},step:"walk",pace:.45,roam:2.2,glide:.12,wheel:.5},pair:{about:"Alone or in pairs, like many doves",many:[1,3],shy:2.6,fast:12,seats:{ground:3,lawn:3,roof:2,lamp:1,tree:1},step:"walk",pace:.35,roam:2,glide:.08,wheel:0},chicken:{about:"Scratching on the ground, and running before they fly",many:[3,8],shy:2.1,fast:6,seats:{lawn:6,ground:4},step:"walk",pace:.4,roam:4,glide:0,wheel:0,runs:!0},crow:{about:"Walking on lawns and sitting on roofs, like crows and magpies",many:[1,3],shy:4.5,fast:9,seats:{lawn:3,ground:1.5,roof:2.5,lamp:1.5,tree:2},step:"walk",pace:.45,roam:4,glide:.2,wheel:.1},song:{about:"Singing in trees and hopping below them",many:[1,2],shy:3.2,fast:8,seats:{tree:5,lawn:2.5,ground:1,roof:.7,lamp:.5},step:"hop",pace:.8,roam:2,glide:.25,wheel:0},lawn:{about:"Running over lawns, like robins and blackbirds",many:[1,2],shy:3.6,fast:10,seats:{lawn:9,shore:1.5,ground:.5},step:"dash",pace:1.5,roam:6,glide:.1,wheel:0},parrot:{about:"In loud flocks from tree to tree",many:[3,9],shy:4,fast:13,seats:{tree:7,lawn:2},step:"walk",pace:.25,roam:2,glide:.1,wheel:.6},tern:{about:"Hovering around trees, like the white tern",many:[1,2],shy:3,fast:8,seats:{tree:8},step:"still",pace:0,roam:0,glide:.1,wheel:.7},gull:{about:"Gliding between roofs, lamps and water",many:[1,5],shy:3.4,fast:9,seats:{ground:1.5,roof:3,lamp:2,water:2,shore:3},step:"walk",pace:.32,roam:3,glide:.65,wheel:.55,out:"both"},water:{about:"Swimming, like ducks and coots",many:[2,7],shy:2.4,fast:14,seats:{water:9,shore:1.5},step:"walk",pace:.3,roam:7,glide:0,wheel:.15,runs:!0,out:"both"},graze:{about:"Grazing in flocks near water, like geese",many:[4,10],shy:2.6,fast:13,seats:{lawn:4,shore:4,water:2.5},step:"walk",pace:.35,roam:5,glide:.05,wheel:.3,runs:!0},perch:{about:"Drying off on posts, like cormorants and pelicans",many:[1,3],shy:5,fast:12,seats:{lamp:2,roof:1,water:4,shore:2},step:"still",pace:.2,roam:5,glide:.3,wheel:0},wader:{about:"Standing still in shallow water, like herons",many:[1,1],shy:6,fast:8,seats:{shore:8,lawn:1},step:"still",pace:.3,roam:4,glide:.1,wheel:0},nightwader:{about:"Like a heron, but out at night",many:[1,2],shy:4.5,fast:8,seats:{shore:7,tree:2},step:"still",pace:.25,roam:3,glide:.1,wheel:0,out:"both"},ibis:{about:"Probing lawns in small groups",many:[2,6],shy:2.6,fast:10,seats:{lawn:8,shore:2,ground:1},step:"walk",pace:.4,roam:5,glide:.2,wheel:.2},air:{about:"Always in the air, like swifts and swallows",many:[5,10],shy:0,fast:12,seats:{},step:"still",pace:0,roam:0,glide:.5,wheel:1,sky:!0},soar:{about:"Circling high up, like hawks and vultures",many:[1,2],shy:0,fast:9,seats:{},step:"still",pace:0,roam:0,glide:.96,wheel:1,sky:!0},owl:{about:"Asleep by day and hunting at night",many:[1,1],shy:7,fast:7,seats:{tree:6,roof:2.5,lamp:2},step:"still",pace:0,roam:0,glide:.5,wheel:0,out:"night"}},h0=["id","name","scientific","alsoCalled","parent","formOf","share","typical","way","shape","paint","size","sizeFrom"],Ar=(n,e=80)=>typeof n=="string"&&n.trim()!==""&&n.length<=e,da=n=>typeof n=="object"&&n!==null&&!Array.isArray(n);function f0(n){const e=[],t=n.filter(s=>da(s.bird)),i=Oo(t.map(s=>s.bird)),a=new Map;for(const{file:s,bird:r}of n){const o=c=>e.push(`birds/${s}: ${c}`);if(!da(r)){o("isn't valid JSON. Look for a missing quote or an extra comma");continue}(!/^[a-z0-9-]+$/.test(r.id??"")||s!==`${r.id}.json`)&&o('"id" must be simple, such as song-thrush, and match the file name');for(const c of Object.keys(r))h0.includes(c)||o(`"${c}" isn't a field we use`);Ar(r.name)||o('needs "name"');const l=!r.formOf&&!r.size&&!r.paint;if(r.formOf){const c=i.byId.get(r.formOf);(!c||c.formOf||!c.size)&&o(`"formOf" must be a species in the catalog, and "${r.formOf}" isn't`),(r.parent||r.scientific)&&o('a form takes "parent" and "scientific" from its species, so leave them out'),r.paint||o('a form needs its own "paint"')}else{Ar(r.scientific)||o('needs "scientific"'),(r.parent?!i.byId.has(r.parent):!l)&&o(r.parent?`its parent "${r.parent}" isn't in the catalog`:'needs "parent", its family, such as corvidae');const c=i.byId.get(r.parent??"");c&&(c.size||c.formOf)&&o(`its parent "${r.parent}" must be a family or an order`),!l&&c&&!c.typical&&o(`its parent "${r.parent}" must be a family, not an order`),!l&&!r.size&&o('needs "size", its measurements'),!l&&!r.paint&&!r.typical&&o('needs "paint", its colors')}if(r.typical!==void 0&&!i.byId.has(r.typical)&&o(`its typical bird "${r.typical}" isn't in the catalog`),r.share!==void 0&&!(r.share>0)&&o('"share" must be above 0'),r.way!==void 0&&!Object.hasOwn(Bs,r.way)&&o(`"way" must be one of ${Object.keys(Bs).join(", ")}`),r.shape!==void 0)if(!da(r.shape))o('"shape" must be a list of numbers by name');else for(const[c,f]of Object.entries(r.shape)){if(Object.hasOwn(vd,c)){typeof f!="boolean"&&o(`"${c}" in "shape" must be true or false`);continue}const g=Object.hasOwn(ho,c)&&ho[c];g?(typeof f!="number"||!(f>=g[0]&&f<=g[1]))&&o(`"${c}" in "shape" must be between ${g[0]} and ${g[1]}`):o(`"${c}" isn't a shape we use`)}if(r.paint!==void 0)if(!da(r.paint))o('"paint" must be a list of colors by name');else{for(const[c,f]of Object.entries(r.paint))Object.hasOwn(wd,c)||o(`"${c}" isn't a part we color`),/^#[0-9a-f]{6}$/.test(String(f))||o(`the color of "${c}" must look like #8a909a`);for(const c of["body","beak","legs"])Object.hasOwn(r.paint,c)||o(`"paint" needs "${c}"`)}if(r.size!==void 0)if(!da(r.size))o('"size" must be a list of measurements by name');else{for(const c of Object.keys(r.size))Object.hasOwn(fo,c)||o(`"${c}" isn't a measurement we use`);for(const c of Object.keys(fo))Number(r.size[c])>0&&Number(r.size[c])<1e5||o(`"size" needs "${c}", ${c==="weight"?"in grams":"in millimeters"}`);/^(AVONET$|estimated from .+|https:\/\/\S+$)/.test(r.sizeFrom??"")||o('"sizeFrom" must be AVONET, the address of the page with its measurements, or "estimated from" and a relative')}if(r.alsoCalled!==void 0&&(!Array.isArray(r.alsoCalled)||r.alsoCalled.some(c=>!Ar(c))))o('"alsoCalled" must be a list of names');else if(!r.formOf){for(const c of[r.scientific,...r.alsoCalled??[]])if(typeof c=="string"){const f=Zi(c),g=a.get(f);g&&g!==r.id?o(`"${c}" already belongs to ${g}`):a.set(f,r.id)}}}return e}const br=(n,e)=>Math.sin(n*.9+e*17)*.6+Math.sin(n*.37+e*41)*.4,hc=(n,e,t)=>{const i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function Dd(n,{close:e=15,shadows:t=!1,ground:i=0}={}){const a=new fa,s={uSun:{value:new Q(-.62,.6,.5).normalize()},uBeam:{value:new Q(1,.91,.76)},uShade:{value:new Q(1,1,1)},uStorm:{value:0},uHaze:{value:new Q(.81,.9,.93)},uFar:{value:1e5}},r=n.map(({bird:h,x:w=0,y:S=0,z:x=0,yaw:y=0,pitch:v=0,bank:m=0,pose:M="stand"})=>({bird:h,x:w,y:S,z:x,yaw:y,pitch:v,bank:m,pose:M})),o=new Map,l=[],c=[],f=new Map,g=r.map(h=>{let w=f.get(h.bird);return w||f.set(h.bird,w=JSON.stringify(Cd(h.bird))),w});for(const h of new Set(g)){const w=JSON.parse(h),S=g.flatMap((M,k)=>M===h?[k]:[]),x=Cs(w),y=Cs(w,!0),v=t0(w,x.measures,s);c.push(v);const m=M=>{const k=new Rl(M.setAttribute("aGo",new ba(new Float32Array(S.length*4),4)),v,S.length);return k.instanceColor=new ba(new Float32Array(S.length*3).fill(1),3),k.frustumCulled=!1,a.add(k),k};o.set(h,{look:w,measures:x.measures,at:S,near:m(x.geometry),far:m(y.geometry)})}r.forEach((h,w)=>{const S=Math.sin(w*127.1+3)*43758.5;l.push({fold:h.pose==="fly"||h.pose==="glide"?0:1,beat:w*1.7,down:0,seed:S-Math.floor(S),row:o.get(g[w])})});const d=t?new Rl(new Da(1,1).rotateX(-Math.PI/2),new yi({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,vertexShader:"attribute float aDark; varying vec2 vAt; varying float vDark; void main() { vAt = position.xz * 2.0; vDark = aDark; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vAt; varying float vDark; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, vDark * (1.0 - smoothstep(0.25, 1.0, length(vAt)))); }"}),r.length):null;d&&(d.geometry.setAttribute("aDark",new ba(new Float32Array(r.length),1)),d.frustumCulled=!1,a.add(d));const p=new fi,A=new fi,_=new Q;p.rotation.order="YXZ";let u=0;return{object:a,uniforms:s,birds:r,measuresOf:h=>l[h].row.measures,update(h,w){u+=h,a.worldToLocal(w.getWorldPosition(_));for(const{near:S,far:x}of o.values())S.count=x.count=0;r.forEach((S,x)=>{const y=l[x],{measures:v}=y.row,m=S.pose==="fly"||S.pose==="glide",M=m?0:S.pose==="rest"?2:1;y.fold+=Math.max(-h*4.5,Math.min(h*4.5,M-y.fold)),y.beat=S.pose==="glide"?-1:(Math.max(0,y.beat)+h*Math.PI*2*Bd(v))%(Math.PI*2e3);const k=u+y.seed*40,C=S.pose==="feed"?hc(-.35,.05,Math.sin(k*.8))*(.86+.14*Math.sin(k*9)):0;y.down+=(C-y.down)*Math.min(1,h*9),p.position.set(S.x,S.y-Math.max(0,y.fold-1)*v.belly*.85,S.z),p.rotation.set(S.pitch,S.yaw,S.bank),p.updateMatrix();const I=_.distanceTo(p.position)<e*(.7+v.tip)?y.row.near:y.row.far,G=I.count++,P=Math.floor(k*.7),N=m||S.pose==="rest"?0:(1-y.down)*.85*(br(P*2.1,y.seed)+(br((P+1)*2.1,y.seed)-br(P*2.1,y.seed))*hc(.8,1,k*.7%1));if(I.setMatrixAt(G,p.matrix),I.geometry.getAttribute("aGo").setXYZW(G,y.fold,y.beat,N,y.down),d){const H=Math.max(0,S.y-i),ee=m?v.tip*1.5:v.long*.8;A.position.set(S.x,i+.004,S.z),A.rotation.y=S.yaw,A.scale.set(ee*(m?1.2:.7)+H*.05,1,ee+H*.05),A.updateMatrix(),d.setMatrixAt(x,A.matrix),d.geometry.getAttribute("aDark").setX(x,.34/(1+H*.5))}});for(const{near:S,far:x}of o.values())for(const y of[S,x])y.visible=y.count>0,y.instanceMatrix.needsUpdate=!0,y.geometry.getAttribute("aGo").needsUpdate=!0;d&&(d.instanceMatrix.needsUpdate=!0,d.geometry.getAttribute("aDark").needsUpdate=!0)},dispose(){for(const{near:h,far:w}of o.values())for(const S of[h,w])S.geometry.dispose(),S.dispose();for(const h of c)h.dispose();d&&(d.geometry.dispose(),d.material.dispose(),d.dispose())}}}const fc={type:"change"},Qo={type:"start"},Rd={type:"end"},ls=new qc,uc=new ki,u0=Math.cos(70*jh.DEG2RAD),xt=new Q,Gt=2*Math.PI,je={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Er=1e-6;class p0 extends eu{constructor(e,t=null){super(e,t),this.state=je.NONE,this.target=new Q,this.cursor=new Q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zn.ROTATE,MIDDLE:zn.DOLLY,RIGHT:zn.PAN},this.touches={ONE:On.ROTATE,TWO:On.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new Q,this._lastQuaternion=new Oi,this._lastTargetPosition=new Q,this._quat=new Oi().setFromUnitVectors(e.up,new Q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ol,this._sphericalDelta=new Ol,this._scale=1,this._panOffset=new Q,this._rotateStart=new ke,this._rotateEnd=new ke,this._rotateDelta=new ke,this._panStart=new ke,this._panEnd=new ke,this._panDelta=new ke,this._dollyStart=new ke,this._dollyEnd=new ke,this._dollyDelta=new ke,this._dollyDirection=new Q,this._mouse=new ke,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=m0.bind(this),this._onPointerDown=g0.bind(this),this._onPointerUp=A0.bind(this),this._onContextMenu=x0.bind(this),this._onMouseWheel=_0.bind(this),this._onKeyDown=w0.bind(this),this._onTouchStart=v0.bind(this),this._onTouchMove=M0.bind(this),this._onMouseDown=b0.bind(this),this._onMouseMove=E0.bind(this),this._interceptControlDown=y0.bind(this),this._interceptControlUp=S0.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=je.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(fc),this.update(),this.state=je.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;xt.copy(t).sub(this.target),xt.applyQuaternion(this._quat),this._spherical.setFromVector3(xt),this.autoRotate&&this.state===je.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(i)&&isFinite(a)&&(i<-Math.PI?i+=Gt:i>Math.PI&&(i-=Gt),a<-Math.PI?a+=Gt:a>Math.PI&&(a-=Gt),i<=a?this._spherical.theta=Math.max(i,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+a)/2?Math.max(i,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(xt.setFromSpherical(this._spherical),xt.applyQuaternion(this._quatInverse),t.copy(this.target).add(xt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=xt.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new Q(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new Q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=xt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(ls.origin.copy(this.object.position),ls.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ls.direction))<u0?this.object.lookAt(this.target):(uc.setFromNormalAndCoplanarPoint(this.object.up,this.target),ls.intersectPlane(uc,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Er||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Er||this._lastTargetPosition.distanceToSquared(this.target)>Er?(this.dispatchEvent(fc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Gt/60*this.autoRotateSpeed*e:Gt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){xt.setFromMatrixColumn(t,0),xt.multiplyScalar(-e),this._panOffset.add(xt)}_panUp(e,t){this.screenSpacePanning===!0?xt.setFromMatrixColumn(t,1):(xt.setFromMatrixColumn(t,0),xt.crossVectors(this.object.up,xt)),xt.multiplyScalar(e),this._panOffset.add(xt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;xt.copy(a).sub(this.target);let s=xt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),a=e-i.left,s=t-i.top,r=i.width,o=i.height;this._mouse.x=a/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Gt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(i,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(i,a)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,a=e.pageY-t.y,s=Math.sqrt(i*i+a*a);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),a=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(a,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Gt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(i,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,a=e.pageY-t.y,s=Math.sqrt(i*i+a*a);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ke,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function g0(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function m0(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function A0(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Rd),this.state=je.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function b0(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case zn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=je.DOLLY;break;case zn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=je.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=je.ROTATE}break;case zn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=je.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=je.PAN}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(Qo)}function E0(n){switch(this.state){case je.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case je.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function _0(n){this.enabled===!1||this.enableZoom===!1||this.state!==je.NONE||(n.preventDefault(),this.dispatchEvent(Qo),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Rd))}function w0(n){this.enabled!==!1&&this._handleKeyDown(n)}function v0(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case On.ROTATE:if(this.enableRotate===!1){this.state=je.NONE;break}this._handleTouchStartRotate(n),this.state=je.TOUCH_ROTATE;break;case On.PAN:if(this.enablePan===!1){this.state=je.NONE;break}this._handleTouchStartPan(n),this.state=je.TOUCH_PAN;break;default:this.state=je.NONE}break;case 2:switch(this.touches.TWO){case On.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=je.TOUCH_DOLLY_PAN;break;case On.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=je.TOUCH_DOLLY_ROTATE;break;default:this.state=je.NONE}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(Qo)}function M0(n){switch(this._trackPointer(n),this.state){case je.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case je.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case je.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case je.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=je.NONE}}function x0(n){this.enabled!==!1&&n.preventDefault()}function y0(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function S0(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const pc="#cfe6ee",T0=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<700,_r=matchMedia("(prefers-reduced-motion: reduce)"),gc=Math.PI*2,Ds=n=>n==="fly"||n==="glide";function zo(n){const{geometry:e,measures:t}=Cs(n,!0);return e.dispose(),{tall:t.tall,long:t.long,span:t.tip*2}}function C0(n,e,t,i){const a=e.reduce((f,g)=>f+g),{long:s,span:r,tall:o}=zo(n[0]),l=Math.max(s*1.15,.16),c=[];for(let f=0;c.length<48;f++){const g=Math.sin(f*127.1+1)*43758.5,d=g-Math.floor(g),p=d*57%1,A=d*311%1;let _=f*.618%1*a,u=0;for(;(_-=e[u])>=0&&u<e.length-1;)u++;if(Ds(t)||i||f%3===0){const w=r*(2.6+3.2*d);c.push({bird:n[u],pose:t==="glide"?"glide":"fly",ring:{r:w,at:p*gc,y:o*2+r*(.9+1.5*A),turn:(.75+.2*d)/Math.sqrt(r*5)}})}else{const w=f*2.39996,S=l*Math.sqrt(f+.6);c.push({bird:n[u],pose:t==="stand"&&f%4===1?"feed":t,x:Math.cos(w)*S+(p-.5)*l*.5,z:Math.sin(w)*S+(A-.5)*l*.5,yaw:d*gc})}}return c}function B0(n){const e=new Ed({canvas:n,antialias:!0});e.setPixelRatio(Math.min(devicePixelRatio,2));const t=new Xc,i=new Zt(30,1,.01,3e3),a=new p0(i,n);Object.assign(a,{enableDamping:!0,enablePan:!1,maxPolarAngle:1.555,minPolarAngle:.3}),a.enableZoom=T0,n.style.touchAction="pan-y";const s=new ti(new Fo(2e3,32,24),new yi({side:zt,depthWrite:!1,depthTest:!1,uniforms:{low:{value:new We(pc)},high:{value:new We("#6fb0df")}},vertexShader:"varying vec3 vWay; void main() { vWay = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 low, high; varying vec3 vWay; void main() { gl_FragColor = vec4(mix(low, high, pow(clamp(normalize(vWay).y * 2.6, 0.0, 1.0), 0.75)), 1.0);
#include <colorspace_fragment>
}`}));s.renderOrder=-1,s.frustumCulled=!1,t.fog=new Do(pc,4,40);const r=new ti(new ko(1500,64).rotateX(-Math.PI/2),new Zc({color:"#b9b7a6"}));t.add(s,r);let o,l=[],c=0,f=0,g=!0,d=!0,p;function A(){const{clientWidth:w,clientHeight:S}=n;e.setSize(w,S,!1),i.aspect=w/S,i.updateProjectionMatrix()}new ResizeObserver(()=>{A(),p&&_(p)}).observe(n),new IntersectionObserver(([w])=>{g=w.isIntersecting}).observe(n);function _({high:w,wide:S,middle:x}){p={high:w,wide:S,middle:x};const y=Math.tan(i.fov*Math.PI/360),v=Math.max(w*.86/y,S*.6/y/i.aspect)+S*.35,m=i.position.clone().sub(a.target);(m.lengthSq()<1e-6||!o.framed)&&m.set(-.95,.13,-.62),a.target.set(0,x,0),i.position.copy(m.normalize().multiplyScalar(v)).add(a.target),i.near=v/100,i.far=5e3,i.updateProjectionMatrix(),a.minDistance=v*.3,a.maxDistance=v*4,t.fog.near=v*2.5,t.fog.far=v*40,o.framed=!0,a.update(),d=!0}function u(w){requestAnimationFrame(u);const S=Math.min(.1,(w-f)/1e3);f=w,!(!g||document.hidden||!o)&&(a.update()&&(d=!0),!(_r.matches&&!d)&&(d=!1,h(_r.matches?0:S),s.position.copy(i.position),e.render(t,i)))}function h(w){c+=w,l.forEach((S,x)=>{if(!S)return;const y=o.birds[x],v=S.at+c*S.turn;y.x=Math.cos(v)*S.r,y.z=Math.sin(v)*S.r,y.y=S.y+Math.sin(v*2+x)*S.r*.05,y.yaw=-v-Math.PI,y.bank=-.28}),o.update(w,i)}return A(),requestAnimationFrame(u),{renderer:e,camera:i,side:()=>i.position.clone().sub(a.target).toArray(),show({looks:w,share:S=w.map(()=>1),pose:x,many:y,sky:v},m){const{tall:M,long:k,span:C}=zo(w[0]),I=Ds(x),G=y?C0(w,S,x,v):[{bird:w[0],pose:x,y:I?C*.45:0,yaw:0}],P=Dd(G,{shadows:!0,close:y?C*9:1e3});if(P.framed=o?.framed&&m!=="fresh",o&&(t.remove(o.object),o.dispose()),o=P,l=G.map(N=>N.ring),t.add(o.object),h(0),I||x==="rest"||x==="feed"&&_r.matches)for(let N=0;N<20;N++)o.update(.1,i);m&&_(y?{high:C*4.2+M*2,wide:C*8,middle:C*1.25}:I?{high:Math.max(C*.5,M),wide:C,middle:C*.45}:{high:M,wide:k,middle:M*.44}),d=!0}}}function D0(){const n=new Ed({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});return n.setClearColor(0,0),function(t,i,a,s=[-.95,.24,-.62]){const r=Dd([{bird:t,pose:i}],{close:1e6}),o=new Xc().add(r.object),l=new Zt(12,1,.1,9e3),c=r.measuresOf(0),f=Math.max(c.tall,c.long,Ds(i)?c.tip*2:0),g=new Q(...s).normalize(),d=new Q(0,Ds(i)?0:c.tall/2,0);for(let C=0;C<12;C++)r.update(i==="feed"?.02:.1,l);l.position.copy(g).multiplyScalar(f*.62/Math.tan(6*Math.PI/180)).add(d),l.lookAt(d),l.near=f,l.far=f*30,l.updateProjectionMatrix(),l.updateMatrixWorld(),r.uniforms.uSun.value.set(-.6,.65,-.35).normalize(),n.setSize(a*2,a*2,!1),n.render(o,l),r.dispose();const p=document.createElement("canvas"),A=p.getContext("2d",{willReadFrequently:!0}),_=a*2;p.width=p.height=_,A.drawImage(n.domElement,0,0);const{data:u}=A.getImageData(0,0,_,_);let h=_,w=0,S=_,x=0;for(let C=0;C<_;C++)for(let I=0;I<_;I++)u[(C*_+I)*4+3]>8&&(I<h&&(h=I),I>w&&(w=I),C<S&&(S=C),C>x&&(x=C));const y=document.createElement("canvas"),v=y.getContext("2d"),m=w-h+1,M=x-S+1,k=a*.96/Math.max(m,M);return y.width=y.height=a,v.imageSmoothingQuality="high",v.drawImage(p,h,S,m,M,(a-m*k)/2,(a-M*k)/2,m*k,M*k),y}}const mc="https://github.com/andyszy/birdmaker",Ee=n=>document.getElementById(n),go=document.querySelector("[role=alert]"),At=(n,e={},...t)=>{const i=Object.assign(document.createElement(n),e);return i.append(...t),i},Rs=(n,e)=>n.name.localeCompare(e.name,"en"),kd=yt.list.filter(n=>n.typical&&!n.size).sort(Rs),ji=n=>JSON.parse(JSON.stringify(n));let hi,He,ka=!1,ei=!1,Ma="stand",mo=!1,ks,xa=0,Ho;const Fd=()=>ka||ei?Oo([...yt.list.filter(n=>n.id!==He.id),He]):yt,nn=()=>Fd().birdBy(He.id).look,ya=n=>n.formOf?yt.byId.get(n.formOf):n;function an(n){if(!ks)return;const e=Fd(),t=e.birdBy(He.id),i=mo?e.formsOf(ya(He).id??He.id):[He],a=[He,...i.filter(s=>s.id!==He.id)];ks.show({looks:a.map(s=>e.birdBy(s.id).look),share:a.map(s=>s.share??1),pose:Ma,many:mo,sky:!!Bs[t.look.way].sky},n),Ee("png").disabled=Ee("glb").disabled=!1}const Ac=n=>n<1?`${Math.round(n*100)} cm`:`${n.toFixed(1)} m`;function $n(){const n=nn(),{long:e,span:t}=zo(n),i=ya(He),[a,s]=ei?[yt.byId.get(He.parent)].flatMap(r=>r?[r,yt.byId.get(r.parent)]:[]):yt.groupsOf(hi.id);Ee("name").textContent=He.name||"Your bird",Ee("about").replaceChildren(At("i",{textContent:i.scientific??""}),` · ${a?.name}${s&&s.name!==a?.name?`, ${s.name.toLowerCase()}`:""} · ${Ac(e)} long, ${Ac(t)} wingspan`,At("br"),`${Bs[n.way].about}.`)}const R0=n=>Array.isArray(n)?`[${n.map(e=>JSON.stringify(e)).join(", ")}]`:typeof n=="object"?`{ ${Object.entries(n).map(([e,t])=>`${JSON.stringify(e)}: ${JSON.stringify(t)}`).join(", ")} }`:JSON.stringify(n),Fs=n=>`{
${Object.entries(n).filter(([,e])=>e!==void 0&&!(typeof e=="object"&&!Object.keys(e).length)).map(([e,t])=>`  ${JSON.stringify(e)}: ${R0(t)}`).join(`,
`)}
}
`;function Os(){const n=yt.list.filter(t=>ei||t.id!==He.id).map(t=>({file:`${t.id}.json`,bird:t})),e=f0([...n,{file:`${He.id}.json`,bird:JSON.parse(Fs(He))}]).map(t=>t.replace(/^birds\/[^:]*: /,""));ei&&yt.byId.has(He.id)&&e.unshift("We already have a bird with this name"),ei&&!Ee("newName").value.trim()&&e.splice(0,9,"Give your bird a name, a scientific name and a family"),Ee("problems").replaceChildren(...[...new Set(e)].map(t=>At("li",{textContent:t}))),Ee("file").textContent=Fs(He),Ee("send").disabled=e.length>0||!(ka||ei),Ee("sent").textContent=""}function Qn(){ka=!0,$n(),an(!1),Os()}const Ao=n=>He[n]??=ji(yt.birdBy(hi.id).look[n]??{});function bc(){if(He.shape)return He.shape;const{way:n,paint:e,size:t,...i}=nn();return He.shape=ji(i)}const Ec=["lean","head","neck","long","bill","thick","hook","tail","fork","crest","ears","grain","spots"];function bo(){const n=nn();Ee("paint").replaceChildren(...Object.entries(wd).filter(([i])=>(i!=="face"||n.owl)&&(i!=="crest"||n.crest)).map(([i,a])=>{const s=n.paint[i],r=At("input",{type:"color",value:s??Id(i,n.paint)}),o=At("div",{className:s?"":"takes"},At("label",{},r,a));r.dataset.part=i,r.oninput=()=>{Ao("paint")[i]=r.value,o.className&&(o.className="",o.append(l())),Qn()};const l=()=>At("button",{type:"button",textContent:"×",title:"Take the color beside it",ariaLabel:`No color of its own: ${a}`,onclick:()=>{delete Ao("paint")[i],Qn(),bo()}});return s&&!["body","beak","legs"].includes(i)&&o.append(l()),o}));const e=([i,[a,s,r,o]])=>{const l=At("output",{textContent:n[i]??r}),c=At("input",{type:"range",min:a,max:s,step:i==="lean"?1:.01,value:n[i]??r});return c.dataset.shape=i,c.oninput=()=>{l.textContent=c.value;const f=bc();+c.value===r?delete f[i]:f[i]=+c.value,Qn()},At("label",{},o,l,c)},t=Object.entries(ho).filter(([i])=>i!=="scale"&&(i!=="ears"||n.owl));Ee("shape").replaceChildren(...t.filter(([i])=>Ec.includes(i)).map(e),...Object.entries(vd).map(([i,a])=>{const s=At("input",{type:"checkbox",checked:!!n[i]});return s.onchange=()=>{const r=bc();s.checked?r[i]=!0:delete r[i],Qn(),bo()},At("label",{className:"check"},s,a)})),Ee("moreShape").replaceChildren(...t.filter(([i])=>!Ec.includes(i)).map(e)),Pd()}function Pd(){const{size:n}=nn(),e=!!He.formOf;Ee("measures").hidden=Ee("whole").parentElement.hidden=e,Ee("size").replaceChildren(...Object.entries(fo).map(([t,i])=>{const a=At("input",{type:"number",min:.1,step:"any",value:n[t]});return a.onchange=()=>{+a.value>0&&(Ao("size")[t]=+a.value,Ho=ji(He.size),xa=0,Ee("whole").value=0,Go(),Qn())},At("label",{},i,a)})),Ee("sizeFrom").value=He.sizeFrom??""}const k0={head:"body",crown:"head",nape:"head",throat:"head",cheek:"head",brow:"crown",mask:"head",collar:"breast",face:"throat",crest:"crown",bill:"beak",iris:"beak",ring:"head",breast:"body",belly:"breast",flank:"belly",vent:"belly",back:"wing",rump:"back",wing:"body",coverts:"wing",flight:"wing",patch:"wing",bar:"wing",tips:"wing",tipSpot:"tips",tail:"wing",tailTip:"tail",tailEdge:"tail"},Id=(n,e)=>e[n]??(n==="iris"?"#0b0a0a":Id(k0[n],e)),Go=()=>{Ee("whole").previousElementSibling.textContent=`${Math.round(2**xa*100)}%`};Ee("whole").oninput=()=>{xa=+Ee("whole").value,He.size=Object.fromEntries(Object.entries(Ho).map(([n,e])=>[n,+(e*2**(xa*(n==="weight"?3:1))).toPrecision(4)])),He.sizeFrom=`estimated from ${hi.id}`,Go(),Pd(),Qn()};Ee("sizeFrom").oninput=()=>{He.sizeFrom=Ee("sizeFrom").value.trim(),ka=!0,Os()};function Vo(n){hi=n,ei=ka=!1,He=ji(hi),xa=0,Ee("whole").value=0,Go(),Ho=ji(nn().size),Ld()}function Ld(){for(const n of Ee("mode").children)n.setAttribute("aria-pressed",n.value==="new"===ei);Ee("who").hidden=!ei,bo(),Os()}function Wo(n=""){const{way:e,paint:t,size:i,...a}=nn(),s=ya(hi),r=Ee("newName").value;ei=!0,Ee("newName").value=n||r,Ee("newFamily").value=s.parent,He={id:"new-bird",name:"",scientific:"",parent:s.parent,way:e,shape:ji(a),paint:ji(t),size:ji(i),sizeFrom:`estimated from ${s.id}`},Nd(),Ld(),$n()}function Nd(){He.name=Ee("newName").value.trim(),He.scientific=Ee("newScientific").value.trim(),He.parent=Ee("newFamily").value,He.id=Zi(He.name).replaceAll(" ","-")||"new-bird"}for(const n of["newName","newScientific","newFamily"])Ee(n).oninput=()=>{Nd(),$n(),an(!1),Os()};Ee("newFamily").append(...kd.map(n=>new Option(`${n.name} (${n.scientific})`,n.id)));for(const n of Ee("mode").children)n.onclick=()=>{n.value==="new"!==ei&&(n.value==="new"?Wo():(Vo(hi),$n(),an(!1)))};Ee("reset").onclick=()=>{Vo(hi),$n(),an(!1)};Ee("draw").addEventListener("toggle",()=>document.body.classList.toggle("drawing",Ee("draw").open));const Ud=()=>{Ee("draw").open=!0,Ee("draw").scrollIntoView({behavior:"smooth"})};Ee("add").onclick=n=>{n.preventDefault(),Wo(),Ud(),Ee("newName").focus({preventScroll:!0})};Ee("missing").onclick=n=>{n.preventDefault(),Wo(Ee("search").value.trim()),Ud()};const _c=n=>At("a",{href:n,target:"_blank",rel:"noopener"}).click();async function Od(){try{return await navigator.clipboard.writeText(Fs(He)),!0}catch{return!1}}Ee("copy").onclick=async()=>{Ee("sent").textContent=await Od()?"Copied.":"Your browser didn’t let us copy it. Select the file above instead."};Ee("send").onclick=async()=>{if(ei)_c(`${mc}/new/main/birds?${new URLSearchParams({filename:`${He.id}.json`,value:Fs(He)})}`),Ee("sent").textContent="GitHub opened with your file. Press “Commit changes” there to send it.";else{const n=await Od();_c(`${mc}/edit/main/birds/${He.id}.json`),Ee("sent").textContent=`GitHub opened this bird’s file. ${n?"Yours is copied, so":"Copy yours from above, then"} paste it over everything there and press “Commit changes”.`}};function Qs(n,e="fresh"){const t=yt.byId.get(n),i=yt.formsOf(n)[0]??t;Ee("newName").value=Ee("newScientific").value="",Vo(t.paint?t:i);const a=yt.formsOf(ya(hi).id);Ee("kinds").hidden=a.length<2,Ee("form").replaceChildren(...a.map(r=>new Option(r.name,r.id))),Ee("form").value=hi.id;const s=document.querySelector(`#birds input[value="${ya(hi).id}"]`);s&&(s.checked=!0),history.replaceState(null,"",`#${n}`),$n(),an(e)}Ee("form").onchange=()=>Qs(Ee("form").value,!1);function Qd(){const n=decodeURIComponent(location.hash.slice(1)),e=yt.byId.get(n);return e?.typical&&!e.size?e.typical:e&&(e.size||e.formOf)?n:"mallard"}addEventListener("hashchange",()=>{Qs(Qd()),scrollTo({top:0,behavior:"smooth"})});const zd=(n,e)=>{for(const t of Ee(n).children)t.setAttribute("aria-pressed",t.value===e)};for(const n of Ee("pose").children)n.onclick=()=>{Ma=n.value,zd("pose",Ma),an(!0)};for(const n of Ee("amount").children)n.onclick=()=>{mo=n.value==="flock",zd("amount",n.value),an(!0)};const Sa=[];let Ps;const Hd=new IntersectionObserver(n=>{for(const{target:e,isIntersecting:t}of n)t&&(Hd.unobserve(e),Gd.push(e));Vd()},{rootMargin:"300px"}),Gd=[];let wr=!1;async function Vd(){if(!(wr||!Ps)){wr=!0;for(let n;n=Gd.shift();)n.querySelector("canvas").replaceWith(Ps(yt.birdBy(n.dataset.id).look,"stand",150)),await new Promise(e=>setTimeout(e,0));wr=!1,document.body.dataset.ready="yes"}}for(const n of[...kd].sort((e,t)=>e.parent.localeCompare(t.parent)||Rs(e,t))){const e=xd.filter(i=>i.parent===n.id).sort(Rs);if(!e.length)continue;const t=e.map(i=>{const a=At("input",{type:"radio",name:"bird",value:i.id}),s=At("label",{},a,At("span",{},At("canvas",{width:1,height:1}),At("b",{textContent:i.name}),At("small",{textContent:n.name})));return s.dataset.id=i.id,a.onchange=()=>Qs(i.id),Ee("birds").append(s),Hd.observe(s),{b:i,label:s,words:[i,...yt.formsOf(i.id)].flatMap(r=>[r.name,r.scientific??"",...r.alsoCalled??[]]).concat(n.name,n.scientific,yt.byId.get(n.parent).name).map(r=>` ${Zi(r)}`).join("")}});Sa.push({f:n,inside:t})}Ee("group").append(...Sa.map(({f:n})=>n).sort(Rs).map(n=>new Option(n.name,n.id)));Ee("count").textContent=`${xd.length} species, ${Sa.length} families`;function F0(){const n=Zi(Ee("search").value),e=Ee("group").value;let t=0;const i=Sa.map(({inside:s})=>s.map(({words:r})=>!n||n.split(" ").every(o=>r.includes(` ${o}`)))),a=n&&!i.flat().some(Boolean)?Md(Ee("search").value)?.like:void 0;Sa.forEach(({f:s,inside:r},o)=>{r.forEach(({b:l,label:c},f)=>{const g=(!e||s.id===e)&&(i[o][f]||l.id===a);c.hidden=!g,g&&t++})}),Ee("empty").hidden=t>0&&!a,Ee("empty").firstChild.textContent=a&&t?"We don’t have that bird yet, but here is a relative. ":"We don’t have that bird yet. "}Ee("search").oninput=Ee("group").oninput=F0;function Wd(n,e){const t=At("a",{href:URL.createObjectURL(n),download:`${He.id}.${e}`});t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),9e3)}async function Yd(n,e){n.disabled=!0,go.textContent="";try{await e()}catch(t){console.error(t),go.textContent="Could not save this bird. Try again."}n.disabled=!1}Ee("png").onclick=()=>Yd(Ee("png"),async()=>Wd(await new Promise(n=>Ps(nn(),Ma,1600,ks.side()).toBlob(n,"image/png")),"png"));Ee("glb").onclick=()=>Yd(Ee("glb"),async()=>{const{GLTFExporter:n}=await Zd(async()=>{const{GLTFExporter:i}=await import("./GLTFExporter-D_22pXz5.js");return{GLTFExporter:i}},[],import.meta.url),e=d0(nn(),{pose:Ma});e.name=He.name;const t=await new n().parseAsync(e,{binary:!0,animations:e.animations});e.dispose(),Wd(new Blob([t],{type:"model/gltf-binary"}),"glb")});Qs(Qd());try{ks=B0(Ee("view")),Ps=window.photo=D0(),window.lookOf=n=>yt.birdBy(n).look,an("fresh"),Vd()}catch(n){console.error(n),go.textContent="This page needs WebGL 2, and your browser could not start it."}export{di as B,We as C,li as D,ef as I,Vt as L,ut as M,Ji as N,it as P,Oi as Q,Eo as R,Xc as S,Bo as T,Q as V,P0 as a,jh as b,wi as c,_s as d,Xt as e,bt as f,Hs as g,nl as h,wh as i,Wn as j,Pi as k,Br as l,Dr as m,oo as n};
