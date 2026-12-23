import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { TECH, fresh, step, boil, mediumT, verdict, clamp, water, grain } from './sim.js';
import { build, U } from './scenes.js';
import { MOLS, EL } from './mol.js';

const $ = i => document.getElementById(i), pause = () => new Promise(r => setTimeout(r, 20)), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const sm = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };

/* ---------- words ---------- */
const LV = [['Floret', '10 cm'], ['Buds', '3 mm'], ['Skin', '0.1 mm'], ['Cells', '0.05 mm'], ['Molecules', '1 nanometre']];
const LOOK = { air: ['#a94f33', '#ffb070'], water: ['#0e6f80', '#7fe6ff'], steam: ['#5f8a94', '#e9fbff'], oil: ['#a8700f', '#ffd76a'], fire: ['#4a130c', '#ff7a2a'], ln2: ['#2a6590', '#d2f1ff'], cold: ['#3a6079', '#e3f2ff'], high: ['#57469a', '#c9b6ff'], low: ['#252347', '#aab4ff'], plate: ['#3f6673', '#f4fbff'] };
const ICON = {
  air: '<path d="M3 9h14a4 4 0 1 0-4-4M3 15h20a4 4 0 1 1-4 4M3 21h9a3 3 0 1 1-3 3"/>', water: '<path d="M4 11h20v9a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM1 11h26M10 6c0-2 2-2 2-4M16 6c0-2 2-2 2-4"/>',
  steam: '<path d="M4 20h20l-2 5H6zM8 16c-3-4 3-5 0-10M14 16c-3-4 3-5 0-10M20 16c-3-4 3-5 0-10"/>', oil: '<path d="M14 2c5 7 8 11 8 15a8 8 0 0 1-16 0c0-4 3-8 8-15zM10 17a4 4 0 0 0 4 4"/>',
  fire: '<path d="M14 26c-5 0-8-3-8-8 0-6 6-8 6-15 5 3 6 7 6 9 1-1 2-2 2-4 2 3 3 6 3 9 0 6-4 9-9 9zM14 26c-2 0-4-2-4-4s2-3 3-5c2 1 5 3 5 5s-2 4-4 4z"/>',
  ln2: '<path d="M14 2v24M3.6 8l20.8 12M24.4 8L3.6 20M10.500 4l3.500 3 3.500-3M10.500 24l3.500-3 3.500 3"/>',
  cold: '<path d="M6 2h16v24H6zM6 10h16M10 5v2M10 13v5"/>',
  high: '<path d="M14 2v7M11 6l3 3 3-3M14 26v-7M11 22l3-3 3 3M2 14h7M6 11l3 3-3 3M26 14h-7M22 11l-3 3 3 3"/>', low: '<path d="M14 9V2M11 5l3-3 3 3M14 19v7M11 23l3 3 3-3M9 14H2M5 11l-3 3 3 3M19 14h7M23 11l3 3-3 3"/>' };
const RECIPES = [
  ['Crisp steamed, 4 min', 'steam', 100, 1, 240], ['Blanched then stopped, 2 min', 'water', 100, 1, 120], ['School cafeteria, 25 min boil', 'water', 100, 1, 1500], ['Low and slow, 60 °C water', 'water', 60, 1, 900],
  ['Air fryer, 14 min', 'air', 210, 1, 840], ['Tempura heat, 3 min', 'oil', 180, 1, 200], ['Campfire, 2 min', 'fire', 650, 1, 120], ['Pressure cooker, 7 min', 'high', 120, 2, 420], ['Squeezed cold at 6,000 atm', 'high', 15, 6000, 300], ['Dipped in liquid nitrogen, 5 min', 'ln2', -196, 1, 300], ['Frozen fast, then thawed', 'ln2', -196, 1, 300, ['air', 20, 1, 14700]], ['Home freezer, overnight', 'cold', -18, 1, 28800], ['Home freezer, then thawed', 'cold', -18, 1, 28800, ['air', 20, 1, 43200]], ['Freeze-dried, 24 hours', 'ln2', -196, 1, 300, ['low', 22, .001, 86700]]];

