// Ball-and-stick reactions. Each reaction is a real topology plus a list of bond edits;
// 3D shapes come from relaxing bond lengths and angles, so stages stay chemically balanced.
import * as THREE from 'three';
const V = THREE.Vector3, rnd = (() => { let a = 7; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const EL = {
  H: { r: .3, c: '#f4f6f2', n: 'Hydrogen', v: 1 }, C: { r: .46, c: '#4a5357', n: 'Carbon', v: 4 }, N: { r: .46, c: '#3f7bff', n: 'Nitrogen', v: 3 },
  O: { r: .45, c: '#f0402f', n: 'Oxygen', v: 2 }, S: { r: .58, c: '#ffd02e', n: 'Sulfur', v: 2 }, M: { r: .72, c: '#58e06a', n: 'Magnesium', v: 0 }
};
const LEN = { H: .32, C: .76, N: .72, O: .68, S: 1.03, M: 1.33 };
const len = (a, b, o) => LEN[a] + LEN[b] - (o === 2 ? .15 : 0);

function relax(at, bonds, iter, flat) {
  const n = at.length, nb = at.map(() => []), near = new Set();
  bonds.forEach(b => { nb[b.a].push(b); nb[b.b].push(b); near.add(b.a * n + b.b).add(b.b * n + b.a); });
  const cons = bonds.map(b => [b.a, b.b, len(at[b.a].e, at[b.b].e, b.o), .5]);
  at.forEach((A, i) => {
    const dbl = nb[i].filter(b => b.o === 2).length, ang = A.e === 'M' ? 0 : dbl > 1 && nb[i].length === 2 ? 180 : dbl ? 120 : A.e === 'O' || A.e === 'S' ? 107 : 110;
    for (let x = 0; x < nb[i].length; x++) for (let y = x + 1; y < nb[i].length; y++) {
      const p = nb[i][x], q = nb[i][y], a = p.a === i ? p.b : p.a, b = q.a === i ? q.b : q.a;
      if (near.has(a * n + b) || !ang) continue;
      const u = len(A.e, at[a].e, p.o), w = len(A.e, at[b].e, q.o);
      cons.push([a, b, Math.sqrt(u * u + w * w - 2 * u * w * Math.cos(ang * Math.PI / 180)), .22]);
    }
  });
  cons.forEach(c => near.add(c[0] * n + c[1]).add(c[1] * n + c[0]));
  const d = new V();
  for (let k = 0; k < iter; k++) {
    for (const [a, b, L, w] of cons) {
      d.subVectors(at[b].p, at[a].p); const l = d.length() || .01; d.multiplyScalar((l - L) / l * w);
      if (flat) d.z *= .6;
      at[a].p.add(d); at[b].p.sub(d);
    }
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      if (near.has(i * n + j)) continue;
      const m = at[i].e === 'H' && at[j].e === 'H' ? 2.1 : at[i].e === 'H' || at[j].e === 'H' ? 2.4 : 2.9;
      d.subVectors(at[j].p, at[i].p); const l = d.length() || .01;
      if (l < m) { d.multiplyScalar((l - m) / l * .12); at[i].p.add(d); at[j].p.sub(d); }
    }
  }
}
function component(n, bonds, i) {
  const S = new Set([i]); let g = 1;
  while (g) { g = 0; for (const b of bonds) if (S.has(b.a) !== S.has(b.b)) { S.add(b.a).add(b.b); g = 1; } }
  return S;
}

function reaction(def) {
  const at = [], ix = {};
  const add = (name, p) => { ix[name] = at.length; at.push({ name, e: name[0], p: new V(...p).add(new V(rnd() - .5, rnd() - .5, def.flat ? 0 : rnd() - .5).multiplyScalar(.12)) }); };
  for (const k in def.atoms) add(k, def.atoms[k]);
  let bonds = def.bonds.map(([a, b, o = 1]) => ({ a: ix[a], b: ix[b], o }));
  if (def.fillH) for (const A of at.slice()) {
    if (A.e === 'H' || A.e === 'M' || def.noH?.includes(A.name)) continue;
    const i = ix[A.name], used = bonds.reduce((s, b) => s + (b.a === i || b.b === i ? b.o : 0), 0);
    for (let h = 0; h < EL[A.e].v - used; h++) {
      const c = new V(); bonds.forEach(b => { if (b.a === i) c.add(at[b.b].p); if (b.b === i) c.add(at[b.a].p); });
      const dir = A.p.clone().multiplyScalar(bonds.filter(b => b.a === i || b.b === i).length || 1).sub(c).normalize().add(new V(rnd() - .5, rnd() - .5, rnd() - .5).multiplyScalar(1.4)).normalize();
      add('H:' + A.name + (h + 1), A.p.clone().add(dir).toArray()); bonds.push({ a: i, b: at.length - 1, o: 1 });
    }
  }
  if (!def.fixed) relax(at, bonds, 500, def.flat);
  const stages = [{ p: at.map(a => a.p.clone()), b: bonds }];
  for (const st of def.stages) {
    bonds = bonds.map(b => ({ ...b }));
    const f = (x, y) => bonds.findIndex(b => (b.a === ix[x] && b.b === ix[y]) || (b.b === ix[x] && b.a === ix[y]));
    for (const [op, x, y, o] of st.ops || []) {
      if (op === 'cut') bonds.splice(f(x, y), 1);
      if (op === 'join') bonds.push({ a: ix[x], b: ix[y], o: o || 1 });
      if (op === 'order') bonds[f(x, y)].o = o;
    }
    if (st.set) st.set(at, bonds, ix);
    else {
      for (const k in st.move || {}) component(at.length, bonds, ix[k]).forEach(i => at[i].p.add(new V(...st.move[k])));
      relax(at, bonds, 420, def.flat);
    }
    stages.push({ p: at.map(a => a.p.clone()), b: bonds });
  }
  // merge bonds across stages into one list with strength per stage
  const all = new Map();
  stages.forEach((s, k) => s.b.forEach(b => { const key = Math.min(b.a, b.b) + '-' + Math.max(b.a, b.b); if (!all.has(key)) all.set(key, { a: b.a, b: b.b, o: stages.map(() => 0) }); all.get(key).o[k] = b.o; }));
  const c = new V(); stages[0].p.forEach(p => c.add(p)); c.divideScalar(at.length);
  stages.forEach(s => s.p.forEach(p => p.sub(c)));
  return { at, ix, stages, bonds: [...all.values()] };
}

/* ---------- topologies ---------- */
const ring6 = (i, x, y, r = 1.45) => { const o = {}, n = ['C1', 'C2', 'C3', 'C4', 'C5', 'O5']; n.forEach((k, j) => { const a = -j * Math.PI / 3; o[k + i] = [x + r * Math.cos(a), y + r * Math.sin(a), j % 2 ? .3 : -.3]; }); return o; };
const ringB = i => [['C1' + i, 'C2' + i], ['C2' + i, 'C3' + i], ['C3' + i, 'C4' + i], ['C4' + i, 'C5' + i], ['C5' + i, 'O5' + i], ['O5' + i, 'C1' + i]];

function chlorophyll() {
  const A = {}, B = [], rot = (x, y, k) => { const a = Math.PI / 4 + k * Math.PI / 2; return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), 0]; };
  A.M = [0, 0, 0];
  const num = [1, 6, 11, 16], meso = [5, 10, 15, 20];
  for (let k = 0; k < 4; k++) {
    const n = num[k], c = i => 'C' + (n + i);
    A['N' + k] = rot(2.05, 0, k); A[c(0)] = rot(2.85, -1.1, k); A[c(1)] = rot(4.2, -.68, k); A[c(2)] = rot(4.2, .68, k); A[c(3)] = rot(2.85, 1.1, k); A['C' + meso[k]] = rot(2.43, 2.43, k);
    B.push(['M', 'N' + k], ['N' + k, c(0), k % 2 ? 1 : 2], ['N' + k, c(3)], [c(0), c(1)], [c(1), c(2), k === 3 ? 1 : 2], [c(2), c(3)], [c(3), 'C' + meso[k], k % 2 ? 1 : 2]);
  }
  for (let k = 0; k < 4; k++) B.push(['C' + meso[k], 'C' + num[(k + 1) % 4], k % 2 ? 1 : 1]);
  // exact alternating pattern: every ring atom except the two N-H nitrogens and the two sp3 carbons gets one double bond
  { const skip = new Set(['M', 'N0', 'N2', 'C17', 'C18']), R = B.filter(b => !skip.has(b[0]) && !skip.has(b[1])); B.forEach(b => b[2] = 1);
    const names = [...new Set(R.flatMap(b => [b[0], b[1]]))], used = new Set(), go = () => { let best = null, f = 9; for (const n of names) if (!used.has(n)) { const o = R.filter(b => (b[0] === n && !used.has(b[1])) || (b[1] === n && !used.has(b[0]))); if (o.length < f) { f = o.length; best = o; if (!f) return false; } } if (!best) return true; for (const b of best) { used.add(b[0]).add(b[1]); b[2] = 2; if (go()) return true; b[2] = 1; used.delete(b[0]); used.delete(b[1]); } return false; }; go(); }
  const put = (k, name, x, y, z, to, o) => { A[name] = rot(x, y, k); A[name][2] = z; B.push([name, to, o]); };
  put(0, 'Cm2', 5.3, -1.6, 0, 'C2'); put(0, 'Cv1', 5.3, 1.6, 0, 'C3'); put(0, 'Cv2', 6.55, 1.3, .3, 'Cv1', 2);
  put(1, 'Cm7', 5.3, -1.6, 0, 'C7'); put(1, 'Ce1', 5.3, 1.6, 0, 'C8'); put(1, 'Ce2', 6.3, 1.2, 1, 'Ce1');
  put(2, 'Cm12', 5.3, -1.6, 0, 'C12'); put(2, 'Ck', 4.7, 2.05, 0, 'C13'); put(2, 'Cq', 3.6, 3.05, 0, 'Ck'); B.push(['Cq', 'C15']);
  put(2, 'Ok', 5.8, 2.6, 0, 'Ck', 2); put(2, 'Cz', 3.9, 4.45, .5, 'Cq'); put(2, 'Oz1', 5, 4.9, .8, 'Cz', 2); put(2, 'Oz2', 2.9, 5.3, .6, 'Cz'); put(2, 'Cz2', 3.1, 6.6, 1, 'Oz2');
  put(3, 'Cm18', 5.3, 1.6, .4, 'C18');
  put(3, 'Cp1', 5.1, -1.8, .6, 'C17'); put(3, 'Cp2', 6.3, -2.2, 0, 'Cp1'); put(3, 'Cp3', 7.2, -3.3, .4, 'Cp2'); put(3, 'Op1', 8.3, -3, .9, 'Cp3', 2); put(3, 'Op2', 7, -4.6, .2, 'Cp3');
  let prev = 'Op2';
  for (let j = 0; j < 16; j++) {
    const a = -Math.PI / 2 + .1 - j * .148, r = 8.6 + (j % 2 ? .45 : -.45);
    A['Ct' + j] = [r * Math.cos(a), r * Math.sin(a) + .3, Math.sin(j * .5) * .9]; B.push(['Ct' + j, prev, j === 2 ? 2 : 1]); prev = 'Ct' + j;
    if (j % 4 === 2) { A['Cx' + j] = [(r + 1.5) * Math.cos(a), (r + 1.5) * Math.sin(a) + .3, .6]; B.push(['Cx' + j, 'Ct' + j]); }
  }
  for (const [n, x] of [['a', -1], ['b', 1]]) {
    A['O' + n] = [x * 3.2, 1.2 * x, 5.6]; for (let h = 0; h < 3; h++) { const t = h * 2.1 + 1; A['H' + n + h] = [x * 3.2 + (h ? .8 * Math.cos(t) : -x * .5), 1.2 * x + (h ? .8 * Math.sin(t) : -x * .3), 5.6 + (h ? .3 : -.8)]; B.push(['O' + n, 'H' + n + h]); }
  }
  return reaction({ atoms: A, bonds: B, flat: true, stages: [
    { ops: [['cut', 'Oa', 'Ha0'], ['cut', 'Ob', 'Hb0'], ['cut', 'M', 'N0'], ['cut', 'M', 'N1'], ['cut', 'M', 'N2'], ['cut', 'M', 'N3'], ['join', 'N0', 'Ha0'], ['join', 'N2', 'Hb0']],
      set(at, b, ix) {
        at[ix.M].p.set(1.6, 6.2, 5.2);
        for (const [h, n] of [['Ha0', 'N0'], ['Hb0', 'N2']]) at[ix[h]].p.copy(at[ix[n]].p).multiplyScalar(.52);
        for (const o of ['Oa', 'Ha1', 'Ha2']) at[ix[o]].p.add(new V(-2.5, -1.5, 1)); for (const o of ['Ob', 'Hb1', 'Hb2']) at[ix[o]].p.add(new V(3, -2.5, .6));
      } }] });
}
function pectin() {
  const A = {}, B = [];
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 5; Object.assign(A, ring6('_' + i, x, i % 2 ? .5 : -.5)); B.push(...ringB('_' + i));
    const s = i % 2 ? 1 : -1;
    Object.assign(A, { ['O2_' + i]: [x + 1.3, -2.7, s], ['O3_' + i]: [x - 1.2, -2.7, -s], ['C6_' + i]: [x - 1, 2.6, s * .6], ['O6a_' + i]: [x - 2, 3.2, 0], ['O6b_' + i]: [x + .2, 3.2, s], ['C7_' + i]: [x + .3, 4.6, s], ['O4_' + i]: [x - 2.5, 0, 0] });
    B.push(['C2_' + i, 'O2_' + i], ['C3_' + i, 'O3_' + i], ['C5_' + i, 'C6_' + i], ['C6_' + i, 'O6a_' + i, 2], ['C6_' + i, 'O6b_' + i], ['O6b_' + i, 'C7_' + i], ['C4_' + i, 'O4_' + i]);
    if (i) B.push(['C1_' + (i - 1), 'O4_' + i]);
  }
  A.O1_3 = [10.2, 0, 0]; B.push(['C1_3', 'O1_3']);
  return reaction({ atoms: A, bonds: B, fillH: true, stages: [{ ops: [['cut', 'C5_2', 'H:C5_21'], ['cut', 'C4_2', 'O4_2'], ['join', 'O4_2', 'H:C5_21'], ['order', 'C4_2', 'C5_2', 2]], move: { C1_1: [-2.4, 1, 0], C4_2: [2.4, -1, 0] } }] });
}
function sulfo() {
  const A = { ...ring6('', -5, 0), O2: [-4.4, -2.8, 0], O3: [-7, -2.6, 0], O4: [-7.8, .3, 0], C6: [-6.5, 2.6, 0], O6: [-5.8, 3.8, 0], Sg: [-2, .3, 0], Cx: [-.4, 0, 0], Nx: [.2, 1.3, 0], Oa: [1.6, 1.8, 0], Sa: [2, 3.3, 0], Ob: [3.4, 3.4, .5], Oc: [1.5, 4.2, 1], Od: [1.5, 4.2, -1.2], R1: [.6, -1.3, 0] };
  delete A.R1; Object.assign(A, { Cr1: [.6, -1.3, 0], Cr2: [2, -1.2, .4], Cr3: [3, -2.2, 0], Cr4: [4.4, -2, .4], Sr: [5.5, -3.2, 0], Or: [6.8, -2.6, .5], Cr5: [5, -4.6, -.9], Ow: [-3.3, 4.4, 2.6], Hw1: [-3.8, 5.1, 2.9], Hw2: [-2.4, 4.4, 2.9] });
  const B = [...ringB(''), ['C2', 'O2'], ['C3', 'O3'], ['C4', 'O4'], ['C5', 'C6'], ['C6', 'O6'], ['C1', 'Sg'], ['Sg', 'Cx'], ['Cx', 'Nx', 2], ['Nx', 'Oa'], ['Oa', 'Sa'], ['Sa', 'Ob', 2], ['Sa', 'Oc', 2], ['Sa', 'Od'], ['Cx', 'Cr1'], ['Cr1', 'Cr2'], ['Cr2', 'Cr3'], ['Cr3', 'Cr4'], ['Cr4', 'Sr'], ['Sr', 'Or', 2], ['Sr', 'Cr5'], ['Ow', 'Hw1'], ['Ow', 'Hw2']];
  return reaction({ atoms: A, bonds: B, fillH: true, noH: ['Od', 'Ow'], stages: [
    { ops: [['cut', 'C1', 'Sg'], ['cut', 'Ow', 'Hw2'], ['join', 'C1', 'Ow'], ['join', 'Sg', 'Hw2']], move: { C1: [-1.8, -.4, -.5], Sg: [1.2, .2, 0] } },
    { ops: [['cut', 'Cx', 'Cr1'], ['join', 'Nx', 'Cr1'], ['cut', 'Nx', 'Oa'], ['cut', 'Sg', 'Hw2'], ['join', 'Oa', 'Hw2'], ['order', 'Cx', 'Sg', 2]], move: { Sa: [2.4, 2.4, -.5], C1: [-.6, 0, 0] } }] });
}
function maillard() {
  const A = { O1: [-1.2, 1.7, 0], C1: [-1.4, .5, 0] }, B = [['O1', 'C1', 2]];
  for (let i = 2; i < 7; i++) { A['C' + i] = [-1.4 - (i - 1) * 1.3, i % 2 ? .5 : -.3, 0]; A['O' + i] = [-1.4 - (i - 1) * 1.3, i % 2 ? 1.9 : -1.7, i % 2 ? .4 : -.4]; B.push(['C' + (i - 1), 'C' + i], ['C' + i, 'O' + i]); }
  Object.assign(A, { N1: [2.6, .3, 0], Ca: [3.9, -.3, 0], Cb: [5, .7, 0], Ob: [4.9, 1.9, 0], Oh: [6.2, .1, 0], Cs: [4.2, -1.6, .7], Cs2: [5.5, -2.2, .4], Osd: [5.7, -3.4, .2], Nsd: [6.5, -1.4, .2] });
  B.push(['N1', 'Ca'], ['Ca', 'Cb'], ['Cb', 'Ob', 2], ['Cb', 'Oh'], ['Ca', 'Cs'], ['Cs', 'Cs2'], ['Cs2', 'Osd', 2], ['Cs2', 'Nsd']);
  return reaction({ atoms: A, bonds: B, fillH: true, stages: [
    { ops: [['order', 'C1', 'O1', 1], ['join', 'C1', 'N1'], ['cut', 'N1', 'H:N11'], ['join', 'O1', 'H:N11']] },
    { ops: [['cut', 'C1', 'O1'], ['cut', 'N1', 'H:N12'], ['join', 'O1', 'H:N12'], ['order', 'C1', 'N1', 2]], move: { O1: [.6, 3.6, 1] } },
    { ops: [['order', 'C1', 'N1', 1], ['cut', 'C2', 'H:C21'], ['join', 'C1', 'H:C21'], ['cut', 'O2', 'H:O21'], ['join', 'N1', 'H:O21'], ['order', 'C2', 'O2', 2]], move: { O1: [.8, 1, .4] } }] });
}
function charring() {
  const A = {}, B = [];
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 5; Object.assign(A, ring6('_' + i, x, 0)); B.push(...ringB('_' + i)); const s = i % 2 ? 1 : -1;
    Object.assign(A, { ['O2_' + i]: [x + 1.3, -2.7 * s, .4], ['O3_' + i]: [x - 1.2, -2.7 * s, -.4], ['C6_' + i]: [x - 1, 2.6 * s, .4], ['O6_' + i]: [x, 3.6 * s, 0], ['O4_' + i]: [x - 2.5, 0, 0] });
    B.push(['C2_' + i, 'O2_' + i], ['C3_' + i, 'O3_' + i], ['C5_' + i, 'C6_' + i], ['C6_' + i, 'O6_' + i], ['C4_' + i, 'O4_' + i]); if (i) B.push(['C1_' + (i - 1), 'O4_' + i]);
  }
  A.O1_3 = [10.2, 0, 0]; B.push(['C1_3', 'O1_3']);
  const lat = []; for (const [hx, hy] of [[0, 0], ...[0, 1, 2, 3, 4, 5].map(k => [2.46 * Math.cos(k * Math.PI / 3), 2.46 * Math.sin(k * Math.PI / 3)])]) for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3, x = hx + 1.42 * Math.cos(a), y = hy + 1.42 * Math.sin(a); if (!lat.some(p => Math.hypot(p[0] - x, p[1] - y) < .3)) lat.push([x, y]); }
  return reaction({ atoms: A, bonds: B, fillH: true, stages: [{ set(at, bonds) {
    bonds.length = 0; const C = at.map((a, i) => i).filter(i => at[i].e === 'C').sort((a, b) => at[a].p.x - at[b].p.x), L = lat.slice().sort((a, b) => a[0] - b[0]);
    const H = at.map((a, i) => i).filter(i => at[i].e === 'H'), old = at.map(a => a.p.clone());
    C.forEach((c, k) => at[c].p.set(L[k][0] * 1.35, L[k][1] * 1.35, 0));
    for (let a = 0; a < 24; a++) for (let b = a + 1; b < 24; b++) if (Math.hypot(L[a][0] - L[b][0], L[a][1] - L[b][1]) < 1.6) bonds.push({ a: C[a], b: C[b], o: 1 });
    // double bonds: greedy Kekule pattern
    const used = new Set(), adj = C.map((_, a) => C.map((__, b) => b).filter(b => bonds.some(x => (x.a === C[a] && x.b === C[b]) || (x.a === C[b] && x.b === C[a]))));
    const match = () => { let i = -1, best = 9; for (let a = 0; a < 24; a++) if (!used.has(a)) { const f = adj[a].filter(b => !used.has(b)).length; if (f < best) { best = f; i = a; } } if (i < 0) return true; for (const b of adj[i]) if (!used.has(b)) { used.add(i).add(b); const e = bonds.find(x => (x.a === C[i] && x.b === C[b]) || (x.a === C[b] && x.b === C[i])); e.o = 2; if (match()) return true; e.o = 1; used.delete(i); used.delete(b); } return false; }; match();
    at.forEach((o, i) => { if (o.e !== 'O') return;
      const d = old[i].clone(); d.x *= .8; d.y = (d.y || .1) * 1.4; d.z = (rnd() - .5) * 7; if (d.length() < 6.8) d.setLength(6.8 + rnd() * 3.5); o.p.copy(d);
      for (let k = 0; k < 2; k++) { H.sort((a, b) => old[a].distanceTo(old[i]) - old[b].distanceTo(old[i])); const h = H.shift(); const a = rnd() * 6; at[h].p.copy(d).add(new V(Math.cos(a + k * 1.83), Math.sin(a + k * 1.83), .2).multiplyScalar(.98)); bonds.push({ a: i, b: h, o: 1 }); } });
  } }] });
}

