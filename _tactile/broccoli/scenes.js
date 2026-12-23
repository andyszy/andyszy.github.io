// Four tissue scales, each normalised to a few units across, sharing one set of "cooked" uniforms.
import * as THREE from 'three';
import { MolView, MOLS } from './mol.js';
import { grain } from './sim.js';
const V = THREE.Vector3, TAU = Math.PI * 2, GA = Math.PI * (3 - Math.sqrt(5));
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, rr = (a, b) => a + (b - a) * rnd();
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };

export const U = { uTime: 0, uBright: 0, uOlive: 0, uBrown: 0, uChar: 0, uDry: 0, uWet: 0, uFrost: 0, uEmber: 0, uCaus: 0, uSag: 0, uWax: 1, uFlat: 0, uSwell: 0, uClump: 0, uCrack: 0, uDrop: 0, uPale: 0 };
for (const k in U) U[k] = { value: U[k] };
U.uMed = { value: new THREE.Color() }; U.uBg = { value: new THREE.Color() }; U.uGlow = { value: new THREE.Color() }; U.uPx = { value: 800 }; U.uRes = { value: new THREE.Vector2(1, 1) }; U.uCtr = { value: new THREE.Vector2(.5, .5) };

export const NOISE = `
float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+1.),f.x),f.y),f.z);}
float fbm(vec3 p){return .5*vn(p)+.27*vn(p*2.1+3.)+.14*vn(p*4.3+7.)+.09*vn(p*8.7+1.);}`;
const VH = `attribute float aE;varying vec3 vWP;varying float vE;uniform float uSag,uDry,uTime,uFlat,uSwell,uClump,uDrop;${NOISE}
mat3 rot(vec3 a,float t){float c=cos(t),s=sin(t),k=1.-c;return mat3(c+a.x*a.x*k,a.x*a.y*k+a.z*s,a.x*a.z*k-a.y*s,a.x*a.y*k-a.z*s,c+a.y*a.y*k,a.y*a.z*k+a.x*s,a.x*a.z*k+a.y*s,a.y*a.z*k-a.x*s,c+a.z*a.z*k);}
// dropping a frozen floret: up, down, then every clump flies as its own solid piece. c = middle of the piece, w = its radius (below 0 for the stalk)
vec3 shat(vec3 p,vec4 c,out mat3 R){R=mat3(1.);if(uDrop<=0.)return p;float g=11.,t=uDrop,tf=.405;
if(t<.35){p.y+=.9*smoothstep(0.,.35,t);return p;}t-=.35;if(t<tf){p.y+=.9-.5*g*t*t;return p;}t-=tf;
if(c.w<0.){float a=min(t*t*4.,1.52);R=rot(vec3(0.,0.,1.),a);vec3 b=vec3(0.,-1.95,0.);return R*(p-b)+b+vec3(a*.55,.4*sin(a),0.);}
vec3 h=vec3(h31(c.xyz*7.1),h31(c.xyz*9.3+4.),h31(c.xyz*5.7+8.));vec2 v=normalize(c.xz+(h.xz-.5)*.6+1e-3)*(.3+2.6*h.y);float vy=.3+2.6*h.z;
float fl=-1.95+c.w+h.x*h.x*.22,tl=(vy+sqrt(max(0.,vy*vy+2.*g*(c.y-fl))))/g;vec2 e=c.xz+v*tl;float ta=length(e)>2.1?t:min(t,tl);
R=rot(normalize(h-.5+1e-3),(2.+7.*h.x)*ta);return R*(p-c.xyz)+vec3(c.x+v.x*ta,c.y+vy*ta-.5*g*ta*ta,c.z+v.y*ta);}
vec3 warp(vec3 p){float r=dot(p.xz,p.xz);float up=smoothstep(-1.6,1.,p.y);p.y-=uSag*r*.17*up;p.xz*=1.+uSag*.05*up-uDry*.13*up;p.y-=uDry*.12*up*p.y;return p;}`;
const FH = `varying vec3 vWP;varying float vE;uniform float uTime,uBright,uOlive,uBrown,uChar,uDry,uWet,uFrost,uEmber,uCaus,uWax,uNS,uCrack,uPale;uniform vec3 uGlow;float gChar,gN;${NOISE}
vec3 cook(vec3 c,float e,float n){
 float l=dot(c,vec3(.3,.6,.1));
 c=mix(c,vec3(.42,.52,.47)*(l*1.6+.05),uWax*.42);
 c*=mix(vec3(1.),vec3(.6,1.04,.4),uBright);l=dot(c,vec3(.3,.6,.1));
 c=mix(c,l*vec3(1.08,.95,.36),clamp(uOlive*(.8+.4*n),0.,1.)*.9);
 c=mix(c,mix(c,vec3(l),.25)*1.7+vec3(.018,.022,.012),uPale);
 float b=smoothstep(0.,.6,pow(uBrown,.62)*2.25-(1.-e)*.9-n*.8);
 c=mix(c,mix(vec3(.42,.19,.045),vec3(.16,.06,.016),smoothstep(.3,1.,b))*(.55+.9*n),b*.94);
 gChar=smoothstep(0.,.4,uChar*2.3-(1.-e)*.95-n*.85);
 c=mix(c,vec3(.012,.011,.01)*(.5+1.6*n),gChar);
 float fr=uFrost*smoothstep(.36,.74,n*.8+e*.3+(vn(vWP*uNS*7.)-.5)*.3);return mix(mix(c,vec3(l)*vec3(.95,1.1,1.05),uFrost*.3),vec3(.6,.71,.78),fr*FROST);}`;

