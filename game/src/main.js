// Dawn Bakery — a one-room escape game above the clouds.
// Three chained locks: (1) a brass key fished from the dough opens the
// padlock, (2) a keypad takes the starred recipe digits, (3) a heat dial
// must settle in its green zone. Then the sunrise oven opens.
import { roomSvg } from './art.js';
import { sfx } from './audio.js';

const CODE = '7385';
const $ = (id) => document.getElementById(id);

const ICONS = {
  spoon: '<svg viewBox="0 0 48 48"><ellipse cx="30" cy="13" rx="10" ry="13" fill="#c98a4b"/><rect x="26" y="22" width="7" height="22" rx="3" transform="rotate(18 30 32)" fill="#a96a2e"/></svg>',
  jam: '<svg viewBox="0 0 48 48"><rect x="11" y="14" width="26" height="28" rx="7" fill="#e5484d"/><rect x="9" y="6" width="30" height="10" rx="4" fill="#ff8a6b"/><circle cx="24" cy="28" r="7" fill="#fff3df"/></svg>',
  ribbon: '<svg viewBox="0 0 48 48"><path d="M24 24 L6 12 Q2 28 14 34Z M24 24 L42 12 Q46 28 34 34Z" fill="#4dabf7"/><circle cx="24" cy="24" r="7" fill="#1971c2"/></svg>',
  pin: '<svg viewBox="0 0 48 48"><rect x="10" y="17" width="28" height="14" rx="7" fill="#e8b06b"/><rect x="2" y="21" width="9" height="6" rx="3" fill="#a96a2e"/><rect x="37" y="21" width="9" height="6" rx="3" fill="#a96a2e"/></svg>',
  key: '<svg viewBox="0 0 48 48"><circle cx="15" cy="24" r="10" fill="none" stroke="#c99700" stroke-width="6"/><rect x="23" y="21" width="20" height="6" fill="#c99700"/><rect x="35" y="27" width="6" height="9" fill="#c99700"/><rect x="27" y="27" width="5" height="7" fill="#c99700"/></svg>',
  crank: '<svg viewBox="0 0 48 48"><circle cx="18" cy="30" r="11" fill="none" stroke="#14665e" stroke-width="6"/><path d="M25 22 L38 10" stroke="#14665e" stroke-width="6" stroke-linecap="round"/><circle cx="40" cy="9" r="6" fill="#ff8a6b"/></svg>',
  mitt: '<svg viewBox="0 0 48 48"><path d="M14 42 L14 18 Q14 6 25 6 Q36 6 36 18 L36 42Z" fill="#ff7d9c"/><rect x="12" y="36" width="26" height="8" rx="3" fill="#fff3df"/></svg>',
};

let S;
function fresh() {
  return {
    locks: [false, false, false],
    keyTaken: false,
    crankIn: false,
    items: [
      { id: 'spoon', name: 'Wooden Spoon' },
      { id: 'jam', name: 'Strawberry Jam' },
      { id: 'ribbon', name: 'Blue Ribbon' },
      { id: 'pin', name: 'Rolling Pin' },
    ],
    sel: 0,
    panel: null, // 'keypad' | 'dial' | null
    code: '',
    needle: -62, // degrees; green zone is -18..18
    hints: 0,
    started: Date.now(),
    wonAt: null,
    say: 'The sunrise oven is locked three ways, and <b>Miso the cat chef</b> is waiting. Click around the bakery — start with the dough bowl.',
  };
}

function say(html) { S.say = html; render(); }
function selected() { return S.items[S.sel]; }
function replaceItem(id, next) {
  const i = S.items.findIndex((it) => it.id === id);
  if (i >= 0) { S.items[i] = next; S.sel = i; }
}

function render() {
  $('room').innerHTML = roomSvg(S);
  const names = ['Padlock', 'Keypad', 'Heat dial'];
  $('locks').innerHTML = S.locks.map((open, i) =>
    `<div class="chip${open ? ' open' : ''}"><span class="dot">${open ? '✓' : i + 1}</span>${names[i]}</div>`).join('');
  $('say').innerHTML = S.say;
  $('inventory').innerHTML = S.items.map((it, i) =>
    `<button type="button" class="item${i === S.sel ? ' sel' : ''}" data-item="${i}" title="Select (key ${i + 1})">${ICONS[it.id]}<span>${it.name}</span></button>`).join('');
  for (const b of document.querySelectorAll('[data-item]')) {
    b.addEventListener('click', () => { S.sel = Number(b.dataset.item); sfx.click(); render(); });
  }
  for (const h of document.querySelectorAll('.hot')) {
    h.addEventListener('click', () => act(h.dataset.act));
  }
  renderPanel();
  const won = S.locks.every(Boolean);
  $('banner').hidden = !won;
  if (won) {
    $('banner').innerHTML = `<h2>DAWN IS SERVED</h2><p>3/3 locks open — escaped in ${fmt(S.wonAt - S.started)} · press R to bake again</p>`;
  }
}