/* ---------- drawing ---------- */
export class MolView {
  constructor(max = 420) {
    this.group = new THREE.Group(); this.max = max;
    const m = () => new THREE.MeshPhysicalMaterial({ roughness: .28, clearcoat: .8, clearcoatRoughness: .2, envMapIntensity: .9 });
    this.balls = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 28, 20), m(), max);
    const cy = new THREE.CylinderGeometry(1, 1, 1, 14, 1, true); cy.translate(0, .5, 0); cy.rotateX(Math.PI / 2);
    this.sticks = new THREE.InstancedMesh(cy, m(), max * 5);
    this.dots = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshBasicMaterial(), 1400);
    for (const x of [this.balls, this.sticks, this.dots]) { x.frustumCulled = false; x.instanceMatrix.setUsage(THREE.DynamicDrawUsage); x.setColorAt(0, new THREE.Color(1, 1, 1)); this.group.add(x); }
    this.balls.castShadow = this.sticks.castShadow = this.balls.receiveShadow = this.sticks.receiveShadow = true;
    this.col = {}; for (const k in EL) this.col[k] = new THREE.Color(EL[k].c);
    this.o = new THREE.Object3D(); this.c = new THREE.Color(); this.begin();
  }
  begin() { this.nb = this.ns = this.nd = 0; }
  ball(p, r, c) { if (this.nb >= this.max) return; this.o.position.copy(p); this.o.quaternion.identity(); this.o.scale.setScalar(r); this.o.updateMatrix(); this.balls.setMatrixAt(this.nb, this.o.matrix); this.balls.setColorAt(this.nb++, c); }
  dot(p, r, c) { if (this.nd >= 1400) return; this.o.position.copy(p); this.o.quaternion.identity(); this.o.scale.setScalar(r); this.o.updateMatrix(); this.dots.setMatrixAt(this.nd, this.o.matrix); this.dots.setColorAt(this.nd++, c); }
  half(a, b, r, c, glow) {
    if (this.ns >= this.max * 5) return; const o = this.o; o.position.copy(a); o.lookAt(b); o.scale.set(r, r, a.distanceTo(b)); o.updateMatrix(); this.sticks.setMatrixAt(this.ns, o.matrix);
    this.c.copy(c); if (glow > .01) this.c.lerp(MolView.hot, glow); this.sticks.setColorAt(this.ns++, this.c);
  }
  bond(a, b, ca, cb, o, w, glow, side) {
    const mid = this._m || (this._m = new V()), off = this._f || (this._f = new V()), p = this._p || (this._p = new V()), q = this._q || (this._q = new V());
    const n = o > 1 ? 2 : 1, r = (n > 1 ? .085 : .13) * w;
    off.subVectors(b, a).cross(side).normalize().multiplyScalar(.15);
    for (let k = 0; k < n; k++) { const s = n > 1 ? (k ? 1 : -1) : 0; p.copy(a).addScaledVector(off, s); q.copy(b).addScaledVector(off, s); mid.addVectors(p, q).multiplyScalar(.5); this.half(p, mid, r, ca, glow); this.half(q, mid, r, cb, glow); }
  }
  end() { for (const [m, n] of [[this.balls, this.nb], [this.sticks, this.ns], [this.dots, this.nd]]) { m.count = n; m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; } }
}
MolView.hot = new THREE.Color(6, 3.6, .8);

