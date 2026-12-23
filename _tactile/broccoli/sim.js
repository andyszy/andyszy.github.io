// Cooking model. Two thermal nodes (outside, middle) plus first-order kinetics.
// Rates are rounded from food-science literature and tuned for plausibility, not for lab use.
const R = 8.314, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const arr = (k, Tref, Ea, T) => k * Math.exp(-Ea * 1000 / R * (1 / (T + 273.15) - 1 / (Tref + 273.15)));
const dec = (k, x) => x * Math.exp(-k);
const sig = x => 1 / (1 + Math.exp(-x));

// Boiling (or sublimation) point of water in C at a pressure in atmospheres.
export function boil(P) {
  if (P >= 1) return Math.min(374, 1 / (1 / 373.15 - R * Math.log(P) / 40660) - 273.15);
  const l = Math.log(P * 1013.25 / 6.112);
  return 243.12 * l / (17.62 - l) + 0.75 * P;
}
const psat = T => 6.112 * Math.exp(17.62 * T / (243.12 + T)) / 1013.25;

export const TECH = {
  air:   { name: 'Hot air',       min: 20,  max: 280,  def: 210, h: .013, P: 1 },
  water: { name: 'Hot water',     min: 30,  max: 100,  def: 100, h: .1,   P: 1 },
  steam: { name: 'Steam',         min: 70,  max: 180,  def: 100, h: .11,  P: 1 },
  oil:   { name: 'Hot oil',       min: 90,  max: 220,  def: 180, h: .075, P: 1 },
  fire:  { name: 'Fire',          min: 350, max: 1100, def: 700, h: .02,  P: 1 },
  ln2:   { name: 'Liquid nitrogen', min: -196, max: -196, def: -196, h: .022, P: 1 },
  cold:  { name: 'Home freezer',  min: -30, max: -5,  def: -18, h: .0009, P: 1 },
  high:  { name: 'High pressure', min: 5,   max: 135,  def: 120, h: .09,  P: 2,   p: [1.2, 6000] },
  low:   { name: 'Low pressure',  min: -40, max: 100,  def: 45,  h: .02,  P: .03, p: [.0008, .9] }
};

export const fresh = () => ({ t: 0, Ts: 20, Tc: 20, ms: 1, mc: 1, air: 1, mem: 1, pect: 1, chl: 1, myro: 1, esp: 1,
  gr: 1, sf: 0, vitc: 1, wax: 1, mail: 0, char: 0, ice: 0, is: 0, ic: 0, fz: 0, gz: 0, crack: 0, shr: 0, film: 0, boiling: 0 });
export const water = s => s.ms * .55 + s.mc * .45;
// 0 = many tiny crystals (frozen fast), 1 = few big ones (frozen slowly)
export const grain = s => s.fz ? s.gz / s.fz : 0;

export const mediumT = (tech, T, P) => tech === 'water' ? Math.min(T, 100) : tech === 'high' ? Math.min(T, boil(P)) : T;