function renderPanel() {
  const p = $('panel');
  if (!S.panel) { p.hidden = true; p.innerHTML = ''; return; }
  p.hidden = false;
  if (S.panel === 'keypad') {
    const dots = [0, 1, 2, 3].map((i) => `<i>${S.code[i] ?? '·'}</i>`).join('');
    p.innerHTML = `<h2>Oven Keypad</h2><p>Four digits. The recipe board knows them.</p>
      <div id="codeDots">${dots}</div>
      <div id="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<button type="button" data-digit="${d}">${d}</button>`).join('')}
      <button type="button" class="act" data-digit="back">Del</button>
      <button type="button" data-digit="0">0</button>
      <button type="button" class="act" data-digit="enter">Enter</button></div>`;
    for (const b of p.querySelectorAll('[data-digit]')) {
      b.addEventListener('click', () => keypadInput(b.dataset.digit));
    }
  } else {
    const a = (S.needle - 90) * Math.PI / 180;
    const nx = 110 + 78 * Math.cos(a), ny = 110 + 78 * Math.sin(a);
    const inZone = Math.abs(S.needle) <= 18;
    p.innerHTML = `<h2>Heat Dial</h2><p>Arrow keys / buttons nudge the needle.<br>Settle it in the <b>green zone</b>, then release.</p>
      <svg id="dialFace" width="220" height="220" viewBox="0 0 220 220">
        <circle cx="110" cy="110" r="102" fill="#fff3df" stroke="#14665e" stroke-width="9"/>
        <path d="M${110 + 88 * Math.cos(-108 * Math.PI / 180)} ${110 + 88 * Math.sin(-108 * Math.PI / 180)} A88 88 0 0 1 ${110 + 88 * Math.cos(-72 * Math.PI / 180)} ${110 + 88 * Math.sin(-72 * Math.PI / 180)}" stroke="#22b07d" stroke-width="22" fill="none"/>
        <path d="M110 110 L${nx.toFixed(1)} ${ny.toFixed(1)}" stroke="${inZone ? '#22b07d' : '#d64533'}" stroke-width="9" stroke-linecap="round"/>
        <circle cx="110" cy="110" r="14" fill="#43302a"/>
        <text x="110" y="184" text-anchor="middle" font-family="Verdana" font-size="17" font-weight="900" fill="${inZone ? '#0f5f4a' : '#b4552f'}">${inZone ? 'IN THE GREEN!' : 'too cold…'}</text>
      </svg>
      <div id="dialBtns">
        <button type="button" data-nudge="-6">◀ colder</button>
        <button type="button" data-nudge="6">hotter ▶</button>
        <button type="button" class="go" id="releaseBtn">Release</button>
      </div>`;
    for (const b of p.querySelectorAll('[data-nudge]')) {
      b.addEventListener('click', () => nudge(Number(b.dataset.nudge)));
    }
    $('releaseBtn').addEventListener('click', releaseDial);
  }
}

function fmt(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
setInterval(() => {
  if (!S) return;
  $('clockHud').textContent = fmt((S.wonAt ?? Date.now()) - S.started);
}, 250);

function act(what) {
  if (S.locks.every(Boolean)) { say('Morning light pours in. <b>Miso</b> approves of you. Press <b>R</b> to play again.'); return; }
  const item = selected().id;
  switch (what) {
    case 'window':
      sfx.click();
      say('Clouds below, stars above, and the sun is <b>almost</b> up. The oven door is the only way out.');
      break;
    case 'board':
      sfx.click();
      say('Today’s starred bake, top to bottom: <b>7 · 3 · 8 · 5</b>. Hidden in plain sight, as all good recipes are.');
      break;
    case 'case':
      sfx.click();
      say(item === 'jam'
        ? 'You could glaze everything in the case. Focus — the <b>padlock</b> first.'
        : 'Croissants, muffins, donuts — all locked behind glass and good manners.');
      break;
    case 'shelf':
      sfx.click();
      say('Flour, sugar, cocoa, sprinkles. Nothing here unlocks anything, sadly.');
      break;
    case 'cat':
      sfx.meow();
      say(S.locks[0]
        ? '<b>Miso</b> purrs and glances at the <b>recipe board</b>, then at the keypad. Cats know things.'
        : '<b>Miso</b> kneads the air and stares at the <b>dough bowl</b>. Something glints in there…');
      break;
    case 'dough':
      if (S.keyTaken) { sfx.click(); say('Just dough now. It will be a fine loaf by sunrise.'); }
      else if (item === 'spoon') {
        S.keyTaken = true;
        replaceItem('spoon', { id: 'key', name: 'Brass Key' });
        sfx.stir(); setTimeout(() => sfx.key(), 180);
        say('You stir the dough and fish out a <b>Brass Key</b>! Someone baked it in for safekeeping. Try the <b>padlock</b>.');
      } else {
        sfx.click();
        say('Something brass glints in the dough. Select the <b>Wooden Spoon</b> (key 1) and stir.');
      }
      break;
    case 'padlock':
      if (S.locks[0]) { sfx.click(); say('Lock 1 is open. Two to go: <b>keypad</b>, then the <b>heat dial</b>.'); }
      else if (item === 'key') {
        S.locks[0] = true;
        sfx.unlock();
        say('<b>Click!</b> Lock 1 open. Now the <b>keypad</b> — the recipe board holds its four digits.');
      } else {
        sfx.wrong();
        say('A fat brass padlock. It wants a <b>key</b> — perhaps one hiding somewhere soft and doughy.');
      }
      break;
    case 'keypad':
      if (!S.locks[0]) { sfx.wrong(); say('The keypad is dark. The <b>padlock</b> must open before it wakes.'); }
      else if (S.locks[1]) { sfx.click(); say('The keypad glows green. A side hatch already gave up its <b>crank</b>.'); }
      else { S.panel = 'keypad'; S.code = ''; sfx.beep(); say('The keypad wakes. Four digits, top to bottom off the <b>recipe board</b>.'); }
      break;
    case 'dial':
      if (!S.locks[1]) { sfx.wrong(); say('The heat dial has no crank. The <b>keypad</b> hatch might hold one.'); }
      else if (S.locks[2]) { sfx.click(); say('Perfectly warm. Sunrise, served.'); }
      else if (!S.crankIn) {
        if (item === 'crank') {
          S.crankIn = true;
          replaceItem('crank', { id: 'mitt', name: 'Oven Mitt' });
          S.panel = 'dial';
          sfx.crank();
          say('The <b>crank</b> clicks into the dial socket. Nudge the needle into the <b>green zone</b> with ← →, then release.');
        } else { sfx.click(); say('An empty crank socket. Select the <b>Dial Crank</b> and fit it here.'); }
      } else { S.panel = 'dial'; sfx.click(); say('The needle waits. <b>Green zone</b>, then release.'); }
      break;
  }
  render();
}

function keypadInput(d) {
  if (d === 'back') { S.code = S.code.slice(0, -1); sfx.beep(); }
  else if (d === 'enter') { submitCode(); return; }
  else if (S.code.length < 4) { S.code += d; sfx.beep(); }
  render();
}

function submitCode() {
  if (S.code === CODE) {
    S.locks[1] = true;
    S.panel = null;
    replaceItem('pin', { id: 'crank', name: 'Dial Crank' });
    sfx.unlock();
    say('<b>Chime!</b> Lock 2 open — a hatch pops and out rolls a <b>Dial Crank</b>. Fit it to the <b>heat dial</b>.');
  } else {
    sfx.wrong();
    S.code = '';
    say('Buzz! Wrong recipe. Read the <b>starred digits</b> on the board, top to bottom.');
    render();
    $('panel').classList.add('shake');
    setTimeout(() => $('panel')?.classList.remove('shake'), 500);
    return;
  }
  render();
}

function nudge(d) {
  S.needle = Math.max(-80, Math.min(80, S.needle + d));
  sfx.crank();
  render();
}

function releaseDial() {
  if (Math.abs(S.needle) <= 18) {
    S.locks[2] = true;
    S.panel = null;
    S.wonAt = Date.now();
    sfx.win();
    say('The oven door swings wide and <b>sunrise</b> floods the bakery. You escaped — and breakfast is ready.');
  } else {
    sfx.wrong();
    say('Puff! Too cold — the door stays shut. Settle the needle in the <b>green zone</b> first.');
    render();
    $('panel').classList.add('shake');
    setTimeout(() => $('panel')?.classList.remove('shake'), 500);
    return;
  }
  render();
}

const HINTS = [
  'Hint: something brass glints in the <b>dough bowl</b>. Stir it with the spoon (key 1).',
  'Hint: use the <b>Brass Key</b> on the padlock at the oven’s foot.',
  'Hint: the keypad code is the <b>starred digits</b> on the recipe board, top to bottom.',
  'Hint: fit the <b>Dial Crank</b> to the heat dial, nudge with ← → into the green, then release.',
];
function hint() {
  const stage = !S.keyTaken ? 0 : !S.locks[0] ? 1 : !S.locks[1] ? 2 : 3;
  S.hints++;
  sfx.click();
  say(HINTS[stage]);
}

function restart() {
  S = fresh();
  sfx.pick();
  render();
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { S.panel = null; render(); return; }
  if (e.key === 'h' || e.key === 'H') { hint(); return; }
  if (e.key === 'r' || e.key === 'R') { restart(); return; }
  if (['1', '2', '3', '4'].includes(e.key) && S.panel !== 'keypad') {
    S.sel = Number(e.key) - 1; sfx.click(); render(); return;
  }
  if (S.panel === 'keypad') {
    if (/^[0-9]$/.test(e.key)) keypadInput(e.key);
    else if (e.key === 'Backspace') keypadInput('back');
    else if (e.key === 'Enter') keypadInput('enter');
  } else if (S.panel === 'dial') {
    if (e.key === 'ArrowLeft') nudge(-6);
    else if (e.key === 'ArrowRight') nudge(6);
    else if (e.key === 'Enter') releaseDial();
  }
});

$('hintBtn').addEventListener('click', hint);
$('restartBtn').addEventListener('click', restart);

// Boot: a fresh bakery, first render, timer already ticking.
document.title = 'Dawn Bakery — escape before sunrise';
S = fresh();
render();