class Reaction {
  constructor(make, scale, opt = {}) { this.make = make; this.scale = scale; this.opt = opt; }
  init() { if (this.r) return; this.r = this.make(); this.pos = this.r.at.map(() => new V()); this.ph = this.r.at.map(() => [rnd() * 6, rnd() * 6, rnd() * 6, rnd()]); this.side = new V(0, 0, 1); }
  draw(v, p, heat, t) {
    this.init(); const { at, stages, bonds } = this.r, S = stages.length - 1, x = Math.min(p * S, S - 1e-6), k = Math.floor(x), u = x - k, amp = .03 + .1 * heat, spread = this.opt.spread || 0;
    at.forEach((a, i) => { const h = this.ph[i], d = spread * h[3], m = sm(.15 + d * .3, .7 + d * .3, u); this.pos[i].lerpVectors(stages[k].p[i], stages[k + 1].p[i], m);
      if (spread) this.pos[i].z += Math.sin(m * Math.PI) * 2 * (h[3] - .5);
      const f = 5 + 5 * h[3]; this.pos[i].x += amp * Math.sin(t * f + h[0]); this.pos[i].y += amp * Math.sin(t * f * 1.1 + h[1]); this.pos[i].z += amp * Math.sin(t * f * .9 + h[2]); });
    at.forEach((a, i) => v.ball(this.pos[i], EL[a.e].r, v.col[a.e]));
    bonds.forEach((b, j) => { const o0 = b.o[k], o1 = b.o[k + 1], d = spread * ((j * .618) % 1) * .3; let w, g = 0, o;
      if (o0 && o1) { w = 1; o = u < .5 ? o0 : o1; if (o0 !== o1) g = Math.max(0, 1 - Math.abs(u - .5) * 5); }
      else if (o0) { w = 1 - sm(.12 + d, .42 + d, u); o = o0; g = sm(.02 + d, .15 + d, u) * .9; }
      else if (o1) { w = sm(.5 + d, .72 + d, u); o = o1; g = w ? 1 - sm(.7 + d, .95 + d, u) : 0; } else return;
      if (w < .02) return; const A = this.pos[b.a], B = this.pos[b.b]; if (A.distanceTo(B) > 2.9) return;
      v.bond(A, B, v.col[at[b.a].e], v.col[at[b.b].e], o, w, g, this.side); });
  }
  where(n) { return this.pos[this.r.ix[n]]; }
}