const RX = {
  water: { t: 'Water leaving', eq: 'Dotted lines are hydrogen bonds between neighbouring molecules', p: () => 0, say: (s, e) => e.sub ? 'With almost no air pressing down, liquid water can’t exist here. Molecules at the edge of the ice shake loose and leave as vapour, without melting first. That is sublimation, the trick behind freeze-drying.' : e.ice > .3 ? s.Ts < -100 ? 'Each molecule has locked onto four neighbours. At this cold they barely tremble, and nearly every reaction in the broccoli has stopped. The nitrogen itself doesn’t react: its two atoms share a triple bond, one of the strongest there is.' : 'Each molecule has locked onto four neighbours. The lattice takes up about 9% more room than the liquid did.' : e.gas > .5 ? `At this pressure water boils at ${tf(e.tb)}. Molecules now move fast enough to snap their hydrogen bonds and fly off as steam. The O–H bonds inside each molecule hold.` : e.squeeze > .5 ? 'Thousands of atmospheres push the molecules closer together. That bends hydrogen bonds, which is enough to unfold proteins and burst membranes with no heat at all.' : 'Hydrogen bonds break and re-form constantly. Heat makes the molecules jostle faster, so each bond lasts a shorter time.', lab: [], num: (s, e, v) => ['Hydrogen bonds in view', v.links || 0] },
  chl: { t: 'Green turns olive', eq: 'Chlorophyll + 2 H⁺ → pheophytin + Mg²⁺', c: s => 1 - s.chl, k: .55, unit: 'of the chlorophyll has lost its magnesium', say: s => s.chl > .93 ? 'A magnesium ion sits in the middle of the ring, held by four nitrogens. This arrangement absorbs red and blue light and leaves the green.' : 'Heat makes the cells leak, and plant acids get out. Two hydrogen ions take the magnesium’s seat, and the ring now looks olive-brown.', lab: [['M', p => p > .6 ? 'Magnesium, set free' : 'Magnesium'], ['Ct9', 'Oily tail anchors it in the chloroplast'], ['Ha0', p => p > .6 ? 'Hydrogen, now on the ring' : 'Hydrogen ion from acid']] },
  pect: { t: 'Crunch lets go', eq: 'Pectin chain → two shorter chains (beta-elimination)', c: s => 1 - s.pect, k: .55, unit: 'of the pectin glue has dissolved', say: s => s.pect > .9 ? 'Pectin is a long chain of sugar rings that glues cell walls together. The chains are what you crunch through.' : 'Heat pulls a hydrogen off one ring. The oxygen bridge beside it snaps and a carbon double bond forms. Shortened chains wash away and the stalk turns tender.', lab: [['O4_2', 'The bridge that breaks'], ['C7_0', 'Methyl ester']] },
  sulf: { t: 'Sulforaphane is born', eq: 'Glucoraphanin + water → glucose + sulfate + sulforaphane', c: s => s.sf, k: .4, unit: 'of the starting glucoraphanin has become sulforaphane', say: s => s.myro < .1 && s.sf < .25 ? 'The enzyme that makes this cut unfolded before it could finish. Most of the glucoraphanin will stay as it is.' : s.mem > .8 ? 'Glucoraphanin waits in one cell while its enzyme, myrosinase, waits in another. Nothing happens until the cells break.' : 'Broken cells let the enzyme in. It clips off the sugar, then the leftover piece rearranges and drops its sulfate, leaving peppery sulforaphane.', lab: [['Sg', 'Enzyme cuts here'], ['C4', 'Glucose'], ['Sa', 'Sulfate'], ['Sr', 'Sulforaphane end']] },
  enz: { t: 'An enzyme unfolds', eq: 'Folded myrosinase → loose chain', c: s => 1 - s.myro, k: .85, unit: 'of the myrosinase has unfolded', say: s => s.myro > .9 ? 'Myrosinase is a barrel: eight flat strands ringed by eight coils (drawn simplified). Its working pocket sits at the top.' : 'Weak bonds holding the fold let go, so the barrel opens and the pocket is lost. The backbone itself stays in one piece. Around 60 °C keeps enough of it working to make sulforaphane.', lab: [['mid', 'Working pocket'], ['40', 'Coil'], ['3', 'Strand']] },
  mail: { t: 'Browning begins', eq: 'Glucose + asparagine → Amadori compound + water', c: s => s.mail, k: .5, unit: 'browned on the outer surface', say: s => s.mail < .05 ? (s.ms > .3 ? 'A sugar and an amino acid are close together, but the wet surface is stuck near water’s boiling point. This goes fast only once the surface is dry and above about 140 °C.' : 'The surface is dry and heating up. The sugar and amino acid are about to join.') : 'The amino acid’s nitrogen bonds to the sugar, a water molecule leaves, and the atoms reshuffle. Hundreds of later reactions turn this into brown colour and roasted smells.', lab: [['N1', 'Amino acid nitrogen'], ['C1', 'Sugar’s reactive end'], ['O1', 'Leaves as water']] },
  char: { t: 'Down to carbon', eq: 'Cellulose → carbon-rich char + water (simplified)', c: s => s.char, k: .6, unit: 'of the outer surface has charred', say: s => s.char < .05 ? 'Cellulose, the tough fibre in cell walls, is a chain of glucose rings. It survives boiling and only falls apart above about 300 °C.' : 'Intense heat strips out hydrogen and oxygen as water. Mostly carbon is left, and it soaks up every colour of light, which is why char is black. We drew one tidy honeycomb. Real char is a jumble of scraps like it.', lab: [['O4_2', 'Bridge between glucose units'], ['C3_1', 'Carbon']] }
};
const FIRST = { air: 'mail', water: 'chl', steam: 'sulf', oil: 'mail', fire: 'char', ln2: 'water', cold: 'water', high: 'enz', low: 'water' };