export function cooked(m, o = {}) {
  const ns = { value: o.noise || 3 };
  m.onBeforeCompile = s => {
    for (const k in U) s.uniforms[k] = U[k]; s.uniforms.uNS = ns;
    s.vertexShader = (o.clump ? 'attribute vec3 aOff;' : '') + (o.pc ? 'attribute vec4 aPc;' : '') + VH + '\n' + s.vertexShader
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        ${o.bud ? 'float tip=smoothstep(-.4,.95,position.y);vE=clamp(.7*aE+.34*tip,0.,1.);transformed*=1.-uDry*(.1+.24*aE)+uSwell*.05;' : 'vE=aE;'}${o.clump === 2 ? 'transformed*=1.-uDry*tip*.5*(vn(position*vec3(5.,2.2,5.)+aE*13.)-.25);' : ''}${o.skin ? 'transformed.y*=1.-.72*uFlat;transformed.y+=uDry*.16*(vn(position*2.6)-.5)+uSwell*.03;' : ''}${o.vert || ''}`)
      .replace('#include <project_vertex>', `vec4 mvPosition=vec4(transformed,1.);
        #ifdef USE_INSTANCING
        mvPosition=instanceMatrix*mvPosition;
        #endif
        ${o.clump ? `mvPosition.xyz+=aOff*uClump*${o.clump === 2 ? '(1.+.3*position.y)' : '1.'};` : ''}
        ${o.sag ? 'mvPosition.xyz=warp(mvPosition.xyz);' : ''}
        ${o.pc ? `mat3 pR;vec3 pW=mvPosition.xyz;mvPosition.xyz=shat(pW,aPc,pR);${o.d ? '' : 'vNormal=normalize((viewMatrix*vec4(pR*(vNormal*mat3(viewMatrix)),0.)).xyz);'}` : ''}
        vWP=(modelMatrix*mvPosition).xyz;mvPosition=modelViewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;`)
      .replace('#include <worldpos_vertex>', 'vec4 worldPosition=vec4(vWP,1.);');
    if (m.isMeshDepthMaterial) return;
    s.fragmentShader = `#define FROST ${(o.frost ?? .6).toFixed(2)}\n` + FH + '\n' + s.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        gN=fbm(vWP*uNS);diffuseColor.rgb=cook(diffuseColor.rgb*(.72+.56*gN),vE,gN);{float ck=abs(vn(vWP*2.1+fbm(vWP*5.)*.7)-.5);diffuseColor.rgb*=1.-.8*uCrack*smoothstep(.022,.004,ck)*(1.-smoothstep(.22,.4,vE));}`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor=mix(mix(roughness,.16+.2*gN,uWet*(1.-uWax*.6)),.93,max(gChar,uFrost*.6));`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        {vec3 q=vWP*uNS*${o.bumpF || '5.'};float e=.12;float a=vn(q);vec3 g=vec3(vn(q+vec3(e,0,0))-a,vn(q+vec3(0,e,0))-a,vn(q+vec3(0,0,e))-a)/e;
        normal=normalize(normal-(viewMatrix*vec4(g,0.)).xyz*(${o.bump || '.18'}+uDry*.16+gChar*.3));}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        {float f=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.6);
        totalEmissiveRadiance+=diffuseColor.rgb*(f*(.34+uBright*.08)+.045)*(1.-gChar)+uGlow*f*.05;
        float em=smoothstep(.48,.7,vn(vWP*uNS*2.3+vec3(0,-uTime*.25,uTime*.12)));
        totalEmissiveRadiance+=vec3(3.2,.62,.07)*em*gChar*uEmber*(.6+.4*sin(uTime*5.+gN*30.));
        vec2 c=vWP.xz*2.2+vec2(vWP.y);float ca=abs(sin(c.x*2.+sin(c.y*2.3+uTime*1.3)*1.4)+sin(c.y*2.6-uTime+sin(c.x*1.7)*1.6));
        totalEmissiveRadiance+=diffuseColor.rgb*pow(1.-min(ca*.7,1.),3.)*uCaus*1.5*max(0.,normal.y+.4);}`);
  };
  m.customProgramCacheKey = () => 'ck' + JSON.stringify(o); return m;
}
const mat = (c, r, o) => cooked(new THREE.MeshPhysicalMaterial({ color: c, roughness: r, vertexColors: !!o.vc, sheen: .12, sheenRoughness: .6, sheenColor: new THREE.Color('#a9c9a0'), side: o.side || THREE.FrontSide }), o);

/* ---------- geometry ---------- */
function loft(pts, rad, seg = 12, bump = 0, close = true) {
  const pos = [], id = [], n = pts.length, T = new V(), N = new V(1, 0, .01), B = new V(), p = new V();
  for (let i = 0; i < n; i++) { T.subVectors(pts[Math.min(n - 1, i + 1)], pts[Math.max(0, i - 1)]).normalize(); N.addScaledVector(T, -N.dot(T)).normalize(); B.crossVectors(T, N);
    for (let j = 0; j < seg; j++) { const a = j / seg * TAU, r = rad[i] * (1 + bump * (Math.sin(a * 5 + i * .1) * .5 + Math.sin(a * 3 + i * .3))); p.copy(pts[i]).addScaledVector(N, Math.cos(a) * r).addScaledVector(B, Math.sin(a) * r); pos.push(p.x, p.y, p.z);
      if (i < n - 1) { const q = i * seg + j, w = i * seg + (j + 1) % seg; id.push(q, w, q + seg, w, w + seg, q + seg); } } }
  if (close) for (const [i, f] of [[0, 1], [n - 1, 0]]) { const c = pos.length / 3; pos.push(pts[i].x, pts[i].y, pts[i].z); for (let j = 0; j < seg; j++) { const a = i * seg + j, b = i * seg + (j + 1) % seg; f ? id.push(c, b, a) : id.push(c, a, b); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(id); g.computeVertexNormals(); return g;
}
function merge(gs) { let nv = 0, ni = 0; gs.forEach(g => { nv += g.attributes.position.count; ni += g.index.count; }); const keys = Object.keys(gs[0].attributes), out = new THREE.BufferGeometry(), idx = new Uint32Array(ni);
  for (const k of keys) { const s = gs[0].attributes[k].itemSize, a = new Float32Array(nv * s); let o = 0; gs.forEach(g => { a.set(g.attributes[k].array, o); o += g.attributes[k].array.length; }); out.setAttribute(k, new THREE.BufferAttribute(a, s)); }
  let v = 0, q = 0; gs.forEach(g => { const x = g.index.array; for (let i = 0; i < x.length; i++) idx[q++] = x[i] + v; v += g.attributes.position.count; }); out.setIndex(new THREE.BufferAttribute(idx, 1)); return out; }
function paint(g, f) { const p = g.attributes.position, c = new Float32Array(p.count * 3), e = new Float32Array(p.count), v = new V(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const [col, ex] = f(v, i); c.set([col.r, col.g, col.b], i * 3); e[i] = ex; } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setAttribute('aE', new THREE.BufferAttribute(e, 1)); return g; }
// a closed flower bud: four sepals wrapped round a point
function budGeo(w, h) { const g = new THREE.SphereGeometry(1, w, h), p = g.attributes.position, v = new V();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const a = Math.atan2(v.z, v.x), t = Math.acos(cl(v.y, -1, 1)) / Math.PI, s = Math.abs(Math.sin(a * 2 + t * .9)); const groove = Math.exp(-s * s * 26) * sm(.72, .25, t) * .13, tip = Math.exp(-((t / .13) ** 2)) * .07, r = 1 - groove - tip + .03 * Math.cos(a * 4) * sm(0, .4, t); v.multiplyScalar(r); v.y *= 1.12; p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals(); return g; }
const O = new THREE.Object3D(), UP = new V(0, 1, 0);
function inst(geo, m, list, shadow = true) { const x = new THREE.InstancedMesh(geo, m, list.length), e = new Float32Array(list.length); list.forEach((l, i) => { O.position.copy(l.p); O.quaternion.copy(l.q || new THREE.Quaternion()); O.scale.copy(l.s); O.updateMatrix(); x.setMatrixAt(i, O.matrix); if (l.c) x.setColorAt(i, l.c); e[i] = l.e || 0; }); geo.setAttribute('aE', new THREE.InstancedBufferAttribute(e, 1)); x.castShadow = x.receiveShadow = shadow; x.frustumCulled = false; return x; }
const up = (n, spin = 0) => new THREE.Quaternion().setFromUnitVectors(UP, n).multiply(new THREE.Quaternion().setFromAxisAngle(UP, spin));

// Bunching. Soft stalks let the film of water between buds pull neighbours together (as in wet hair).
// Groups neighbours, draws each group in until it touches, and keeps every bud at its own distance from the middle, so the crown keeps its size.
function tufts(pts, rad, ctr, reach, pick, touch, same = () => true) {
  const n = pts.length, g = new Array(n).fill(-1), q = pts.map(p => p.clone()), R = pts.map(p => p.distanceTo(ctr)), G = [];
  for (let i = 0; i < n; i++) { if (g[i] >= 0) continue; const near = pts.map((p, j) => [p.distanceTo(pts[i]), j]).filter(([d, j]) => g[j] < 0 && d < reach && same(i, j)).sort((a, b) => a[0] - b[0]).slice(0, pick()); near.forEach(x => g[x[1]] = G.length); G.push(near.map(x => x[1])); }
  const mid = new V(), d = new V();
  for (let k = 0; k < 70; k++) {
    for (const m of G) { mid.set(0, 0, 0); m.forEach(i => mid.add(q[i])); mid.divideScalar(m.length); m.forEach(i => q[i].lerp(mid, .05)); }
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const w = (rad[i] + rad[j]) * (g[i] === g[j] ? touch : 1); d.subVectors(q[j], q[i]); const l = d.length(); if (l < w && l > 1e-6 && (g[i] === g[j] || l < pts[i].distanceTo(pts[j]))) { d.multiplyScalar((w - l) / l * .4); q[j].add(d); q[i].sub(d); } }
    for (let i = 0; i < n; i++) q[i].sub(ctr).setLength(R[i]).add(ctr);
  }
  return { off: q.map((p, i) => p.sub(pts[i])), groups: G };
}
const instOff = (geo, offs) => geo.setAttribute('aOff', new THREE.InstancedBufferAttribute(new Float32Array(offs.flatMap(o => [o.x, o.y, o.z])), 3));
// a stalk bends like a fishing rod: fixed at its base, moving most at its tip
const bend = (g, a, b, off) => { const p = g.attributes.position, o = new Float32Array(p.count * 3), v = new V(), ab = b && b.clone().sub(a), L = b && ab.lengthSq(); if (off) for (let i = 0; i < p.count; i++) { const w = cl(v.fromBufferAttribute(p, i).sub(a).dot(ab) / L) ** 2; o.set([off.x * w, off.y * w, off.z * w], i * 3); } g.setAttribute('aOff', new THREE.BufferAttribute(o, 3)); return g; };

/* ---------- shared set pieces ---------- */
function backdrop(scene) { const m = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: U, vertexShader: 'void main(){gl_Position=vec4(position.xy,1.,1.);}',
  fragmentShader: `uniform vec3 uBg,uGlow;uniform vec2 uRes,uCtr;uniform float uTime;${NOISE}void main(){vec2 p=gl_FragCoord.xy/uRes;vec2 d=(p-uCtr)*vec2(uRes.x/uRes.y,1.);float r=length(d);
  vec3 c=uBg*(1.25-r*.75);c+=uGlow*.16*exp(-r*r*3.2);c*=.93+.14*fbm(vec3(d*2.2,uTime*.05));c*=mix(.72,1.08,p.y);gl_FragColor=vec4(c,1.);}` });
  const b = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); b.frustumCulled = false; b.renderOrder = -1e3; scene.add(b); }
function lights(scene, ext, key = 3.1) { const k = new THREE.DirectionalLight('#fff3df', key); k.position.set(-4, 7, 5); k.castShadow = true; k.shadow.mapSize.set(2048, 2048); Object.assign(k.shadow.camera, { left: -ext, right: ext, top: ext, bottom: -ext, near: .5, far: 20 }); k.shadow.bias = -.0006; k.shadow.normalBias = .025; k.shadow.radius = 5;
  const r = new THREE.DirectionalLight('#fff', 1.6); r.position.set(5, 2.5, -5); const h = new THREE.HemisphereLight('#ffffff', '#556', .7), f = new THREE.PointLight('#ff7a20', 0, 14, 1.4); f.position.set(0, -1.2, 1.5); scene.add(k, r, h, f); return { k, r, h, f }; }

const PV = `attribute vec4 aS;uniform float uTime,uPx,uN,uMode,uBox,uSize,uSpeed;varying float vL,vD;varying vec4 vS;${NOISE}
void main(){vS=aS;float m=uMode;vec3 p;float sp=uSpeed*(.6+.8*aS.w);float l=fract(aS.w*7.3+uTime*sp);vL=l;float a=aS.x*6.2832,r=sqrt(aS.y);float sz=1.;
if(m<.5){float g=a+uTime*(.9+aS.w);p=vec3(cos(g)*(1.+r*1.1),(aS.z-.5)*2.4+sin(uTime+a)*.2,sin(g)*(1.+r*1.1))*uBox;sz=.5+aS.w;vL=.5;}
else if(m<1.5||(m>2.5&&m<3.5)){p=vec3(cos(a)*r,-1.15+l*2.6,sin(a)*r)*uBox;p.x+=sin(uTime*3.+a*5.)*.05*uBox;p.z+=cos(uTime*2.6+a*3.)*.05*uBox;sz=(.35+l*.8)*(.4+aS.z*aS.z*1.3);}
else if(m<2.5){p=vec3(cos(a)*r*1.1,-1.2+l*2.9,sin(a)*r*1.1)*uBox;p.x+=(vn(vec3(p.xy*.8,uTime*.2+aS.w*4.))-.5)*1.4*uBox*l;sz=(.5+l*1.6);}
else if(m<4.5){p=vec3(cos(a)*r*.95,-1.1+l*3.,sin(a)*r*.95)*uBox;p.x+=(vn(vec3(p*1.4+uTime*.6))-.5)*1.5*uBox*l;p.z+=(vn(vec3(p.zyx*1.4+uTime*.7))-.5)*1.5*uBox*l;sz=(.25+aS.z*.4)*(1.-l*.5);}
else if(m>6.5){p=vec3(cos(a)*(r*.9+l*l*1.3),.75-l*2.1-l*l*.5,sin(a)*(r*.9+l*l*1.3))*uBox;p.x+=(vn(vec3(p.xy*.9,uTime*.2+aS.w*4.))-.5)*.7*uBox*l;sz=.6+l*1.3;}
else {float ph=acos(1.-2.*aS.y);vec3 d=vec3(sin(ph)*cos(a),cos(ph),sin(ph)*sin(a));p=d*uBox*(m<5.5?mix(2.5,.95,l*l):mix(.7,2.7,l));sz=m<5.5?.4+.3*aS.z:.5+l*1.5;}
vec4 mv=modelViewMatrix*vec4(p,1.);vD=-mv.z;gl_Position=projectionMatrix*mv;if(aS.z*.999>uN)gl_Position=vec4(2,2,2,1);gl_PointSize=min(uSize*sz*uPx/-mv.z,uPx*.6);}`;
const PF = `varying float vL,vD;varying vec4 vS;uniform float uMode,uAlpha,uTime;uniform vec3 uCol;${NOISE}
void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(r>1.)discard;float m=uMode;float f=smoothstep(0.,.15,vL)*smoothstep(1.,.75,vL);vec3 c=uCol;float a;
if(m>.5&&m<1.5||m>2.5&&m<3.5){float rim=smoothstep(.62,.95,r)*smoothstep(1.,.96,r);float hi=smoothstep(.3,0.,length(q-vec2(-.38,-.42)));float lo=smoothstep(.35,0.,length(q-vec2(.4,.45)))*.35;a=(rim*.7+hi+lo+.07)*smoothstep(0.,.05,vL)*smoothstep(1.,.96,vL);c=mix(uCol,vec3(1.),hi);}
else if(m>1.5&&m<2.5||m>5.5){float n=fbm(vec3(q*1.7+vS.xy*9.,uTime*.25+vS.w*5.));a=smoothstep(1.,.1,r+n*.75-.2)*f*.13*smoothstep(1.5,4.5,vD);}
else if(m>3.5&&m<4.5){a=exp(-r*r*5.)*f;c=mix(vec3(5.,2.4,.5),vec3(3.,.4,.04),vL);}
else{a=exp(-r*r*4.)*f*.6;}
gl_FragColor=vec4(c,a*uAlpha);
#include <tonemapping_fragment>
}`;
function particles(scene, box, size, n = 700, dim = 1) { const g = new THREE.BufferGeometry(), s = new Float32Array(n * 4); for (let i = 0; i < s.length; i++) s[i] = rnd(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('aS', new THREE.BufferAttribute(s, 4));
  const u = { uTime: U.uTime, uPx: U.uPx, uN: { value: 0 }, uMode: { value: 0 }, uBox: { value: box }, uSize: { value: size }, uSpeed: { value: .3 }, uAlpha: { value: 1 }, uCol: { value: new THREE.Color(1, 1, 1) } };
  const p = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: u, vertexShader: PV, fragmentShader: PF, transparent: true, depthWrite: false })); p.frustumCulled = false; p.renderOrder = 50; scene.add(p);
  // mode, amount, size, speed, alpha, colour
  return e => { const b = e.boil; const [m, a, z, sp, al, c] = { plate: [0, 0, .035, .2, 0, [1, 1, 1]], air: [0, .35 + .4 * e.heat, .035, .2, .5 * e.heat + .1, [2.2, 1.1, .5]], water: [1, .04 + .9 * sm(.6, 1, e.heat), .12, .28 + .3 * e.heat, .62, [.8, .95, 1]], steam: [2, .8, 1.15, .16, .55 + .35 * e.heat, [.95, .98, 1]], oil: [3, .08 + .92 * b, .085, .75, .95, [1, .82, .4]], fire: [4, .7, .05, .55, 1, [1, 1, 1]], high: [5, .8, .045, .35, .75, [.8, .75, 1.3]], ln2: [1, .06 + .94 * b, .1, .5 + .5 * b, .8, [.92, .98, 1]], mist: [7, .9 * e.mist, 1.05, .16, .62, [.95, .98, 1]], cold: [0, 0, .035, .2, 0, [1, 1, 1]], low: [6, .06 + .85 * Math.max(b, e.out), .5, .3, .5, [.8, .85, 1]] }[e.tech];
    u.uMode.value = m; u.uN.value = e.run ? a : e.raw ? 0 : a * .5; u.uSize.value = size * z / .13; u.uSpeed.value = sp; u.uAlpha.value = al * (m === 2 || m > 5.5 ? dim : 1); u.uCol.value.setRGB(...c); p.material.blending = m === 4 || m === 0 || m === 5 ? THREE.AdditiveBlending : THREE.NormalBlending; };
}
function flames(scene, R, H, y) { const u = { uTime: U.uTime, uA: { value: 0 } }, L = [];
  for (const [s, o] of [[1, 0], [.72, 3.3], [1.3, 7.1]]) { const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { ...u, uO: { value: o } }, vertexShader: `varying vec2 vU;varying vec3 vN,vP;void main(){vU=uv;vN=normalMatrix*normal;vec4 m=modelViewMatrix*vec4(position,1.);vP=m.xyz;gl_Position=projectionMatrix*m;}`,
    fragmentShader: `varying vec2 vU;varying vec3 vN,vP;uniform float uTime,uA,uO;${NOISE}void main(){float a=vU.x*6.2832;vec3 q=vec3(cos(a)*1.7,vU.y*2.6-uTime*1.9,sin(a)*1.7)+uO;float n=fbm(q+fbm(q*.7+uTime*.4));
    float f=smoothstep(.12,.62,n*1.5-vU.y*.8-.08);f*=smoothstep(0.,.1,vU.y)*smoothstep(1.,.7,vU.y);float e=abs(dot(normalize(vN),normalize(-vP)));f*=smoothstep(.0,.55,e);
    vec3 c=mix(vec3(.95,.1,.01),vec3(1.5,.62,.1),smoothstep(.2,.95,f));gl_FragColor=vec4(c,f*uA*(.14+.36*pow(1.-vU.y,1.5)));}` });
    const c = new THREE.Mesh(new THREE.CylinderGeometry(R * s * .55, R * s, H, 48, 1, true), m); c.position.y = y; c.renderOrder = 40; scene.add(c); L.push(c); }
  return a => { u.uA.value = a; L.forEach(c => c.material.uniforms.uA = u.uA); L.forEach(c => c.visible = a > .01); }; }
const glass = (c, o = {}) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: o.side ?? THREE.DoubleSide, uniforms: { uC: { value: new THREE.Color(c) }, uA: { value: o.a ?? .5 }, uB: { value: o.b ?? .06 }, uP: { value: o.p ?? 2.2 }, uHole: { value: 0 }, uCr: { value: 0 }, uTime: U.uTime },
  vertexShader: `varying vec3 vN,vP,vW;uniform float uCr,uTime;${NOISE}void main(){vec3 p=position;float n=vn(p*2.3+7.);p*=1.-uCr*n;p+=normal*sin(uTime*1.3+p.x*3.+p.y*2.)*.006;vW=p;
  #ifdef USE_INSTANCING
  vec4 w=instanceMatrix*vec4(p,1.);vec3 nn=mat3(instanceMatrix)*normal;
  #else
  vec4 w=vec4(p,1.);vec3 nn=normal;
  #endif
  vec4 m=modelViewMatrix*w;vP=m.xyz;vN=normalMatrix*nn;gl_Position=projectionMatrix*m;}`,
  fragmentShader: `varying vec3 vN,vP,vW;uniform vec3 uC;uniform float uA,uB,uP,uHole;${NOISE}void main(){if(uHole>0.&&vn(vW*4.5)<uHole*1.05)discard;vec3 n=normalize(vN),v=normalize(-vP);if(dot(n,v)<0.)n=-n;float f=pow(1.-dot(n,v),uP);
  float s=pow(max(0.,dot(reflect(-v,n),normalize(vec3(-.45,.75,.5)))),42.);gl_FragColor=vec4(uC*(.75+f*.9)+s*1.4,uB+f*uA+s*.6);}` });

/* ---------- 1. the floret ---------- */
function floret(lite) {
  const scene = new THREE.Scene(); backdrop(scene); const L = lights(scene, 4.3), buds = [], lumps = [], parts = [], C = (a, b, c) => new THREE.Color(a, b, c), c1 = C(.33, .47, .15), c2 = C(.12, .24, .07), n1 = lite ? 17 : 21, ctr = new V(0, .1, 0), twig = [];
  const paintStem = (g, k) => paint(g, v => [c1.clone().lerp(c2, cl(k + sm(.1, 1.1, v.y) * .7)).multiplyScalar(.85 + rnd() * .2), .05 + .25 * sm(0, 1.4, v.y)]);
  parts.push(paintStem(loft([[-.06, -1.95, 0], [-.05, -1.6, 0], [0, -1.1, .02], [.02, -.6, 0], [0, -.15, 0], [0, .2, 0]].map(p => new V(...p)), [.4, .39, .36, .37, .44, .36], 40, .025), 0));
  for (let i = 0; i < n1; i++) {
    const y = 1 - (i + .4) / n1 * 1.28, a = i * GA, r = Math.sqrt(Math.max(0, 1 - y * y)), d = new V(Math.cos(a) * r, y, Math.sin(a) * r), R1 = rr(.38, .5), c = ctr.clone().add(d.clone().multiply(new V(1.16, .86, 1.16)).multiplyScalar(rr(.9, 1.04)));
    const s = new V(d.x * .22, -.45 + d.y * .25, d.z * .22), mid = s.clone().lerp(c, .5).add(new V(-d.x * .1, -.1, -d.z * .1)); parts.push(paintStem(loft([s, mid, c.clone().addScaledVector(d, -.12)], [.17, .115, .1], 12, .02), .15));
    const n2 = lite ? 11 : 15;
    for (let j = 0; j < n2; j++) { const y2 = 1 - (j + .3) / n2 * 1.35, a2 = j * GA + i, r2 = Math.sqrt(Math.max(0, 1 - y2 * y2)), e = new V(Math.cos(a2) * r2, y2, Math.sin(a2) * r2).applyQuaternion(up(d)), c3 = c.clone().addScaledVector(e, R1 * rr(.82, 1.08)), R2 = rr(.125, .17);
      const out = cl(c3.clone().sub(ctr).length() / 1.55); const root = c.clone().addScaledVector(d, -.14); lumps.push({ p: c3, s: new V(1, 1, 1).multiplyScalar(R2 * .72), e: .15, c: C(.05, .12, .035), R: R2, b: i }); twig.push([paintStem(loft([root, root.clone().lerp(c3, .35), root.clone().lerp(c3, .7), c3], [.05, .046, .04, .036], 6), .45), root, c3]);
      const n3 = lite ? 22 : 46, tone = rr(.8, 1.2);
      for (let k = 0; k < n3; k++) { const y3 = 1 - (k + .3) / n3 * 1.5, a3 = k * GA + j, r3 = Math.sqrt(Math.max(0, 1 - y3 * y3)), f = new V(Math.cos(a3) * r3, y3, Math.sin(a3) * r3).applyQuaternion(up(e)), z = rr(.024, .034) * (lite ? 1.3 : 1); const v = rr(.8, 1.2) * tone; buds.push({ p: c3.clone().addScaledVector(f, R2 * rr(.96, 1.1)), q: up(f, rnd() * 6), s: new V(z, z * 1.15, z), e: cl(.25 + .75 * f.dot(d) * out * (.7 + .5 * y3)), c: C(.075 * v, .185 * v, .062 * v), l: lumps.length - 1 }); } } }
  const tf = tufts(lumps.map(l => l.p), lumps.map(l => l.R), ctr, .75, () => 3 + Math.floor(rnd() * 3), .56, (i, j) => lumps[i].b === lumps[j].b), pull = (p, l) => tf.off[l].clone().addScaledVector(p.clone().sub(lumps[l].p), -.16);
  const pc = (g, c, w) => { const n = g.attributes.position.count, a = new Float32Array(n * 4); for (let i = 0; i < n; i++) a.set([c.x, c.y, c.z, w], i * 4); g.setAttribute('aPc', new THREE.BufferAttribute(a, 4)); return g; }, pcs = l => new THREE.InstancedBufferAttribute(new Float32Array(l.flatMap(i => [...lumps[i].p.toArray(), lumps[i].R])), 4);
  parts.forEach((g, i) => { bend(g); g.computeBoundingSphere(); pc(g, g.boundingSphere.center, i ? .12 : -1); }); twig.forEach(([g, a, b], i) => parts.push(pc(bend(g, a, b, tf.off[i]), lumps[i].p, lumps[i].R)));
  const face = paint(new THREE.CircleGeometry(.385, 40).rotateX(Math.PI / 2).translate(-.06, -1.955, 0), v => { const x = v.x + .06, r = Math.hypot(x, v.z) / .385; const k = Math.exp(-(((r - .72) / .07) ** 2)) * (.6 + .4 * Math.cos(Math.atan2(v.z, x) * 14)); return [C(.62, .72, .36).lerp(C(.35, .5, .16), k), .3]; }); face.deleteAttribute('uv'); parts.push(pc(bend(face), ctr, -1));
  const sg = merge(parts); sg.computeVertexNormals(); const stem = new THREE.Mesh(sg, mat('#fff', .55, { vc: 1, sag: 1, clump: 1, pc: 1, noise: 4, bumpF: '6.', bump: '.1' }));
  const geo = budGeo(8, 6), B = inst(geo, mat('#fff', .62, { bud: 1, sag: 1, clump: 1, pc: 1, noise: 5, bump: '.12' }), buds), M = inst(new THREE.IcosahedronGeometry(1, 2), mat('#fff', .8, { bud: 1, sag: 1, clump: 1, pc: 1, noise: 5 }), lumps); instOff(geo, buds.map(b => pull(b.p, b.l))); instOff(M.geometry, tf.off); geo.setAttribute('aPc', pcs(buds.map(b => b.l))); M.geometry.setAttribute('aPc', pcs(lumps.map((_, i) => i)));
  for (const [x, o] of [[stem, { sag: 1, clump: 1, pc: 1, d: 1 }], [B, { bud: 1, sag: 1, clump: 1, pc: 1, d: 1 }], [M, { bud: 1, sag: 1, clump: 1, pc: 1, d: 1 }]]) { x.castShadow = x.receiveShadow = true; x.frustumCulled = false; x.customDepthMaterial = cooked(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), o); }
  const g = new THREE.Group(); g.add(stem, B, M); scene.add(g);
  const pm = new THREE.MeshPhysicalMaterial({ roughness: .75 }), ped = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.2, .3, 96), pm); ped.position.y = -2.12; ped.receiveShadow = true; scene.add(ped);
  const P = particles(scene, 1.75, .13, 900), F = flames(scene, 1.75, 4.1, .1), MI = particles(scene, 1.6, .13, 300), at = (...p) => { const v = new V(...p); return () => U.uDrop.value > 0 ? null : v; };
  return { scene, L, dof: .35, cam: [2.3, 1.5, 6.1], tgt: [0, -.35, 0], min: 3.2, max: 10, update(e) { P(e); MI({ ...e, tech: 'mist', run: true }); F(e.tech === 'fire' ? (e.run ? 1 : .35) : 0); pm.color.copy(U.uBg.value).multiplyScalar(.8); },
    labels: [{ p: at(-.85, 1.0, .75), t: s => s.fz > .5 && s.ms < .1 ? 'Buds: dry, but still their full size' : s.ice > .3 ? 'Buds: frozen and frosted' : s.char > .3 ? 'Buds: burnt to carbon' : s.mail > .2 ? 'Buds: browning first' : U.uClump.value > .45 ? 'Buds: bunched into tufts' : s.chl < .6 ? 'Buds: chlorophyll fading' : s.air < .4 ? 'Buds: vivid green' : 'Buds: thousands, tightly shut' }, { p: at(.38, -1.25, .1), t: s => s.ic < .9 && s.is > .9 && s.fz < .99 ? 'Stalk: ice outside, still soft inside' : s.ic > .5 && s.mc > .2 ? s.crack > .5 ? 'Stalk: frozen through, with cracks' : 'Stalk: ice crystals inside' : s.fz > .5 && s.mc < .2 ? 'Stalk: a dry sponge' : s.fz > .5 && s.Ts < 45 ? 'Stalk: thawed and floppy' : s.pect < .5 ? 'Stalk: soft all through' : s.Tc > 70 ? 'Stalk: just giving way' : 'Stalk: still firm' }] };
}

/* ---------- 2. buds ---------- */
function budsScene(lite) {
  const scene = new THREE.Scene(); backdrop(scene); const L = lights(scene, 3.6), list = [], stalks = [], drops = [], C = (a, b, c) => new THREE.Color(a, b, c), R = 3.1, c0 = new V(0, -3, 0);
  for (let i = 0; i < 92; i++) { const y = 1 - i / 92 * .82, a = i * GA, r = Math.sqrt(1 - y * y), d = new V(Math.cos(a) * r, y, Math.sin(a) * r).add(new V(rr(-.03, .03), 0, rr(-.03, .03))).normalize(), z = .27 + .16 * sm(0, 50, i) + rr(-.03, .03), lift = rr(-.1, .14), p = c0.clone().addScaledVector(d, R + lift), v = rr(.8, 1.2);
    const q = up(d.clone().add(new V(rr(-.15, .15), 0, rr(-.15, .15))).normalize(), rnd() * 6); list.push({ p, q, s: new V(z, z * rr(1.08, 1.25), z), e: cl(.55 + rr(-.3, .45)), c: C(.085 * v, .2 * v, .07 * v) }); const a0 = c0.clone().addScaledVector(d, R - 1.3), b0 = p.clone().addScaledVector(d, -.2); stalks.push([paint(loft([0, .25, .5, .75, 1].map(k => a0.clone().lerp(b0, k)), [.1, .1, .105, .11, .12], 10), () => [C(.22, .36, .12), .1]), a0, b0]);
    if (i % 3 === 0) { const f = new V(rr(-1, 1), rr(.1, 1), rr(-1, 1)).normalize().applyQuaternion(q), w = rr(.03, .085); drops.push({ p: p.clone().addScaledVector(f, z * 1.06), q: up(f), s: new V(w, w * .75, w), k: rnd(), i }); } }
  const tf = tufts(list.map(l => l.p), list.map(l => l.s.x), c0, 1.3, () => 3 + Math.floor(rnd() * 4), .84), bg = budGeo(lite ? 36 : 56, lite ? 28 : 44); instOff(bg, tf.off);
  const B = inst(bg, mat('#fff', .6, { bud: 1, clump: 2, noise: 3.2, bumpF: '9.', bump: '.13' }), list), S = new THREE.Mesh(merge(stalks.map(([g, a, b], i) => bend(g, a, b, tf.off[i]))), mat('#fff', .6, { vc: 1, clump: 1, noise: 3 })); S.receiveShadow = true; B.customDepthMaterial = cooked(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), { bud: 1, clump: 2, d: 1 });
  const core = new THREE.Mesh(new THREE.SphereGeometry(R - .75, 48, 32), new THREE.MeshStandardMaterial({ color: '#0b160a', roughness: 1 })); core.position.copy(c0); scene.add(B, S, core);
  const dm = new THREE.MeshPhysicalMaterial({ color: '#dff2ff', roughness: 0, transparent: true, opacity: .34, envMapIntensity: 2.6, specularIntensity: 1, clearcoat: 1 }), D = inst(new THREE.SphereGeometry(1, 20, 14), dm, drops, false); scene.add(D);
  // the film that does the pulling: a waist of water wherever two buds in a tuft meet
  const necks = []; tf.groups.forEach(m => m.forEach((i, x) => m.slice(x + 1).forEach(j => { const a = list[i], b = list[j], pa = a.p.clone().add(tf.off[i]), pb = b.p.clone().add(tf.off[j]), l = pa.distanceTo(pb), w = a.s.x + b.s.x; if (l < w * 1.04) { const ax = pb.clone().sub(pa).normalize(), z = Math.min(a.s.x, b.s.x); necks.push({ i, j, p: pa.lerp(pb, a.s.x / w).addScaledVector(pa.clone().sub(c0).normalize(), z * .12), q: up(ax), s: new V(z * .52, z * .2, z * .52) }); } }))); const K = inst(new THREE.SphereGeometry(1, 20, 14), dm, necks, false); scene.add(K);
  const lt = new V(.62, -.2, 1.05), lo = new V(.05, .12, .2), lp = new V(), lb = list.reduce((b, l, i) => l.p.distanceTo(lt) < list[b].p.distanceTo(lt) ? i : b, 0);
  const P = particles(scene, 1.7, .15, 420, .5), F = flames(scene, 3.3, 5, 0); let was = -1;
  return { scene, L, dof: 1.5, cam: [1.1, 2.7, 3.7], tgt: [0, .1, .25], min: 2, max: 7, update(e, s) { P(e); F(e.tech === 'fire' ? .55 : 0); const w = e.film, cu = U.uClump.value, k = Math.round(w * 40) + 100 * Math.round(cu * 60); if (k !== was) { was = k; const f = w * sm(.45, .95, cu); K.visible = f > .01; necks.forEach((d, i) => { O.position.copy(d.p); O.quaternion.copy(d.q); O.scale.copy(d.s).multiplyScalar(f + 1e-4); O.updateMatrix(); K.setMatrixAt(i, O.matrix); }); K.instanceMatrix.needsUpdate = true; drops.forEach((d, i) => { O.position.copy(d.p).addScaledVector(tf.off[d.i], cu); O.quaternion.copy(d.q); O.scale.copy(d.s).multiplyScalar(sm(d.k * .7, d.k * .7 + .3, w) + 1e-4); O.updateMatrix(); D.setMatrixAt(i, O.matrix); }); D.instanceMatrix.needsUpdate = true; } D.visible = w > 0; },
    labels: [{ p: [-.55, .42, .75], t: s => s.char > .3 ? 'Sepal: carbon crust' : s.mail > .2 ? 'Sepal: sugars and proteins browning' : s.ice > .3 ? 'Sepal: frosted over' : s.wax < .4 ? 'Sepal: wax softened, now glossy' : 'Sepal: dusty with wax' }, { p: () => lp.copy(list[lb].p).addScaledVector(tf.off[lb], U.uClump.value).add(lo), t: s => s.fz > .5 && s.ms < .1 && U.uPale.value > .3 ? 'Bud: dry, with its shape intact' : s.ms < .3 ? 'Bud: shrivelled as water left' : U.uClump.value > .45 ? 'Bud: pulled against its neighbours' : s.air < .4 ? 'Bud: air pushed out' : 'Bud: a flower that never opened' }] };
}

/* ---------- 3. skin ---------- */
function skin(lite) {
  const scene = new THREE.Scene(); backdrop(scene); const L = lights(scene, 3.9, 2.9), W = 7.4, G = lite ? 170 : 260, st = [], pts = [];
  for (let i = 0; i < 400 && st.length < 10; i++) { const p = [rr(-2.9, 2.9), rr(-2.7, 2.7), rnd() * TAU]; if (st.every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) > 1.45)) st.push(p); } st[0][0] = .1; st[0][1] = .35; st[0][2] = .5;
  for (let i = 0; i < 4000 && pts.length < 190; i++) { const p = [rr(-W / 2, W / 2), rr(-W / 2, W / 2), rnd()]; if (pts.every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) > .4) && st.every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) > .5)) pts.push(p); }
  for (let i = st.length - 1; i > 0; i--) if (Math.hypot(st[i][0] - st[0][0], st[i][1] - st[0][1]) < 1.3) st.splice(i, 1);
  const g = new THREE.PlaneGeometry(W, W, G, G); g.rotateX(-Math.PI / 2); const p = g.attributes.position, col = new Float32Array(p.count * 3), ex = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), z = p.getZ(i); const wx = x + Math.sin(z * 11) * .045 + Math.sin(z * 5 + x * 3) * .04, wz = z + Math.sin(x * 12) * .045 + Math.cos(x * 5) * .03; let a = 9, b = 9, id = 0; pts.forEach((q, k) => { const d = Math.hypot(wx - q[0], wz - q[1]); if (d < a) { b = a; a = d; id = k; } else if (d < b) b = d; });
    let near = 9; st.forEach(q => near = Math.min(near, Math.hypot(x - q[0], z - q[1]))); const f = sm(.2, .5, near), h = Math.sqrt(sm(0, .32, b - a)) * .17 * f - .1 * (1 - f) * sm(.42, .2, near) - Math.max(0, Math.hypot(x, z) - 2.4) ** 2 * .22; p.setY(i, h); const v = (.82 + pts[id][2] * .36) * (.72 + .28 * sm(0, .15, b - a)); col.set([.13 * v, .27 * v, .1 * v], i * 3); ex[i] = cl(.25 + pts[id][2] * .75); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('aE', new THREE.BufferAttribute(ex, 1)); g.computeVertexNormals(); const M = new THREE.Mesh(g, mat('#fff', .6, { vc: 1, skin: 1, noise: 1.6, bumpF: '14.', bump: '.08' })); M.receiveShadow = M.castShadow = true; scene.add(M);
  const bp = [], br = []; for (let i = 0; i <= 26; i++) { const a = (i / 26 - .5) * Math.PI * .98; bp.push(new V(.15 * Math.cos(a), 0, .33 * Math.sin(a))); br.push(.05 + .062 * Math.cos(a) ** .7 || .05); }
  const bg = loft(bp, br, 18), gm = mat('#fff', .42, { noise: 2.5, bump: '.06' }), beans = []; st.forEach(() => { for (let k = 0; k < 2; k++) beans.push({ p: new V(), s: new V(1, 1, 1), e: .4, c: new THREE.Color(.16, .36, .1) }); }); const GC = inst(bg, gm, beans); scene.add(GC);
  const pores = st.map(q => { const m = new THREE.Mesh(new THREE.CircleGeometry(.2, 24), new THREE.MeshBasicMaterial({ color: '#030806' })); m.rotation.set(-Math.PI / 2, 0, -q[2]); m.position.set(q[0], -.035 - Math.max(0, Math.hypot(q[0], q[1]) - 2.4) ** 2 * .22, q[1]); scene.add(m); return m; });
  const wx = []; for (let i = 0; i < (lite ? 3000 : 9000); i++) { const q = pts[Math.floor(rnd() * pts.length)], a = rnd() * TAU, r = Math.sqrt(rnd()) * .3, x = q[0] + Math.cos(a) * r, z = q[1] + Math.sin(a) * r; if (st.some(s => Math.hypot(x - s[0], z - s[1]) < .42)) continue; const fall = Math.max(0, Math.hypot(x, z) - 2.4) ** 2 * .22; wx.push({ p: new V(x, .14 - fall - r * r * .55, z), q: up(new V(rr(-1, 1), rr(.25, 1), rr(-1, 1)).normalize()), s: new V(1, rr(.5, 1.5), 1), e: rnd() }); }
  const wm = new THREE.MeshPhysicalMaterial({ color: '#cfe0dc', roughness: .5 }), uM = { value: 0 }; wm.onBeforeCompile = s => { s.uniforms.uM = uM; s.vertexShader = 'attribute float aE;uniform float uM;\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed=position*vec3(1.+uM*2.,1.,1.+uM*2.);float k=smoothstep(aE*.75,aE*.75+.25,uM);transformed*=1.-k;'); };
  const wg = new THREE.BoxGeometry(.007, .07, .007); wg.translate(0, .035, 0); const WX = inst(wg, wm, wx, false); WX.receiveShadow = true; scene.add(WX);
  const dr = []; for (let i = 0; i < 46; i++) { const a = rnd() * TAU, r = Math.sqrt(rnd()) * 2.5, x = r * Math.cos(a), z = r * Math.sin(a); if (st.some(s => Math.hypot(x - s[0], z - s[1]) < .5)) continue; dr.push({ p: new V(x, .14, z), s: new V(1, 1, 1), w: rr(.05, .2), k: rnd() }); }
  const D = inst(new THREE.SphereGeometry(1, 28, 20), new THREE.MeshPhysicalMaterial({ color: '#d8efff', roughness: 0, transparent: true, opacity: .16, envMapIntensity: 3.2, clearcoat: 1 }), dr, false); scene.add(D);
  const jets = particles(scene, 1.9, .12, 420), F = flames(scene, 3.6, 5, .5);
  return { scene, L, dof: 1.3, cam: [.9, 2.7, 3.5], tgt: [0, 0, .15], min: 1.7, max: 6.5, update(e, s) { jets({ ...e, boil: Math.max(e.boil, 0) }); F(e.tech === 'fire' ? .45 : 0); uM.value = 1 - s.wax;
      const open = cl((s.mem * .5 + (1 - s.air) * .35 + e.out * .3) * (1 - .7 * U.uDry.value)), y = Math.sin(U.uTime.value * .8) * .004; let i = 0; st.forEach((q, j) => { for (let k = 0; k < 2; k++) { const sd = k ? -1 : 1; O.position.set(q[0], .015 + y - Math.max(0, Math.hypot(q[0], q[1]) - 2.4) ** 2 * .22, q[1]); O.rotation.set(0, q[2] + (k ? Math.PI : 0), 0); O.scale.set(1, s.mem * .35 + .65, 1 - U.uDry.value * .2); O.updateMatrix(); O.translateX(-.055 + open * .085); O.updateMatrix(); GC.setMatrixAt(i++, O.matrix); } pores[j].scale.set(.2 + open * .55, 1.15, 1); }); GC.instanceMatrix.needsUpdate = true;
      const w = e.tech === 'steam' ? cl(s.t / 80) : 0; D.visible = w > 0; if (w) { dr.forEach((d, j) => { const k = d.w * (sm(d.k * .6, d.k * .6 + .4, w) + 1e-3), fl = .5 + .45 * s.wax; O.position.set(d.p.x, .1 + k * fl * .8 - U.uFlat.value * .07, d.p.z); O.rotation.set(0, 0, 0); O.scale.set(k * (1.5 - .5 * s.wax), k * fl, k * (1.5 - .5 * s.wax)); O.updateMatrix(); D.setMatrixAt(j, O.matrix); }); D.instanceMatrix.needsUpdate = true; } },
    labels: [{ p: [st[0][0], .08, st[0][1]], t: s => s.ms < .25 ? 'Stoma: collapsed and dry' : s.ice > .3 ? 'Stoma: frozen in place' : s.mem < .4 ? 'Stoma: guard cells gone limp' : 'Stoma: a breathing pore' }, { p: [-1.25, .2, 1.1], t: s => s.wax < .25 ? 'Wax: softened to a shiny film' : s.wax < .8 ? 'Wax crystals: slumping' : 'Wax crystals: shed water, scatter light' }, { p: [1.7, .1, .9], t: s => s.ice > .3 ? 'Skin cells: full of ice' : s.fz > .5 && s.ms < .1 ? 'Skin cells: hollow and dry' : s.char > .3 ? 'Skin cells: carbonised' : s.mail > .2 ? 'Skin cells: browning' : s.mem < .4 ? 'Skin cells: deflated' : 'Skin cells: plump with water' }] };
}

/* ---------- 4. cells ---------- */
function cells(lite) {
  const scene = new THREE.Scene(); backdrop(scene); const L = lights(scene, 4), cen = [], S = 1.62; for (let x = -2; x < 3; x++) for (let y = -2; y < 3; y++) for (let z = -2; z < 3; z++) for (const h of [0, .5]) cen.push(new V((x + h) * S, (y + h) * S, (z + h) * S).add(new V(rr(-.16, .16), rr(-.16, .16), rr(-.16, .16))));
  cen.sort((a, b) => a.length() - b.length()); const N = 15, cs = [], glue = [], sph = new THREE.SphereGeometry(1, lite ? 40 : 60, lite ? 28 : 42), pits = [];
  const wallM = glass('#b9e08a', { a: .62, b: .05, p: 2 }), memM = glass('#ffe08a', { a: .5, b: .02, p: 3 }), vacM = glass('#6fd0ee', { a: .5, b: .1, p: 1.7 }), nucM = new THREE.MeshPhysicalMaterial({ color: '#c77bd6', roughness: .35, clearcoat: .5 }), chl = [];
  const hull = c => { const nb = cen.filter(q => q !== c && q.distanceTo(c) < S * 1.35).map(q => { const d = q.clone().sub(c), l = d.length(); return [d.divideScalar(l), l / 2, q]; }); return { nb, r: v => { let s = 0; for (const [d, h] of nb) { const k = v.dot(d); if (k > .02) s += (k / h) ** 13; } return s ** (-1 / 13) * .985; } }; };
  const shell = (h, k) => { const g = sph.clone(), p = g.attributes.position, v = new V(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); v.multiplyScalar(h.r(v) * k); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; };
  for (let i = 0; i < N; i++) { const c = cen[i], h = hull(c), g = new THREE.Group(); g.position.copy(c); const wall = new THREE.Mesh(shell(h, 1), wallM), mem = new THREE.Mesh(shell(h, .9), memM), vac = new THREE.Mesh(shell(h, .62), vacM), nd = new V(rr(-1, 1), rr(-1, 1), rr(.2, 1)).normalize(), nuc = new THREE.Mesh(new THREE.SphereGeometry(.15, 28, 20), nucM); nuc.position.copy(nd).multiplyScalar(h.r(nd) * .74); nuc.castShadow = true;
    vac.position.copy(nd).multiplyScalar(-.05); wall.renderOrder = 6; mem.renderOrder = 5; vac.renderOrder = 4; g.add(wall, mem, vac, nuc); scene.add(g); cs.push({ c, g, mem, vac, nuc, n0: nuc.position.clone() });
    for (let j = 0; j < 30; j++) { const y = 1 - (j + .5) / 15, a = j * GA + i, r = Math.sqrt(1 - y * y), d = new V(Math.cos(a) * r, y, Math.sin(a) * r).add(new V(rr(-.15, .15), rr(-.15, .15), rr(-.15, .15))).normalize(); if (d.dot(nd) > .93) continue; chl.push({ i, d, r: h.r(d) * .77, q: up(d, rnd() * 6), k: rnd(), p: new V(), s: new V(1, 1, 1), e: rnd(), c: new THREE.Color(.09, .3, .05).multiplyScalar(rr(.85, 1.2)) }); }
    for (const [d, hh, q] of h.nb) { const j = cen.indexOf(q); if (j < i || j >= N) continue; const t1 = new V(d.y, d.z, -d.x).cross(d).normalize(), t2 = new V().crossVectors(d, t1); for (let k = 0; k < 26; k++) { const a = k * GA, r = Math.sqrt(k / 26) * .5, o = d.clone().multiplyScalar(hh).addScaledVector(t1, Math.cos(a) * r).addScaledVector(t2, Math.sin(a) * r), l = o.length(); if (h.r(o.clone().normalize()) < l * .955) continue; glue.push({ p: c.clone().add(o), q: up(d), s: new V(1, 1, 1), e: rnd() }); } } }
  const cg = new THREE.SphereGeometry(1, 16, 12); cg.scale(.082, .042, .072); const CH = inst(cg, mat('#fff', .4, { noise: 4, bump: '.1', frost: 0 }), chl); scene.add(CH);
  const uG = { value: 0 }, gm = new THREE.MeshPhysicalMaterial({ color: '#ff8a2a', roughness: .3, clearcoat: .6 }); gm.onBeforeCompile = s => { s.uniforms.uG = uG; s.vertexShader = 'attribute float aE;uniform float uG;\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed=position*(1.-smoothstep(aE*.8,aE*.8+.2,uG));'); }; const gg = new THREE.SphereGeometry(.026, 10, 8); gg.scale(1, .55, 1); const GL = inst(gg, gm, glue, false); scene.add(GL);
  const air = []; for (let i = 0; i < 34; i++) { const d = new V(rr(-1, 1), rr(-1, 1), rr(-1, 1)).normalize(), a = cen[Math.floor(rnd() * N)], b = cen.filter(q => q !== a && q.distanceTo(a) < S * 1.2)[i % 6] || cen[1]; air.push({ p: a.clone().lerp(b, .5).addScaledVector(d, .42), s: new V(1, 1, 1), w: rr(.07, .17), k: rnd() }); } const airM = glass('#ffffff', { a: .9, b: .12, p: 1.6 }), AI = inst(new THREE.SphereGeometry(1, 24, 16), airM, air, false); AI.renderOrder = 7; scene.add(AI);
  const ice = []; for (let i = 0; i < 420; i++) { const d = new V(rr(-1, 1), rr(-1, 1), rr(-1, 1)).normalize(); ice.push({ p: new V(rr(-1.6, 1.6), rr(-1.6, 1.6), rr(-1.6, 1.6)), k: rnd(), q: up(d), s: new V(1, 1, 1), w: rr(.4, 1.1) }); ice[i].p.clampLength(0, 1.75); ice[i].g = glue[(i * 67 + 13) % glue.length].p; } const icg = new THREE.ConeGeometry(.06, 1, 6); const IC = inst(icg, glass('#c9ecff', { a: .8, b: .22, p: 1.4 }), ice, false); IC.renderOrder = 8; scene.add(IC);
  const P = particles(scene, 1.9, .11, 380), F = flames(scene, 3.4, 5.5, 0), cW = [new THREE.Color('#b9e08a'), new THREE.Color('#b9a24e'), new THREE.Color('#a8622a'), new THREE.Color('#1a1512')], tmp = new V(), cV = new THREE.Color();
  return { scene, L, dof: .55, cam: [1.1, 1.3, 7.2], tgt: [0, 0, 0], min: 2.6, max: 9.5, update(e, s) { P({ ...e, boil: e.boil }); F(e.tech === 'fire' ? .35 : 0); const lost = Math.max((1 - s.mem) * (1 - .75 * s.ice), s.ice * sm(.4, .8, grain(s)) * .55), soft = 1 - s.pect, dry = U.uDry.value, t = U.uTime.value; uG.value = soft;
      wallM.uniforms.uCr.value = .1 * lost + .26 * dry; wallM.uniforms.uC.value.copy(cW[0]).lerp(cW[1], (1 - s.chl) * .7).lerp(cW[2], s.mail).lerp(cW[3], s.char); wallM.uniforms.uA.value = .62 + s.char * .3 + s.mail * .15; wallM.uniforms.uB.value = .05 + s.char * .3 + s.mail * .12;
      memM.uniforms.uHole.value = lost * .72; memM.uniforms.uA.value = .5 * (1 - lost * .6); memM.uniforms.uCr.value = lost * .3; vacM.uniforms.uA.value = .5 * (1 - lost * .95); vacM.uniforms.uB.value = .1 * (1 - lost * .9); vacM.uniforms.uCr.value = lost * .5;
      const sep = soft * .12, sh = 1 - dry * .2 - e.squeeze * .14; GL.scale.setScalar((1 + sep) * sh); cs.forEach((c, i) => { c.g.position.copy(c.c).multiplyScalar((1 + sep) * sh); c.g.scale.setScalar(sh); c.g.rotation.set(Math.sin(t * .5 + i) * soft * .1, Math.sin(t * .4 + i * 2) * soft * .1, 0); c.mem.scale.setScalar(1 - lost * .24); c.vac.scale.setScalar(1 - lost * .35); c.nuc.position.copy(c.n0).multiplyScalar(1 - lost * .45); c.nuc.scale.setScalar(1 - lost * .3 - s.char * .3); }); nucM.color.set('#c77bd6').lerp(cW[2], cl(s.mail + (1 - s.chl) * .3)).lerp(cW[3], s.char);
      chl.forEach((c, i) => { const g = cs[c.i].g, dr = lost * (.18 + .42 * c.k); tmp.copy(c.d).multiplyScalar(c.r * (1 - dr) * sh); const w = .03 + .05 * e.heat; tmp.x += Math.sin(t * (1 + c.k) + i) * w; tmp.y += Math.sin(t * (1.2 + c.k) + i * 2) * w - lost * .12 * c.k; O.position.copy(g.position).add(tmp); O.quaternion.copy(c.q); O.scale.setScalar(1 + lost * .22 - dry * .3); O.scale.y *= 1 + lost * .5; O.updateMatrix(); CH.setMatrixAt(i, O.matrix); }); CH.instanceMatrix.needsUpdate = true;
      AI.visible = s.air > .02; air.forEach((a, i) => { const k = a.w * sm(a.k * .7, a.k * .7 + .3, s.air) * (1 + e.out * .9 - e.squeeze * .6) + 1e-4; O.position.copy(a.p).multiplyScalar(1 + sep); O.position.y += (1 - s.air) * a.k; O.quaternion.identity(); O.scale.setScalar(k); O.updateMatrix(); AI.setMatrixAt(i, O.matrix); }); AI.instanceMatrix.needsUpdate = true;
      IC.visible = s.ice > .02; if (IC.visible) { const G = grain(s); IC.count = Math.round(420 - 392 * G); ice.forEach((a, i) => { O.position.copy(a.p).lerp(a.g, sm(.4, .8, G)); O.quaternion.copy(a.q); const z = sm(a.k * .6, a.k * .6 + .4, s.ice); O.scale.set(.5 + 2.1 * G, a.w * (.3 + 1.2 * G), .5 + 2.1 * G).multiplyScalar(z + 1e-4); O.updateMatrix(); IC.setMatrixAt(i, O.matrix); }); IC.instanceMatrix.needsUpdate = true; } },
    labels: [{ p: () => tmp.copy(cs[0].g.position).add(new V(.05, .5, .55)), t: s => s.ice > .3 ? grain(s) > .45 ? 'Vacuole: shrinking as its water joins the ice' : 'Vacuole: turning to ice' : s.fz > .5 && s.ms < .1 ? 'Empty space where ice used to be' : s.mem < .35 ? 'Vacuole: juice leaking out' : s.mem < .85 ? 'Vacuole: membrane failing' : 'Vacuole: a full water tank' }, { p: () => O.position.setFromMatrixPosition(mtx(CH, 9)).clone(), t: s => s.ice > .3 ? 'Chloroplast: green, on pause' : s.fz > .5 && s.ms < .1 ? 'Chloroplast: dry, still green' : s.char > .4 ? 'Chloroplast: carbonised' : s.chl < .6 ? 'Chloroplast: pigment gone olive' : s.mem < .4 ? 'Chloroplast: swollen, adrift' : 'Chloroplast: holds the green' }, { p: () => glue[40].p, t: s => s.pect < .4 ? 'Pectin glue: mostly dissolved' : s.pect < .85 ? 'Pectin glue: thinning' : 'Pectin glue: cells held tight' }] };
}
const _m = new THREE.Matrix4(), mtx = (x, i) => { x.getMatrixAt(i, _m); return _m; };

/* ---------- 5. molecules ---------- */
function molecules() {
  const scene = new THREE.Scene(); backdrop(scene); const L = lights(scene, 4.2, 2.6), v = new MolView(), far = new MolView(150), holder = new THREE.Group(); holder.add(v.group); scene.add(holder, far.group); L.k.shadow.radius = 7;
  const W = []; for (let i = 0; i < 44; i++) { const a = rnd() * TAU, r = rr(3.8, 8), z = rr(-9, -3); W.push({ p: new V(Math.cos(a) * r, Math.sin(a) * r * .7, z), a: rnd() * 6, k: rnd() }); } const a = new V(), b = new V(), side = new V(0, 0, 1);
  const o = { scene, L, dof: .5, cam: [0, .4, 6.4], tgt: [0, 0, 0], min: 3, max: 11, key: 'chl', update(e, s, dt, p) { const M = MOLS[o.key].view; if (MOLS.enz.view.mesh) MOLS.enz.view.mesh.visible = false; M.init(); holder.scale.setScalar(M.scale); holder.rotation.x = o.key === 'chl' ? -.42 : 0; v.begin(); M.draw(v, p, e.heat, U.uTime.value, dt, e); v.end(); o.view = M;
      far.begin(); far.group.visible = o.key !== 'water'; if (far.group.visible) W.forEach(w => { const t = U.uTime.value * (.3 + e.heat); a.copy(w.p); a.x += Math.sin(t * .5 + w.a) * .6; a.y += Math.cos(t * .4 + w.a * 2) * .5; far.ball(a, .15, v.col.O); for (let k = 0; k < 2; k++) { const g = w.a + t * (w.k - .5) * 2 + k * 1.82; b.set(a.x + Math.cos(g) * .22, a.y + Math.sin(g) * .22, a.z + .05); far.ball(b, .095, v.col.H); } }); far.end(); },
    at(n) { const q = o.view && o.view.where(n); return q && holder.localToWorld(q.clone()); }, labels: [] };
  return o;
}
export const build = [floret, budsScene, skin, cells, molecules];