/* Water: a small Lennard-Jones simulation with hydrogens that seek a neighbouring oxygen. */
class Water {
  constructor() { this.scale = .17; const n = this.n = 105; this.p = []; this.v = []; this.h = []; this.home = [];
    const L = []; const a = 4.5, c = 7.35; for (let i = -5; i < 6; i++) for (let j = -5; j < 6; j++) for (let k = -2; k < 3; k++) for (const [bx, by, bz] of [[0, 0, 0], [0, 0, .375], [1 / 3, 1 / 3, .5], [1 / 3, 1 / 3, .875]]) { const u = i + bx, w = j + by; L.push(new V(a * (u + w * .5), (k + bz) * c, a * w * .866)); }
    L.sort((x, y) => x.length() - y.length()); this.home = L.slice(0, n);
    for (let i = 0; i < n; i++) { this.p.push(this.home[i].clone().multiplyScalar(.98).add(new V(rnd() - .5, rnd() - .5, rnd() - .5))); this.v.push(new V()); this.h.push([new V(rnd() - .5, rnd() - .5, rnd() - .5).normalize(), new V(rnd() - .5, rnd() - .5, rnd() - .5).normalize()]); }
    this.f = this.p.map(() => new V()); this.gas = 0; this.links = 0; }
  init() {}
  draw(v, p, heat, t, dt, env) {
    const { p: P, v: Q, f: F, n, h } = this, d = new V(), ice = env.ice; this.gas += ((env.gas) - this.gas) * Math.min(1, dt * 1.2);
    const Ts = ice > .3 ? .05 : .35 + .5 * heat + this.gas * 5, Rw = (9.6 - env.squeeze * 1.6) + this.gas * 8, s = 2.75 - env.squeeze * .2, sub = 2, h0 = Math.min(dt, .033) * 1.7 / sub;
    for (let q = 0; q < sub; q++) {
      F.forEach(f => f.set(0, 0, 0));
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { d.subVectors(P[j], P[i]); const r2 = d.lengthSq(); if (r2 > 42) continue; const r = Math.sqrt(r2), x = Math.min(1.25, s / r), x6 = x ** 6; const f = (1 - this.gas * .85) * 9 * x6 * (1 - x6) + (r < s ? -14 * (s - r) : 0); d.multiplyScalar(f / r); F[i].add(d); F[j].sub(d); }
      for (let i = 0; i < n; i++) { const k = P[i].length(); if (k > Rw) F[i].addScaledVector(P[i], -6 * (k - Rw) / k); if (ice > .3) { d.subVectors(this.home[i], P[i]); F[i].addScaledVector(d, 9 * ice); }
        const g = Math.exp(-(ice > .3 ? 4 : 1.2) * h0), z = Math.sqrt(Ts * (1 - g * g)) * 1.9; Q[i].addScaledVector(F[i], h0).multiplyScalar(g); Q[i].x += z * gauss(); Q[i].y += z * gauss(); Q[i].z += z * gauss(); if (Q[i].length() > 14) Q[i].setLength(14); P[i].addScaledVector(Q[i], h0); }
    }
    // sublimation: molecules at the edge of the ice leave one by one, without melting first
    if (env.sub) for (let i = n - 14; i < n; i++) { const k = (t * .16 + (i * .618) % 1) % 1; P[i].copy(this.home[i]).multiplyScalar(1 + k * k * 1.5); Q[i].set(0, 0, 0); }
    const taken = new Uint8Array(n); this.links = 0; const cO = v.col.O, cH = v.col.H, a = new V(), dc = Water.dc;
    for (let i = 0; i < n; i++) { const near = []; for (let j = 0; j < n; j++) if (j !== i) { const r = P[i].distanceTo(P[j]); if (r < 3.9) near.push([r, j]); } near.sort((x, y) => x[0] - y[0]); const used = [];
      for (let k = 0; k < 2; k++) { const H = h[i][k]; let best = null, bs = -.2; for (const [r, j] of near.slice(0, 5)) { if (used.includes(j) || taken[j] > 1) continue; d.subVectors(P[j], P[i]).normalize(); const sc = d.dot(H) - r * .1; if (sc + .35 > bs) { bs = sc + .35; best = j; } }
        if (best !== null) { used.push(best); taken[best]++; d.subVectors(P[best], P[i]).normalize(); H.lerp(d, Math.min(1, dt * 7)); }
        H.x += gauss() * heat * .12; H.y += gauss() * heat * .12; H.z += gauss() * heat * .12; H.normalize(); used[k] = best; }
      const [A, B] = h[i], dot = A.dot(B); if (dot > -.1 || dot < -.4) { const e = (dot + .25) * .5; d.copy(A); A.addScaledVector(B, -e).normalize(); B.addScaledVector(d, -e).normalize(); }
      v.ball(P[i], .62, cO);
      for (let k = 0; k < 2; k++) { a.copy(P[i]).addScaledVector(h[i][k], 1); v.ball(a, .4, cH); v.bond(P[i], a, cO, cH, 1, 1.2, 0, Water.z); const j = used[k]; if (j != null) { d.subVectors(P[j], a); const l = d.length(); if (l < 2.5 && l > .8) { this.links++; for (let q = 1; q < 6; q++) v.dot(a.clone().addScaledVector(d, q / 6), .1, dc); } } } }
  }
  where() { return this.p[0]; }
}
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) * 1.4; Water.z = new V(0, .3, 1); Water.dc = new THREE.Color(.75, 1.5, 1.9);