export function step(s, tech, T, P, dt) {
  const K = TECH[tech], Tb = boil(P), Tm = mediumT(tech, T, P), wet = tech === 'water' || tech === 'high' || (tech === 'steam' && T <= 101);
  // heat in, and conduction to the middle
  const dry = 1 - s.ms, w0 = water(s); let h = K.h * (1 - .35 * Math.max(0, dry)), flux = 0;
  if (tech === 'air' && T < 60) h = TECH.cold.h * 1.2; // still room air, no fan; a little dew on the cold floret adds heat
  if (tech === 'low' && P < .01) h *= .028; // hardly any gas left to carry heat, so freeze-drying takes about a day
  // a blanket of gas insulates warm broccoli in liquid nitrogen until the surface is below about -150 C
  if (tech === 'ln2') h *= 1 + 5 * clamp((-135 - s.Ts) / 25);
  flux = (Tm - s.Ts) * (1 - Math.exp(-h * dt)); s.Ts += flux;
  const q = (s.Ts - s.Tc) * (1 - Math.exp(-.014 * dt));
  s.Ts -= q * .45; s.Tc += q * .55;
  // freezing gives out heat and melting takes it in, so the temperature stalls until all the water has changed
  let melt = 0;
  for (const [a, i, m, w] of [['Ts', 'is', 'ms', .55], ['Tc', 'ic', 'mc', .45]]) {
    const L = 75 * Math.max(.03, s[m]);
    if (s[a] < -1.5 && s[i] < 1) {
      const d = Math.min((-1.5 - s[a]) / L, 1 - s[i]), g = clamp((-1.3 - Math.log10(d / dt + 1e-9)) / 1.7);
      s[i] += d; s[a] += d * L; s.fz += d * w; s.gz += d * w * g; s.mem *= Math.exp(-d * w * (.9 + 1.4 * g));
      if (a === 'Tc' && s.Ts < -70) s.crack = clamp(s.crack + d * 1.2);
    } else if (s[a] > -1.5 && s[i] > 0) { const d = Math.min((s[a] + 1.5) / L, s[i]); s[i] -= d; s[a] -= d * L; melt += d * w; }
  }
  // boiling holds wet tissue at the boiling point until the water has gone
  s.boiling = 0;
  for (const [a, m, cap] of [['Ts', 'ms', 564], ['Tc', 'mc', 900]]) {
    const over = s[a] - Tb;
    if (over > 0 && s[m] > 0) {
      const g = over * clamp(s[m] * 4) * (tech === 'low' ? 1 - Math.exp(-(P < .01 ? .02 : .15) * dt) : 1);
      s[a] -= g;
      if (!wet) s[m] = Math.max(0, s[m] - g / cap);
      if (a === 'Ts') s.boiling = clamp(g / dt / 1.5);
    }
  }
  if (tech === 'ln2') s.boiling = clamp(-flux / dt / 5);
  if (tech === 'air') s.ms = Math.max(0, s.ms - 1.2e-4 * Math.min(1, psat(s.Ts)) * dt * (T < 60 ? .5 : 3));
  const mv = (s.mc - s.ms) * 6e-4 * dt * (1 - Math.max(s.is, s.ic)); s.ms += mv; s.mc -= mv * .5;
  // food tables put boiled, drained broccoli at about 111% of its raw weight
  if (wet) { const full = tech === 'steam' ? 1.02 : 1 + .13 * (1 - s.mem); s.ms += (full - s.ms) * .01 * dt; s.mc += (full - s.mc) * .004 * dt; }

  // water that leaves as liquid lets the tissue shrink; ice that turns straight to vapour leaves its holes behind
  s.shr += Math.max(0, w0 - water(s)) * (1 - (s.is + s.ic) / 2);

  // liquid on the surface: a bath soaks it, steam condenses on it while it is cooler than the steam, dry heat clears it
  if (tech === 'water' || tech === 'high' || tech === 'oil') s.film += (1 - s.film) * Math.min(1, .5 * dt);
  else if (tech === 'steam' && T <= 105) s.film += (1 - s.film) * .05 * clamp((Tb + 6 - s.Ts) / 35) * dt;
  else s.film = dec(.02 * clamp((s.Ts - 25) / 60) * dt, s.film);
  const Ta = s.Ts * .55 + s.Tc * .45, aq = clamp((s.ms * (1 - s.is) + s.mc * (1 - s.ic)) * .7), min = dt / 60;
  s.ice = s.is * clamp(s.ms * 5);
  const squeeze = P > 500 ? .02 * (P / 3000) ** 2 : 0;
  s.air = dec((.05 * sig((Ta - 62) / 3) + (P < .3 && s.is < .5 ? .03 : 0) + squeeze) * dt + melt * 1.3, s.air);
  s.mem = dec((.035 * sig((Ta - 61) / 2.5) + squeeze + (P < .2 && s.boiling > .05 ? .006 : 0)) * dt, s.mem);
  s.wax = dec((.05 * sig((s.Ts - 69) / 2.5) + (tech === 'oil' ? .03 : 0)) * dt, s.wax);
  s.chl = dec(arr(.075, 100, 70, Ta) * min * (.25 + .75 * aq), s.chl);
  s.pect = dec(arr(.11, 100, 105, Ta) * min * (.15 + .85 * aq), s.pect);
  const kp = P > 2500 ? .15 * Math.exp((P - 4500) / 700) : 0;
  s.esp = dec((arr(.5, 55, 190, Math.min(Ta, 110)) + kp * 2) * min, s.esp);
  s.myro = dec((arr(.35, 66, 210, Math.min(Ta, 110)) + kp) * min, s.myro);
  const hyd = s.gr * (1 - Math.exp(-.8 * s.myro * (1 - s.mem) * aq * Math.min(2.5, 2 ** ((Math.min(Ta, 60) - 25) / 15)) * min));
  s.gr -= hyd; s.sf = dec(arr(.02, 100, 75, Math.min(s.Ts, 400)) * min + (tech === 'water' ? .02 * (1 - s.mem) * min : 0), s.sf + hyd * (1 - .8 * s.esp));
  s.vitc = dec((arr(.045, 100, 55, Ta) + (tech === 'water' ? .06 * (1 - s.mem) : 0)) * min, s.vitc);
  const d2 = clamp(1 - s.ms * 1.15) ** 1.5, Tq = Math.min(s.Ts, 600);
  s.mail = 1 - dec(arr(.0045, 150, 85, Math.min(Tq, 330)) * d2 * dt, 1 - s.mail);
  s.char = 1 - dec(arr(.012, 270, 95, Tq) * d2 * dt, 1 - s.char);
  s.t += dt;
  return s;
}

export function verdict(s) {
  if (s.char > .55) return 'Charcoal';
  if (s.char > .2) return 'Charred, smoky, bitter at the tips';
  const porous = 1 - water(s) > .15 && s.shr / (1 - water(s)) < .45;
  if (porous && water(s) < .12) return 'Freeze-dried: light, crisp and still green';
  if (porous && s.is + s.ic > .5) return 'Frozen, and drying from the outside in';
  if (s.ms < .2 && s.mc < .35 && s.mail < .2) return s.chl > .7 ? 'Dried and brittle, still green' : 'Leathery and dry';
  if (s.mail > .5) return 'Deeply browned and nutty';
  if (s.mail > .15) return 'Toasted, sweet, crisp edges';
  if (s.Ts < -60 && s.Tc < -20) return 'Frozen hard enough to shatter';
  if (s.ice > .3) return s.ic > .9 ? 'Frozen solid' : 'Frozen shell, soft middle';
  if (s.fz > .5 && s.Ts < 45 && s.ic >= .1) return 'Thawing, still icy in the middle';
  if (s.fz > .5 && s.Ts < 45) return 'Thawed: limp and weepy';
  if (s.chl < .45 && s.pect < .45) return 'Grey-green mush';
  if (s.chl < .62) return 'Soft and turning olive';
  if (s.pect < .55) return 'Very tender';
  if (s.air < .35 && s.Tc > 68) return 'Crisp-tender and vivid green';
  if (s.air < .4 && s.Ts > 88) return 'Bright outside, raw in the middle';
  if (s.mem < .5) return 'Leaky and limp, barely cooked';
  if (s.Ts > 40) return 'Warm and raw inside';
  return 'Raw, crunchy, dusty green';
}
export { clamp };
