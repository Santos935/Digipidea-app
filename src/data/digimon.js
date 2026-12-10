// Digidex: built from the guide data so every entry says where the info comes from.
// It grows with each update until it covers every Digimon in all three games.
import { tsStarters, tsDungeons, tsBosses } from './timeStranger';
import { tsDlc } from './dlc';
import { csStarters, hmStarters } from './cyberSleuth';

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
csStarters.options.forEach((s) => add(s.name, 'CS', `Starter choice in the Prologue. ${s.note}`));
hmStarters.options.forEach((s) => add(s.name, 'HM', 'Starter choice at the beginning of the game.'));

export const digidex = Object.values(db).sort((a, b) => a.name.localeCompare(b.name));
export const GAME_LABEL = { TS: 'Time Stranger', CS: 'Cyber Sleuth', HM: "Hacker's Memory" };