/* Myrosinase: a (beta/alpha)8 barrel drawn as a ribbon that melts into a loose chain. */
class Enzyme {
  constructor() { this.scale = .185; }
  init() {
    if (this.mesh) return; const F = [], K = [];
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, b = a + .39, at = (r, y, g) => new V(r * Math.cos(g), y, r * Math.sin(g));
      for (let j = 0; j < 7; j++) { F.push(at(3.1, -4 + j * 1.33, a + (j - 3) * .1)); K.push(1); }
      for (let j = 1; j < 4; j++) { const q = j / 4; F.push(at(3.1 + 3.6 * q, 4 + Math.sin(q * Math.PI) * 1.8, a + .3 + (b - a) * q * .3)); K.push(0); }
      const c = at(6.9, 0, b), ux = at(1, 0, b), uz = at(1, 0, b + Math.PI / 2);
      for (let j = 0; j < 22; j++) { const g = j * 1.15; F.push(c.clone().addScaledVector(ux, 1.25 * Math.cos(g)).addScaledVector(uz, 1.25 * Math.sin(g)).add(new V(0, 4.2 - j * .4, 0))); K.push(2); }
      for (let j = 1; j < 4; j++) { const q = j / 4; F.push(at(6.7 - 3.4 * q, -4.4 - Math.sin(q * Math.PI) * 1.6, b + .39 * q)); K.push(0); } }
    const n = this.n = F.length; this.F = F; this.K = K; this.U = []; let p = new V(-10, 5, 0), d = new V(1, 0, 0);
    for (let i = 0; i < n; i++) { d.add(new V(rnd() - .5, rnd() - .5, rnd() - .5).multiplyScalar(1.1)).addScaledVector(p, -.014).normalize(); p = p.clone().addScaledVector(d, 1.05); this.U.push(p); }
    const m = new V(); this.U.forEach(u => m.add(u)); m.divideScalar(n); this.U.forEach(u => u.sub(m).multiplyScalar(.68));
    this.sub = 3; this.rad = 10; const N = this.N = (n - 1) * this.sub + 1, g = new THREE.BufferGeometry(); this.pa = new Float32Array(N * this.rad * 3); this.na = new Float32Array(N * this.rad * 3); const ca = new Float32Array(N * this.rad * 3), id = [];
    const C = [new THREE.Color('#d9c98a'), new THREE.Color('#f03a22'), new THREE.Color('#0f9a86')];
    for (let i = 0; i < N; i++) { const c = C[K[Math.min(n - 1, Math.round(i / this.sub))]]; for (let j = 0; j < this.rad; j++) { ca.set([c.r, c.g, c.b], (i * this.rad + j) * 3); if (i < N - 1) { const a = i * this.rad + j, b = i * this.rad + (j + 1) % this.rad; id.push(a, b, a + this.rad, b, b + this.rad, a + this.rad); } } }
    g.setAttribute('position', new THREE.BufferAttribute(this.pa, 3)); g.setAttribute('normal', new THREE.BufferAttribute(this.na, 3)); g.setAttribute('color', new THREE.BufferAttribute(ca, 3)); g.setIndex(id);
    this.mesh = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .5, clearcoat: .25, envMapIntensity: .5, side: THREE.DoubleSide })); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.q = F.map(() => new V()); this.ph = F.map(() => rnd() * 6);
  }
  draw(v, p, heat, t) {
    this.init(); if (this.mesh.parent !== v.group) v.group.add(this.mesh); this.mesh.visible = true; const { q, F, U, n } = this, amp = .05 + heat * .22 + p * .25;
    for (let i = 0; i < n; i++) { const s = Math.abs(i / n - .5) * 2, w = sm((1 - s) * .55, (1 - s) * .55 + .45, p); q[i].lerpVectors(F[i], U[i], w); const h = this.ph[i >> 3] + i * .3; q[i].x += amp * Math.sin(t * 3 + h); q[i].y += amp * Math.sin(t * 2.6 + h * 1.3); q[i].z += amp * Math.sin(t * 2.2 + h * .7); }
    const P = new V(), T = new V(), N = new V(0, 1, .2), B = new V(), a = new V(), cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3), last = new V();
    for (let i = 0; i < this.N; i++) { const k = Math.min(n - 2, Math.floor(i / this.sub)), f = i / this.sub - k, A = q[Math.max(0, k - 1)], b = q[k], c = q[k + 1], d = q[Math.min(n - 1, k + 2)];
      P.set(cr(A.x, b.x, c.x, d.x, f), cr(A.y, b.y, c.y, d.y, f), cr(A.z, b.z, c.z, d.z, f)); if (i) T.subVectors(P, last).normalize(); else T.subVectors(c, b).normalize(); last.copy(P);
      N.addScaledVector(T, -N.dot(T)); if (N.lengthSq() < 1e-4) N.set(T.y, T.z, T.x); N.normalize(); B.crossVectors(T, N);
      const K = this.K[k], fold = 1 - sm(.1, .7, p), W = .3 + (K ? .55 : 0) * fold, H = .3 - (K ? .12 : 0) * fold;
      // flat strands face the barrel axis
      if (K && fold > .1) { a.set(P.x, 0, P.z).normalize(); if (K === 2) a.set(P.x, 0, P.z).sub(new V(6.9 * Math.cos((Math.floor(k / 35) / 8) * 6.283 + .39), 0, 6.9 * Math.sin((Math.floor(k / 35) / 8) * 6.283 + .39))).normalize(); a.addScaledVector(T, -a.dot(T)); if (a.lengthSq() > .01) { a.normalize(); if (a.dot(N) < 0) a.negate(); N.lerp(a, .3 * fold).normalize(); B.crossVectors(T, N); } }
      for (let j = 0; j < this.rad; j++) { const g = j / this.rad * 6.2832, x = Math.cos(g), y = Math.sin(g), o = (i * this.rad + j) * 3; for (let e = 0; e < 3; e++) { const nn = N.getComponent(e), bb = B.getComponent(e); this.pa[o + e] = P.getComponent(e) + nn * H * y + bb * W * x; this.na[o + e] = nn * y / H * .3 + bb * x / W * .3; } } }
    const g = this.mesh.geometry; g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
  }
  where(n) { return n === 'mid' ? new V(0, 3.4, 0) : this.q[+n]; }
}

export const MOLS = {
  water: { tab: 'Water', view: new Water() },
  chl: { tab: 'Chlorophyll', view: new Reaction(chlorophyll, .205) },
  pect: { tab: 'Pectin', view: new Reaction(pectin, .2) },
  sulf: { tab: 'Sulforaphane', view: new Reaction(sulfo, .28) },
  enz: { tab: 'Enzyme', view: new Enzyme() },
  mail: { tab: 'Browning', view: new Reaction(maillard, .29) },
  char: { tab: 'Charring', view: new Reaction(charring, .21, { spread: 1 }) }
};