const SAY = [
  s => ice(s, 0) || (s.char > .3 ? ['Carbon at the edges', 'The thinnest, driest parts pass 300 °C first and turn black. The thick stalk is still protected by its own water.']
    : s.mail > .15 ? ['Browning starts at the tips', 'The buds stick out furthest and have dried out, so they climb past boiling and brown while the stalk stays juicy.']
    : s.ms < .35 ? ['Losing its water', 'As water leaves, the crown pulls inward and the buds shrivel.']
    : s.chl < .6 ? ['Past its best', 'The green pigment is breaking down.' + (s.pect < .6 ? ' The branches have softened too, so the crown sags.' : '') + (U.uClump.value > .45 ? ' The buds hang together in wet tufts.' : '')]
    : U.uClump.value > .45 ? ['Why the bits bunch up', 'Heat lets the pressure out of the cells, so the little stalks go limp. Our best explanation for the rest: the water left between the buds pulls them into tufts, the way wet hair clumps.']
    : s.air < .4 ? ['The bright green moment', 'Air trapped between the cells has escaped. Without that haze, the green looks deeper and stronger.' + (dunk() ? ' Lift it out and watch the buds.' : '')]
    : s.Ts > 45 ? ['Warming from the outside', `The buds are at ${tf(s.Ts)} and the middle of the stalk is at ${tf(s.Tc)}.`] : ['One raw floret', 'Tiny air pockets and a dusty wax coat make raw broccoli look greyer than it really is.']),
  s => ice(s, 1) || (s.char > .3 ? ['Black crust', 'The sepals have become carbon. Once it passes about 500 °C, the carbon itself starts to glow.']
    : s.mail > .15 ? ['Toasted sepals', 'Each bud browns from its tip, where the surface dried first.']
    : s.ms < .35 ? ['Shrivelled buds', 'The buds have lost most of their water, so their leaves crease and pull in.']
    : U.uClump.value > .45 ? ['Pulled together', 'Water clings to the buds and to itself. Raw stalks are stiff enough to resist that small tug. Cooked ones bend, so neighbours press together and gaps open between the tufts.']
    : s.wax < .4 && dunk() ? ['Soft, but still spread out', 'Under the surface there is water on every side of a bud, so nothing tugs it either way. Lift it out to see what happens.']
    : s.wax < .4 ? s.pect < .6 ? ['Soft and shiny', 'The buds are still closed, but their cells are coming unstuck and they squash easily.'] : ['Wet and glossy', 'The dusty wax has softened and water now clings to the buds, so they shine instead of looking powdery.'] : ['Flowers in waiting', 'Every bead is a flower bud wrapped in four green sepals. Left in the garden, they would open yellow.']),
  s => ice(s, 2) || (s.char > .3 ? ['Cracked and carbonised', 'The skin has lost its water and most of its hydrogen and oxygen.']
    : s.mail > .15 ? ['Browning cell by cell', 'Cells dry at different speeds, so colour arrives in patches.']
    : s.mem < .35 ? ['Deflated skin', 'The skin cells have sprung leaks and lost the pressure that kept them plump. The guard cells that work the pores have gone limp too.']
    : s.wax < .7 ? ['The wax is melting', 'The wax crystals soften and slump in the heat, so water stops beading up and starts to cling.'] : ['A waterproof surface', 'The skin wears a forest of wax crystals. The mouth-shaped openings are stomata, the pores a plant breathes through.']),
  s => ice(s, 3) || (s.char > .4 ? ['Empty carbon shells', 'The contents have cooked away and the walls are turning to char.']
    : s.ms < .3 ? ['Crumpled walls', 'With no water inside to push outward, the walls fold in.']
    : s.pect < .55 ? ['Coming unstuck', 'The pectin between cells has dissolved. They slide apart when you bite, which you feel as mush.']
    : s.mem < .4 ? ['The bags are leaking', 'Heat above about 60 °C, or extreme pressure, makes the membranes leaky. The cells lose the pressure that kept them stiff, and juices that were kept apart now mix.']
    : s.Ts > 45 ? ['Membranes under stress', 'Heat is loosening the thin membranes that keep each cell pumped up.'] : ['Pumped-up cells', 'Each cell is a stiff box holding a bag of water. The pressure inside is what makes raw broccoli snap.'])
];
// words for anything frozen, thawed or freeze-dried, at each zoom level
const cold = [
  s => drop > .8 ? ['Shattered', 'Frozen this hard, the water inside is stiff ice and nothing can bend. The thin branches snap and the crown breaks into its clumps. Never try this at home: liquid nitrogen burns skin in seconds.']
    : tech === 'ln2' && !lift && s.Ts > -140 ? ['Wrapped in gas', `Liquid nitrogen boils at ${tf(-196)}, so to it a raw floret is like a red-hot pan. The first liquid to touch it flashes into gas, and that thin layer slows the chill.`]
    : tech === 'ln2' && !lift && s.Tc > -100 ? ['The gas layer collapses', `Below about ${tf(-150)} the liquid can finally touch the surface, and the boiling surges. The skin shrinks as it chills while the middle is still warmer, which can crack the stalk.`]
    : tech === 'cold' && !lift && s.is < .02 ? ['Chilling down', `The freezer is at ${tf(T)}, but still air carries heat away slowly. The water in broccoli starts to freeze a little below ${tf(0)}.`]
    : tech === 'cold' && !lift && s.ic < .98 ? ['Stuck near freezing', `Water gives out heat as it turns to ice, so the floret sits just below ${tf(0)} for hours. Liquid nitrogen gets through this stage in about two minutes.`]
    : s.Ts < -60 ? ['Fog that sinks', 'The white fog is water from the air, chilled into tiny drops. It is cold and heavy, so it pours downward.' + (canDrop() ? ' This floret is now brittle. Try dropping it.' : '')]
    : ['Frozen', 'Most of the water inside is now ice.' + (tech === 'cold' ? ' Cooks usually blanch broccoli first, because its enzymes keep working slowly in the freezer and spoil the flavour.' : '')],
  s => ['Buds in frost', 'Water from the air freezes straight onto the cold sepals as white frost. Inside, the buds have turned from springy to brittle.'],
  s => ['Frozen shut', 'The pores are locked in place. The skin froze first, because all the heat has to leave through it.'],
  s => grain(s) < .45 ? ['Many tiny crystals', 'Water that freezes this fast has no time to build big crystals, so it makes lots of small ones. They usually do less damage than large ones, but they still tear some membranes.'] : ['A few big crystals', 'Slow freezing starts in the gaps between cells. Water seeps out to join that ice, so a few crystals grow large while the cells beside them shrink and their membranes tear.']
];
const DRY = [
  ['Dry, but not shrunken', 'The ice left as vapour and the frame stayed put, so the floret keeps its size and colour and weighs a small fraction of what it did.'],
  ['Crisp little shells', 'Ordinary drying would crease these buds as the water pulled out. Here the water was solid ice, so there was no liquid to drag the walls inward.'],
  ['Dry skin, same shape', 'The skin is full of tiny gaps where ice crystals sat. Water rushes back in through them, which is why freeze-dried food softens so quickly.'],
  ['A sponge of empty rooms', 'Every gap is the shape of a crystal that turned to vapour. The walls are still standing around the empty space.']];
const THAW = [
  ['Thawed and floppy', 'Ice damaged the membranes, so the cells can’t pump themselves back up. Juice leaks out and the raw crunch is gone, even though nothing was cooked.'],
  ['Wet and slack', 'The buds look darker because juice has filled the tiny air spaces that made them look pale.'],
  ['A skin with leaks', 'The cells under the skin have lost their pressure, so the surface has gone slack.'],
  ['The bags are torn', 'Now the ice has melted, juices that were kept apart can mix, including the pair that makes sulforaphane.']];
const ice = (s, i) => water(s) < .6 && s.fz > .5 && s.shr / (1 - water(s)) < .45 ? water(s) < .12 ? DRY[i] : ['Ice turns straight to vapour', `In a near-vacuum, ice skips the liquid stage and leaves as vapour. It works inward from the surface. ${Math.round(water(s) * 100)}% of the water is left.`]
  : s.ice > .3 || (i === 0 && (tech === 'ln2' || tech === 'cold') && !lift && s.t > .5) ? cold[i](s) : s.fz > .5 && s.Ts < 45 && s.ic < .1 && s.mail < .1 ? i === 3 ? [THAW[3][0], (grain(s) > .45 ? 'Big, slow-grown crystals left most of the membranes in tatters. ' : 'Even tiny crystals tore plenty of membranes, though usually fewer than slow freezing does. ') + THAW[3][1]] : THAW[i] : null;
