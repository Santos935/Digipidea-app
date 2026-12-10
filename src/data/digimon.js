// Digidex: built from the guide data so every entry says where the info comes from.
// It grows with each update until it covers every Digimon in all three games.
import { tsStarters, tsDungeons, tsBosses } from './timeStranger';
import { tsDlc } from './dlc';
import { csStarters, hmStarters } from './cyberSleuth';
import { areas } from './areas';
import { tsEvolutions } from './tsEvolutions';
import { csChapters, hmDigimonLocations } from './csStory';
import { armorHybrid } from './tsItems';
import { csMoves } from './csMoves';

const db = {};
function add(name, game, note, extra = {}) {
  const key = name.toLowerCase();
  if (!db[key]) db[key] = { name, games: [], notes: [], dlc: false, dlcPack: null };
  const e = db[key];
  if (!e.games.includes(game)) e.games.push(game);
  if (note) e.notes.push({ game, text: note });
  if (extra.dlc) { e.dlc = true; e.dlcPack = extra.dlcPack; }
  if (extra.attribute && !e.attribute) e.attribute = extra.attribute;
}

tsStarters.options.forEach((s) => add(s.name, 'TS', `Starter choice in the first mission (ADAMAS). ${s.note}`));
tsDungeons.forEach((d) => add(d.reward, 'TS', `Reward for clearing the Outer Dungeon "${d.name}" (${d.where}).`));
tsBosses.forEach((b) => {
  add(b.name, 'TS', `Boss${b.mission ? ` in "${b.mission}"` : ''}. Weak to: ${b.weak || 'see Bosses guide'}.`, {
    attribute: b.attribute,
    dlc: b.dlc,
    dlcPack: b.dlc ? 'Episode Pack DLC' : null,
  });
});
tsDlc.forEach((p) => p.digimon.forEach((n) => add(n, 'TS', `DLC from "${p.pack}". ${p.how}`, { dlc: true, dlcPack: p.pack })));
areas.forEach((a) => a.subs.forEach((z) => z.digimon.forEach((d) => {
  const n = d.replace(/ \(rare\)$/, '');
  add(n, 'TS', `Found in ${a.name}: ${z.name}${/rare/.test(d) ? ' (rare spawn)' : ''}.`);
})));
csChapters.forEach((c) => Object.entries(c.digimon || {}).forEach(([area, ds]) => ds.forEach((d) =>
  add(d, 'CS', `Found in ${area} (${c.n === 0 ? 'Prologue' : `Chapter ${c.n}`}).`))));
hmDigimonLocations.forEach(([d, where]) => add(d, 'HM', `Found in ${where}.`));
csStarters.options.forEach((s) => add(s.name, 'CS', `Starter choice in the Prologue. ${s.note}`));
hmStarters.options.forEach((s) => add(s.name, 'HM', 'Starter choice at the beginning of the game.'));

// Digivolution paths
const STAGE_ORDER = ['In-Training I', 'In-Training II', 'Rookie', 'Champion', 'Ultimate', 'Mega', 'Mega+ / Special', 'Armor', 'Hybrid'];
tsEvolutions.forEach(([name, stage, from, to]) => {
  add(name, 'TS');
  const e = db[name.toLowerCase()];
  e.stage = stage; e.from = from; e.to = to;
});
armorHybrid.forEach(([name, stage, from, to, req]) => {
  add(name, 'TS');
  const e = db[name.toLowerCase()];
  e.stage = stage; e.from = from; e.to = to; e.req = req;
  from.forEach((f) => {
    const p = db[f.toLowerCase()];
    if (p) { p.to = p.to || []; if (!p.to.includes(name)) p.to.push(name); }
  });
});
tsEvolutions.forEach(([name, , , to]) => to.forEach((t) => {
  const k = t.toLowerCase();
  if (!db[k] || !db[k].stage) {
    add(t, 'TS');
    const e = db[k];
    e.stage = 'Mega+ / Special';
    e.from = e.from || [];
    if (!e.from.includes(name)) e.from.push(name);
    e.to = e.to || [];
  }
}));
Object.entries(csMoves).forEach(([n, mv]) => {
  add(n, 'CS');
  db[n.toLowerCase()].csMoves = mv;
});
export const STAGES = STAGE_ORDER;

export const digidex = Object.values(db).sort((a, b) => a.name.localeCompare(b.name));
export const GAME_LABEL = { TS: 'Time Stranger', CS: 'Cyber Sleuth', HM: "Hacker's Memory" };