// the other way of freezing, taken to the same stage: 1 = frozen through, 2 = thawed again, 0 = nothing to compare
const stage = () => run || drop || s.fz < .95 || water(s) < .7 || s.chl < .8 || s.mail > .05 ? 0 : s.ic > .95 && s.is > .95 ? 1 : s.ic < .05 && s.is < .05 && s.Ts < 30 ? 2 : 0;
function swap() { const g = stage(); if (!g) return; const k = grain(s) > .45 ? 'ln2' : 'cold', r = RECIPES.find(r => r[1] === k && r[5] && r[5][0] === 'air'); restart();
  const go2 = (k, t, p, end) => { setTech(k, t, p); while (s.t < end) { step(s, tech, T, P, k === 'ln2' ? .25 : 1); note(); } }; go2(...r.slice(1, 5)); if (g === 2) go2(...r[5]); lift = true; run = false; if (lvl < 3) go(3); ui(); }

const dunk = () => !lift && (tech === 'water' || tech === 'high' || tech === 'oil');
const canDrop = () => s.Ts < -60 && s.Tc < -20 && water(s) > .5;

/* ---------- state ---------- */
let s = fresh(), tech = 'steam', T = 100, P = 1, run = !calm, lvl = 0, F = false, mk = 'sulf', demo = -1, hist = [{ ...s }], stopAt = 0, picked = false, spd = 15, showP = 0, lift = false, drop = 0, next = null;
const tf = c => Math.round(F ? c * 1.8 + 32 : c) + (F ? ' °F' : ' °C');
const pf = p => p >= 1000 ? Math.round(p / 100) * 100 >= 1000 ? (Math.round(p / 100) * 100).toLocaleString('en') + ' atm' : '' : p >= 10 ? Math.round(p) + ' atm' : p >= .1 ? p.toFixed(1) + ' atm' : p.toFixed(p < .01 ? 4 : 2) + ' atm';
const pos = () => { const [a, b] = TECH[tech].p; return Math.log(P / a) / Math.log(b / a); };

/* ---------- controls ---------- */
$('tech').innerHTML = Object.entries(TECH).map(([k, t]) => `<button data-k="${k}"><svg viewBox="0 0 28 28" aria-hidden="true">${ICON[k]}</svg>${t.name}</button>`).join('');
$('zoom').innerHTML = LV.map(([n, z], i) => `<button data-i="${i}"><i style="width:${20 - i * 4}px;height:${20 - i * 4}px"></i><span>${n}<small>${z}</small></span></button>`).join('');
$('mtabs').innerHTML = Object.entries(MOLS).map(([k, m]) => `<button data-k="${k}">${m.tab}</button>`).join('');
$('preset').innerHTML += RECIPES.map((r, i) => `<option value="${i}">${r[0]}</option>`).join('');
$('key').innerHTML = Object.values(EL).map(e => `<span style="--c:${e.c}">${e.n}</span>`).join('');
const MET = [['Outside', '#ff9b5c', s => s.Ts / 200, s => tf(s.Ts)], ['Middle', '#ffc27a', s => s.Tc / 200, s => tf(s.Tc)], ['Green', '#8fe04a', s => s.chl], ['Crunch', '#f3e3a1', s => s.pect ** 1.5 * (.25 + .75 * s.mem), s => s.ice > .5 ? 'Frozen' : water(s) < .12 ? 'Brittle' : Math.round(s.pect ** 1.5 * (.25 + .75 * s.mem) * 100) + '%'], ['Water kept', '#6fd6f5', s => s.ms * .35 + s.mc * .65, s => Math.round((s.ms * .35 + s.mc * .65) * 100) + '%'], ['Vitamin C', '#ffd23e', s => s.vitc], ['Sulforaphane', '#e9f56a', s => s.sf], ['Browning', '#d08a4a', s => s.mail], ['Char', '#a7a09a', s => s.char]];
$('meters').innerHTML = MET.map(m => `<div class="m"><span>${m[0]}</span><b></b><u><s style="--c:${m[1]}"></s></u></div>`).join('');
const mb = [...document.querySelectorAll('.m b')], ms = [...document.querySelectorAll('.m s')];
const press = (q, f) => document.querySelectorAll(q).forEach(b => b.setAttribute('aria-pressed', f(b)));
function ui() {
  const K = TECH[tech]; press('#tech button', b => b.dataset.k === tech); press('#zoom button', b => +b.dataset.i === lvl); press('#mtabs button', b => b.dataset.k === mk);
  $('temp').min = K.min; $('temp').max = K.max; $('temp').value = T; $('unit').textContent = tf(T); $('pr').hidden = !K.p; if (K.p) { $('pres').value = pos(); $('pout').textContent = pf(P); }
  $('temp').disabled = K.min === K.max; $('drop').hidden = !drop && !canDrop(); $('drop').textContent = drop ? 'Undo the drop' : 'Drop it'; $('drop').setAttribute('aria-pressed', !!drop);
  $('play').textContent = run ? 'Pause' : tech === 'air' && T < 50 ? 'Start' : tech === 'ln2' || tech === 'cold' ? 'Freeze' : tech === 'low' ? 'Start' : 'Cook'; $('lift').textContent = lift ? 'Put it back' : tech === 'cold' ? 'Take it out' : 'Lift it out'; $('lift').setAttribute('aria-pressed', lift); $('mol').hidden = $('key').hidden = lvl !== 4; $('act').hidden = lvl !== 4 || mk === 'water'; const g = stage(); $('swap').hidden = !g; if (g) $('swap').textContent = `Compare: ${grain(s) > .45 ? 'liquid nitrogen' : 'home freezer'}`; document.body.style.setProperty('--bg', LOOK[lift ? 'plate' : tech][0]);
}
function setTech(k, t, p) { tech = k; T = t ?? TECH[k].def; P = p ?? TECH[k].P; stopAt = 0; next = null; lift = false; drop = 0; if (!picked) mk = FIRST[k]; ui(); }
function restart() { s = fresh(); hist = [{ ...s }]; stopAt = 0; next = null; demo = -1; lift = false; drop = 0; }
$('tech').onclick = e => { const b = e.target.closest('button'); if (b) { const was = tech; setTech(b.dataset.k); if (tech === 'cold') pace(28800); else if (was === 'cold' || (spd > 300 && tech !== 'low')) pace(600); run = true; ui(); } };
$('zoom').onclick = e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); };
$('mtabs').onclick = e => { const b = e.target.closest('button'); if (b) { mk = b.dataset.k; picked = true; demo = -1; ui(); } };
$('temp').oninput = e => { T = +e.target.value; $('unit').textContent = tf(T); };
$('pres').oninput = e => { const [a, b] = TECH[tech].p; P = a * (b / a) ** +e.target.value; $('pout').textContent = pf(P); };
$('unit').onclick = () => { F = !F; ui(); };
$('play').onclick = () => { run = !run; if (run) { if (s.t >= stopAt) stopAt = 0; lift = false; drop = 0; } ui(); };
$('lift').onclick = () => { lift = !lift; run = false; drop = 0; ui(); };
$('drop').onclick = () => { if (drop) drop = 0; else { run = false; lift = true; drop = calm ? 4 : .001; if (lvl) go(0); } ui(); };
$('reset').onclick = () => { restart(); run = true; ui(); };
$('speed').onchange = e => { spd = +e.target.value; };
$('scrub').oninput = e => { run = false; drop = 0; s = { ...hist[Math.min(hist.length - 1, +e.target.value)] }; ui(); };
$('swap').onclick = swap;
const pace = n => { spd = n > 6e4 ? 3600 : n > 8000 ? 1800 : n > 3000 ? 300 : n > 1200 ? 60 : n < 130 ? 5 : 15; $('speed').value = spd; };
$('preset').onchange = e => { const r = RECIPES[e.target.value]; e.target.value = ''; if (!r) return; restart(); setTech(r[1], r[2], r[3]); stopAt = r[4]; next = r[5]; pace(r[4]); run = true; ui(); };
$('act').onclick = () => { demo = 0; };
addEventListener('keydown', e => { if (/INPUT|SELECT|BUTTON/.test(document.activeElement.tagName) && e.key !== 'Escape') return; if (e.key === ' ') { e.preventDefault(); $('play').click(); } if (e.key >= '1' && e.key <= '5') go(+e.key - 1); });

/* ---------- renderer ---------- */
const lite = Math.min(innerWidth, innerHeight) < 700 && matchMedia('(pointer:coarse)').matches, R = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; $('stage').append(R.domElement); R.domElement.setAttribute('role', 'img'); R.domElement.setAttribute('aria-label', 'Interactive 3D broccoli. Drag to turn, scroll to zoom.');
$('lmsg').textContent = 'Budding'; await pause();
const pm = new THREE.PMREMGenerator(R), envT = pm.fromScene(new RoomEnvironment(), .03).texture, SC = [], NAMES = ['Branching out', 'Folding the buds', 'Waxing the skin', 'Filling the cells', 'Joining the atoms'];
for (let i = 0; i < 5; i++) { $('lmsg').textContent = NAMES[i]; await pause(); const S = build[i](lite); S.scene.environment = envT; S.scene.environmentIntensity = i === 4 ? .5 : .3; S.scene.fog = new THREE.FogExp2('#fff', 0); S.camera = new THREE.PerspectiveCamera(34, 1, .1, 60); S.camera.position.set(...S.cam);
  const c = S.ctl = new OrbitControls(S.camera, R.domElement); c.target.set(...S.tgt); c.minDistance = S.min; c.maxDistance = S.max; c.enableDamping = true; c.enablePan = false; c.enabled = false; c.maxPolarAngle = i === 1 || i === 2 ? 1.35 : 2.6; c.autoRotateSpeed = i === 4 ? .7 : .45; c.autoRotate = !calm; c.update(); SC.push(S); }
SC.forEach(S => S.ctl.addEventListener('start', () => { S.ctl.autoRotate = false; clearTimeout(S.tm); S.tm = setTimeout(() => S.ctl.autoRotate = !calm, 9000); }));
const rt = d => { const t = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: d ? 4 : 0 }); if (d) t.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType); return t; }, A = rt(1), B = rt(1), Q = rt(0);
const quadS = new THREE.Scene(), quadC = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; quadS.add(quad);
const QV = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', sh = (f, u) => new THREE.ShaderMaterial({ vertexShader: QV, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false });
const lens = sh(`varying vec2 v;uniform sampler2D tA,dA,tB;uniform float uMix,uDir,uFoc,uDof,uN,uF,uTime,uWob,uShim;uniform vec2 uCtr,uAsp;
float z(vec2 p){float d=texture2D(dA,p).x;return uN*uF/(uF-d*(uF-uN));}
float coc(float d){return clamp(abs(d-uFoc)-.35,0.,4.)/d*uDof;}
void main(){vec2 p=v;p+=vec2(sin(p.y*21.+uTime*1.7),cos(p.x*17.+uTime*1.4))*.0011*uWob;p+=vec2(sin(p.y*70.-uTime*9.)*sin(p.x*23.+uTime*3.),0.)*.0011*uShim;
 float e=uMix*uMix*(3.-2.*uMix);float sa=uDir>0.?exp(e*1.9):exp(-e*1.1);float sb=uDir>0.?exp(-(1.-e)*1.1):exp((1.-e)*1.9);
 vec2 a=(p-uCtr)/sa+uCtr;float d=z(a),r=min(coc(d),.017);vec3 c=texture2D(tA,a).rgb;float w=1.;
 if(uDof>0.)for(int i=1;i<30;i++){float f=float(i);float q=sqrt(f/29.);vec2 o=vec2(cos(f*2.39996),sin(f*2.39996))*q*.017*uAsp;float ds=z(a+o),rs=min(coc(ds),.017);float k=ds<d?rs:min(rs,r);float m=smoothstep(q*.017-.0025,q*.017+.0008,k);vec3 t=texture2D(tA,a+o).rgb;c+=min(t,vec3(6.))*m;w+=m;}
 c/=w;if(uMix>0.){vec2 b=(p-uCtr)/sb+uCtr;c=mix(c,texture2D(tB,b).rgb,smoothstep(.2,.8,uMix));}
 gl_FragColor=vec4(max(c,0.),1.);}`, { tA: { value: A.texture }, dA: { value: A.depthTexture }, tB: { value: B.texture }, uMix: { value: 0 }, uDir: { value: 1 }, uFoc: { value: 5 }, uDof: { value: 0 }, uN: { value: .1 }, uF: { value: 60 }, uTime: U.uTime, uWob: { value: 0 }, uShim: { value: 0 }, uCtr: U.uCtr, uAsp: { value: new THREE.Vector2(1, 1) } });
const film = sh(`varying vec2 v;uniform sampler2D tA;uniform float uTime,uSat;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec3 c=texture2D(tA,v).rgb;vec2 q=v-.5;c*=1.-dot(q,q)*.55;float l=dot(c,vec3(.25,.65,.1));c=max(mix(vec3(l),c,uSat),0.);c=aces(c*.8);c=pow(c,vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy+fract(uTime)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.014;gl_FragColor=vec4(c,1.);}`, { tA: { value: Q.texture }, uTime: U.uTime, uSat: { value: 1.1 } });
const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), .42, .55, 1.15);
let W = 1, H = 1, dpr = Math.min(devicePixelRatio || 1, lite ? 1.5 : 1.75), offX = 0, offY = 0;
function size() { const b = $('stage').getBoundingClientRect(); W = Math.max(1, b.width); H = Math.max(1, b.height); R.setPixelRatio(dpr); R.setSize(W, H, false); const w = Math.floor(W * dpr), h = Math.floor(H * dpr); [A, B, Q].forEach(t => t.setSize(w, h)); bloom.setSize(w >> 1, h >> 1);
  const wide = innerWidth > 760, two = innerWidth > 1080; offX = wide ? (two ? 332 - 190 : 280 - 150) / 2 : 0; offY = wide ? (two ? 150 : 226) / 2 - 22 : 0; U.uRes.value.set(w, h); U.uCtr.value.set(.5 - offX / W, .5 + offY / H); U.uPx.value = h; lens.uniforms.uAsp.value.set(H / W, 1);
  const free = (W - (wide ? (two ? 540 : 440) : 0)) / (H - (wide ? (two ? 170 : 240) : 0)); SC.forEach(S => { S.camera.aspect = W / H; S.camera.fov = clamp((wide ? 40 : 34) * (free < 1.1 ? Math.min(1.7, 1.1 / free) : 1), 30, 62); S.camera.setViewOffset(W, H, offX, offY, W, H); S.camera.updateProjectionMatrix(); }); }
const ro = new ResizeObserver(size); ro.observe($('stage')); addEventListener('resize', size); size();

let from = -1, mix = 0, dir = 1, over = 0;
function go(i) { if (i === lvl || i < 0 || i > 4) return; from = lvl; dir = i > lvl ? 1 : -1; lvl = i; mix = 0; over = 0; if (i === 4) { if (!picked) mk = FIRST[tech]; demo = -1; } SC.forEach((S, k) => S.ctl.enabled = k === lvl); ui(); }
SC[0].ctl.enabled = true;
// scrolling past the closest or furthest view moves to the next scale
R.domElement.addEventListener('wheel', e => { if (from >= 0) return; const S = SC[lvl], d = S.camera.position.distanceTo(S.ctl.target), out = e.deltaY > 0; if ((!out && d < S.min * 1.03) || (out && d > S.max * .97)) { over += Math.abs(e.deltaY); if (over > 260) go(lvl + (out ? -1 : 1)); } else over = 0; }, { passive: true });

/* ---------- labels ---------- */
const tags = $('tags'), ln = $('lines'), tv = new THREE.Vector3(); let tagN = 0;
function labels(e) {
  const S = SC[lvl], show = from < 0 || mix > .8, L = !show ? [] : lvl === 4 ? (demo >= 0 || true) && RX[mk].lab.map(([a, t]) => ({ q: S.at(a), x: t.call ? t(showP) : t })) : S.labels.map(l => ({ q: typeof l.p === 'function' ? l.p() : l.w || (l.w = new THREE.Vector3(...(l.p.toArray ? l.p.toArray() : l.p))), x: l.t(s) }));
  const pts = L.filter(l => l.q).map(l => { tv.copy(l.q).project(S.camera); return { x: (tv.x * .5 + .5) * W, y: (-tv.y * .5 + .5) * H, t: l.x }; }).filter(p => p.x > 0 && p.x < W && p.y > 0 && p.y < H);
  while (tags.children.length < pts.length) tags.append(document.createElement('div')); const cx = U.uCtr.value.x * W, small = W < 761, lo = small ? 8 : 176, hi = W - (small ? 8 : innerWidth > 1080 ? 346 : 300), done = []; let svg = '';
  pts.sort((a, b) => a.y - b.y); [...tags.children].forEach((d, i) => { const p = pts[i]; d.style.opacity = p ? 1 : 0; if (!p) return; if (d.textContent !== p.t) d.textContent = p.t; const w = d.offsetWidth, h = d.offsetHeight, right = i % 2 === (p.x > cx ? 1 : 0) ? p.x > cx : i % 2 === 0, reach = small ? 26 : Math.min(150, W * .1);
    let x = right ? Math.max(p.x + reach, cx + (small ? 40 : 150)) : Math.min(p.x - reach, cx - (small ? 40 : 150)) - w, y = p.y - h / 2 - 26; x = clamp(x, lo, hi - w); y = clamp(y, small ? 62 : 96, H - (small ? h + 6 : innerWidth > 1080 ? 190 : 260)); for (const q of done) if (x < q.x + q.w + 6 && x + w + 6 > q.x && y < q.y + q.h + 6 && y + h + 6 > q.y) y = q.y + q.h + 8; done.push({ x, y, w, h });
    d.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; const ex = p.x < x ? x : p.x > x + w ? x + w : p.x, ey = y + h / 2; svg += `<line x1="${ex.toFixed(1)}" y1="${ey.toFixed(1)}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}"/><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5"/>`; }); ln.innerHTML = svg;
}

/* ---------- loop ---------- */
const col = new THREE.Color(), e = { tech, heat: 0, boil: 0, out: 0, squeeze: 0, gas: 0, ice: 0, run: true, tb: 100 }; let last = performance.now(), slow = 0, seen = 0, acc = 0;
// one saved moment a second at first, then further apart, so a day of freeze-drying still rewinds
const note = () => { const l = hist[hist.length - 1].t; if (s.t >= l + Math.max(1, l / 400)) hist.push({ ...s }); };
function cook(dt) { let n = dt * spd; const cap = tech === 'low' && P < .01 ? 172800 : Math.max(tech === 'cold' || (tech === 'air' && T < 60) ? 86400 : 7200, stopAt); while (n > 0 && s.t < cap) { const d = Math.min(.25, n); step(s, tech, T, P, d); n -= d; note(); if (stopAt && s.t >= stopAt) break; }
  if (stopAt && s.t >= stopAt && next) { const x = next, t0 = s.t; setTech(x[0], x[1], x[2]); stopAt = x[3]; pace(x[3] - t0); ui(); }
  else if ((stopAt && s.t >= stopAt) || s.t >= cap) { run = false; lift = !!stopAt; stopAt = 0; ui(); } }
const ease = (u, v, k) => { u.value += (v - u.value) * k; };
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000), raw = (now - last) / 1000; last = now; U.uTime.value += dt * (calm ? .25 : 1);
  if (run) { while (hist.length > 1 && hist[hist.length - 1].t > s.t) hist.pop(); cook(dt); }
  if (drop) drop = Math.min(9, drop + dt); U.uDrop.value = drop; const vt = lift || (tech === 'air' && T < 50) ? 'plate' : tech, k = 1 - Math.exp(-dt * 5), Tb = boil(P), wet = tech === 'water' || tech === 'high' || tech === 'steam' || tech === 'oil', Ta = (s.Ts + s.Tc) / 2;
  Object.assign(e, { tech: vt, film: s.ice < .1 && (lift || !dunk()) ? s.film : 0, raw: s.t < 1, run, tb: Tb, ice: s.ice, heat: clamp(((lvl === 4 ? Math.min(s.Ts, 260) : mediumT(tech, T, P)) - 10) / (tech === 'fire' && lvl < 4 ? 900 : lvl === 4 ? 180 : 100)), boil: run ? s.boiling : s.boiling * .4, sub: tech === 'low' && Tb < -2 && s.ice > .2, mist: vt === 'plate' ? sm(-15, -110, s.Ts) * (s.ice > .3) : vt === 'ln2' ? .35 : 0, out: tech === 'low' ? clamp(1 - P * 1.6) : 0, squeeze: tech === 'high' ? clamp(Math.log10(P) / 3.8) ** 3 : 0, gas: tech !== 'ln2' && s.ice < .3 && (s.boiling > .03 || s.Ts > Tb - 1.2) ? 1 : 0 });
  const lost = clamp(1 - water(s) * 1.02), dryK = lost * clamp(.1 + s.shr / Math.max(.02, 1 - water(s))); ease(U.uBright, clamp((1 - s.air) * 1.05) * (1 - .6 * (lost - dryK)) * (1 - .85 * (1 - s.chl)), k); ease(U.uOlive, clamp((1 - s.chl) * 1.15), k); ease(U.uBrown, s.mail, k); ease(U.uChar, s.char, k); ease(U.uDry, dryK, k); ease(U.uCrack, s.crack * s.ic, k); ease(U.uWet, wet && s.ms > .2 && s.ice < .1 ? (tech === 'oil' ? 1 : clamp(s.t / 25) * .85) : tech === 'oil' ? .8 : (1 - s.wax) * .4 * s.ms, k);
  ease(U.uFrost, s.ice * (vt === 'plate' ? 1 : tech === 'ln2' ? .3 : tech === 'cold' ? .8 : .45), k); ease(U.uEmber, vt === 'fire' && run ? sm(480, 760, s.Ts) : 0, k); ease(U.uCaus, vt === 'water' ? .8 : vt === 'ln2' ? .35 : vt === 'oil' ? .55 : 0, k);
  // limp stalks bunch once a film of liquid can pull on them; under the surface there is no film, so they only slacken
  ease(U.uClump, clamp((1 - s.mem) * .6 + (1 - s.pect) * .7) * (1 - s.wax) * Math.max(sm(.15, .7, e.film), dunk() ? .12 : U.uDry.value * .35), k * .35); ease(U.uSag, (clamp(1 - s.pect) * (.55 + .45 * clamp(s.mc)) * .75 + (1 - s.mem) * .08 + (s.fz > .5 ? .45 * (1 - s.mem) * clamp(1 - s.ic * 1.5) * clamp(water(s)) : 0)) * (dunk() ? .6 : 1), k); ease(U.uPale, lost - dryK, k); ease(U.uWax, s.wax, k); ease(U.uFlat, clamp((1 - s.mem) * .55 * (1 - s.ice) * (1 - U.uPale.value) + U.uDry.value * .4), k); ease(U.uSwell, e.boil * .8 + e.out * .3 * s.air - e.squeeze * .8, k);
  U.uBg.value.lerp(col.set(LOOK[vt][0]), k * .5); U.uGlow.value.lerp(col.set(LOOK[vt][1]), k * .5);
  if (demo >= 0) { demo += dt / 7; if (demo > 1.35) demo = -1; }
  const rx = RX[mk], real = rx.c ? clamp((rx.c(s) - .02) / rx.k) : 0, want = demo >= 0 ? clamp(demo) : real; showP = demo >= 0 ? want : showP + (want - showP) * k;
  if (SC[4].key !== mk) { SC[4].key = mk; showP = want; }
  const draw = (S, t) => { S.L.r.color.copy(U.uGlow.value); S.L.h.color.copy(U.uGlow.value).lerp(col.set('#fff'), .6); S.L.h.groundColor.copy(U.uBg.value); S.L.f.intensity = vt === 'fire' && run ? 12 + 5 * Math.sin(now * .013) + 6 * Math.sin(now * .031) : 0; S.L.k.intensity = tech === 'low' ? 2.6 : tech === 'fire' ? 1.9 : 2.9; const d = vt === 'water' ? .035 : vt === 'oil' ? .045 : vt === 'high' ? .02 : vt === 'steam' ? .012 : .008; S.scene.fog.density += (d * (S === SC[4] ? .7 : 1) - S.scene.fog.density) * k; S.scene.fog.color.copy(U.uBg.value).lerp(U.uGlow.value, .12);
    S.update(e, s, dt, showP); R.setRenderTarget(t); R.render(S.scene, S.camera); };
  // after a drop, look down at the pieces
  { const c = SC[0].ctl, d = ((drop > .6 ? -1.25 : -.35) - c.target.y) * (1 - Math.exp(-dt * 3)); c.target.y += d; c.object.position.y += d; }
  const S = SC[lvl]; S.ctl.update(dt); if (from >= 0) { mix += dt / (calm ? .3 : 1.15); if (mix >= 1) { from = -1; mix = 0; } }
  const main = from >= 0 ? SC[from] : S; draw(main, A); if (from >= 0) draw(S, B);
  const l = lens.uniforms; l.uMix.value = from >= 0 ? mix : 0; l.uDir.value = dir; l.uFoc.value = main.camera.position.distanceTo(main.ctl.target) - (main === SC[0] ? 1.2 : main === SC[3] ? 1 : 0); l.uDof.value = main.dof * .014; ease(l.uWob, vt === 'water' ? 1 : vt === 'ln2' ? .6 : vt === 'oil' ? .7 : 0, k); ease(l.uShim, vt === 'fire' ? 1 : vt === 'air' ? .5 : 0, k);
  quad.material = lens; R.setRenderTarget(Q); R.render(quadS, quadC); bloom.render(R, null, Q, dt, false); film.uniforms.uSat.value = lvl === 4 ? 1.22 : 1.12; quad.material = film; R.setRenderTarget(null); R.render(quadS, quadC);
  labels(e); acc += dt; if (acc > .12) { acc = 0; text(); }
  // drop resolution if this device is struggling
  if (++seen > 40 && raw < .5) { slow = slow * .95 + raw * .05; if (slow > .034 && dpr > .8) { dpr = Math.max(.8, dpr * .82); slow = .016; seen = 0; size(); } }
  requestAnimationFrame(frame);
}
const set = (n, t) => { if (n.textContent !== t) n.textContent = t; };
function text() {
  set($('verdict'), verdict(s)); set($('clock'), s.t >= 7200 ? (s.t / 3600).toFixed(1) + ' h' : Math.floor(s.t / 60) + ':' + String(Math.floor(s.t % 60)).padStart(2, '0')); $('scrub').max = Math.max(1, hist.length - 1); if (document.activeElement !== $('scrub') || run) $('scrub').value = hist.findLastIndex(h => h.t <= s.t); if ($('drop').hidden === (canDrop() || !!drop) || $('swap').hidden === !!stage()) ui();
  MET.forEach((m, i) => { const v = clamp(m[2](s)); set(mb[i], m[3] ? m[3](s) : Math.round(v * 100) + '%'); ms[i].style.width = v * 100 + '%'; });
  if (lvl < 4) { const [a, b] = SAY[lvl](s); set($('ttl'), a); let x = b; if (tech === 'high' && mediumT(tech, T, P) < T - .5) x += ` Water at this pressure tops out at ${tf(boil(P))}.`; set($('say'), x); }
  else { const r = RX[mk]; set($('ttl'), mk === 'water' && s.ice > .3 ? e.sub ? 'Ice to vapour, no melting' : 'Locked into ice' : r.t); set($('eq'), r.eq); const n = r.num ? r.num(s, e, MOLS.water.view) : null; const D = demo > .25 ? { ...s, chl: .5, pect: .5, myro: .5, mail: .5, char: .5, sf: .4, mem: .2, ms: .1 } : s; set($('say'), r.say(D, e) + (demo >= 0 ? '' : n ? ` ${n[0]}: ${n[1]}.` : ` So far ${Math.round(r.c(s) * 100)}% ${r.unit}.`)); set($('act'), demo >= 0 ? 'Playing the reaction' : 'Play this reaction'); }
}
/* keep the experiment across a page update */
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ s, tech, T, P, lvl, F, mk, spd }));
const start = d => { if (d && d.s) { ({ s, tech, T, P, F, mk, spd } = d); s = { ...fresh(), ...s }; hist = [fresh(), { ...s }]; $('speed').value = spd; if (d.lvl) go(d.lvl); } U.uBg.value.set(LOOK[tech][0]); U.uGlow.value.set(LOOK[tech][1]); ui(); text(); requestAnimationFrame(t => { last = t; frame(t); $('load').classList.add('done'); }); };
window.lab = { set: (o) => { if (o.reset) restart(); if (o.tech) setTech(o.tech, o.T, o.P); if (o.to) { while (s.t < o.to) { step(s, tech, T, P, .25); note(); } } if ('run' in o) run = o.run; if ('lift' in o) { lift = o.lift; if (lift) run = false; } if ('drop' in o) { drop = o.drop; if (drop) { lift = true; run = false; } } if (o.mk) { mk = o.mk; picked = true; } if ('lvl' in o) { go(o.lvl); from = -1; mix = 0; } if ('demo' in o) demo = o.demo; ui(); }, info: () => ({ s, tris: R.info.render.triangles, dpr, slow, W, H }) };
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
