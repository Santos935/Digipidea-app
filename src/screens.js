import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { C, font } from './theme';
import { Card, Section, Bullet, Badge, DlcBadge, Expand, Check, Progress, Note } from './ui';
import { useChecked } from './storage';
import {
  tsOverview, tsStarters, tsMissions, tsBosses, tsCardBattle, tsChecklist, tsMissableNotes,
} from './data/timeStranger';
import { tsDlc, tsDlcNote } from './data/dlc';
import { csOverview, csStarters, hmOverview, hmStarters } from './data/cyberSleuth';
import { digidex, GAME_LABEL, STAGES } from './data/digimon';
import { csChapters, csBossTips, hmChapters, hmOverviewExtra } from './data/csStory';
import { craftingUnlock, digiEggs, spirits, armorHybrid } from './data/tsItems';

export const GAMES = {
  TS: { overview: tsOverview, starters: tsStarters, color: C.gold },
  CS: { overview: csOverview, starters: csStarters, color: C.ice },
  HM: { overview: hmOverview, starters: hmStarters, color: C.violet },
};

/* ---------------- Home ---------------- */
export function Home({ go }) {
  return (
    <View>
      <View style={s.hero}>
        <View style={s.stripes}>
          {[0, 1, 2].map((i) => <View key={i} style={s.stripe} />)}
        </View>
        <Text style={s.logo}>DIGIPIDEA</Text>
        <Text style={[font.body, { color: C.ice }]}>Your guide to Cyber Sleuth, Hacker's Memory & Time Stranger</Text>
      </View>

      <Pressable onPress={() => go('dungeons')} style={s.dcCard}>
        <Text style={s.dcKicker}>TIME STRANGER · 100% HELPER</Text>
        <Text style={s.dcTitle}>🌀 Dungeon Center</Text>
        <Text style={[font.body, { color: C.ice }]}>All 20 Outer Dungeons with step-by-step win guides, bosses, bonus crystals and the Problem Solver achievement.</Text>
        <Text style={s.dcGo}>Open ›</Text>
      </Pressable>

      <Section title="Games">
        {['TS', 'CS', 'HM'].map((g) => (
          <Card key={g} accent={GAMES[g].color} onPress={() => go('game', { game: g })}>
            <Text style={font.h2}>{GAMES[g].overview.short}</Text>
            <Text style={font.small}>{GAMES[g].overview.year} · {GAMES[g].overview.platforms}</Text>
          </Card>
        ))}
      </Section>

      <Section title="Quick access">
        <Card onPress={() => go('digidex')} accent={C.blue}>
          <Text style={font.h3}>🔎 Digidex</Text>
          <Text style={font.small}>Search Digimon across all three games, with DLC marked</Text>
        </Card>
        <Card onPress={() => go('areas')} accent={C.ice}>
          <Text style={font.h3}>🗺️ Time Stranger areas</Text>
          <Text style={font.small}>Which Digimon appear where, plus every chest</Text>
        </Card>
        <Card onPress={() => go('checklist')} accent={C.gold}>
          <Text style={font.h3}>🏆 Time Stranger 100% checklist</Text>
          <Text style={font.small}>Track your completion. Saved on your phone</Text>
        </Card>
      </Section>

      <Card onPress={() => go('about')}>
        <Text style={font.h3}>ℹ️ About & sources ›</Text>
        <Text style={font.small}>Digipidea v1.7 · what's covered and where the info comes from</Text>
      </Card>
      <Text style={[font.small, { textAlign: 'center', marginTop: 10 }]}>
        Fan-made guide. Not affiliated with Bandai Namco. Digimon is a trademark of its owners.
      </Text>
    </View>
  );
}

/* ---------------- Game hub ---------------- */
export function Game({ game, go }) {
  const g = GAMES[game];
  const o = g.overview;
  const items =
    game === 'TS'
      ? [
          ['starters', '🐾 Starter partners'],
          ['walkthrough', '📜 Walkthrough (42 missions)'],
          ['areas', '🗺️ Areas: Digimon & chests'],
          ['bosses', '⚔️ Bosses & weaknesses'],
          ['dungeons', '🌀 Dungeon Center (all 20 + super bosses)'],
          ['cards', '🃏 Card Battle (JUCG)'],
          ['checklist', '🏆 100% checklist'],
          ['eggs', '🥚 Digi-Eggs & Spirits (Armor/Hybrid)'],
          ['dlc', '💠 DLC Digimon'],
          ['digidex', '🔎 Digidex'],
        ]
      : game === 'CS'
      ? [
          ['starters', '🐾 Starter partners'],
          ['chapters', '📜 Walkthrough (Prologue + 20 chapters)'],
          ['csBosses', '⚔️ Bosses & weaknesses'],
          ['digidex', '🔎 Digidex'],
        ]
      : [
          ['starters', '🐾 Starter partners'],
          ['chapters', '📜 Walkthrough (18 chapters)'],
          ['hm100', '🏆 100%, memories & missables'],
          ['digidex', '🔎 Digidex'],
        ];
  return (
    <View>
      <Text style={font.h1}>{o.short}</Text>
      <Text style={[font.small, { marginBottom: 16 }]}>{o.year} · {o.platforms}</Text>
      <Card accent={g.color}>
        {o.facts.map((f, i) => <Bullet key={i}>{f}</Bullet>)}
        <Note color={C.ice}>{o.attributeTriangle}</Note>
      </Card>
      <Section title="Guides">
        {items.map(([screen, label], i) => (
          <Card key={i} onPress={() => go(screen, { game })}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={[font.h3, { flex: 1 }]}>{label}</Text>
              {screen === 'soon' ? <Badge label="NEXT UPDATE" color={C.cardHi} text={C.ice} /> : <Text style={{ color: C.ice }}>›</Text>}
            </View>
          </Card>
        ))}
      </Section>
    </View>
  );
}

export function About() {
  return (
    <View>
      <Text style={font.h1}>About Digipidea</Text>
      <Section title="What's covered">
        <Card>
          {[
            'Time Stranger: 42-mission walkthrough, 50+ bosses, 13 areas with Digimon & chests, all 20 Outer Dungeons with win guides, Ultimate Battles, card battle, Digi-Eggs & Spirits, DLC, 100% checklist, digivolution tree for ~420 Digimon.',
            'Cyber Sleuth: Prologue + 20 chapter walkthrough, bosses, Digimon per area, moves for 77 Digimon.',
            "Hacker's Memory: 18-chapter list with key tips, starters, missables, Memory Spinner tips.",
          ].map((x, i) => <Bullet key={i}>{x}</Bullet>)}
        </Card>
      </Section>
      <Section title="Not included yet">
        <Card accent={C.warn}>
          {[
            'Exact stat requirements for every Time Stranger digivolution (the game shows them on the Digivolve screen).',
            'Per-Digimon move lists for Time Stranger.',
            "Full step-by-step guides for Hacker's Memory chapters 3–18.",
          ].map((x, i) => <Bullet key={i} color={C.warn}>{x}</Bullet>)}
        </Card>
      </Section>
      <Section title="Sources">
        <Card>
          <Text style={font.body}>Compiled and rewritten from community guides: Game8, NightlyGamingBinge, Wikimon, PCGamesN, Insider Gaming, DBLTAP, Bloxodes and player reports (GameFAQs, PSNProfiles). When guides disagreed, the app says so.</Text>
        </Card>
      </Section>
    </View>
  );
}

export function ComingSoon() {
  return (
    <View>
      <Text style={font.h1}>Coming soon</Text>
      <Card>
        <Text style={font.body}>
          This section is being written and will arrive in an app update. The plan: full walkthroughs for every game, then every Digimon with moves and digivolution requirements, then items.
        </Text>
      </Card>
    </View>
  );
}

/* ---------------- Starters ---------------- */
export function Starters({ game }) {
  const st = GAMES[game].starters;
  return (
    <View>
      <Text style={font.h1}>Starter partners</Text>
      <Text style={[font.body, { marginVertical: 12 }]}>{st.intro}</Text>
      {st.options.map((o) => (
        <Card key={o.name} accent={GAMES[game].color}>
          <Text style={font.h2}>{o.name}</Text>
          {o.note ? <Text style={[font.body, { marginTop: 6 }]}>{o.note}</Text> : null}
        </Card>
      ))}
    </View>
  );
}

/* ---------------- Walkthrough ---------------- */
export function Walkthrough({ go }) {
  const [done, toggle] = useChecked('ts-missions');
  return (
    <View>
      <Text style={font.h1}>Walkthrough</Text>
      <Text style={[font.small, { marginBottom: 12 }]}>Tap a mission to open it. Tick it off when you finish it.</Text>
      <Progress value={done.size} total={tsMissions.length} />
      {tsMissions.map((m) => (
        <Expand
          key={m.n}
          accent={done.has(m.n) ? C.gold : C.border}
          title={
            <View>
              <Text style={[font.small, { color: C.gold }]}>MISSION {m.n}</Text>
              <Text style={font.h3}>{m.name}</Text>
              {m.area ? <Text style={font.small}>📍 {m.area}</Text> : null}
            </View>
          }
        >
          {m.steps ? (
            m.steps.map((st, i) => (
              <View key={i} style={s.step}>
                <Text style={s.stepNum}>{i + 1}</Text>
                <Text style={[font.body, { flex: 1 }]}>{st}</Text>
              </View>
            ))
          ) : (
            <Note color={C.ice}>Step-by-step guide for this mission is coming in an update.</Note>
          )}
          {m.tips ? m.tips.map((t, i) => <Bullet key={i} color={C.gold}>{t}</Bullet>) : null}
          {m.bosses ? (
            <View style={{ marginTop: 8 }}>
              <Text style={[font.small, { color: C.gold, marginBottom: 6 }]}>BOSSES</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                {m.bosses.map((b) => (
                  <Pressable key={b} onPress={() => go('bosses', { focus: b })} style={s.chip}>
                    <Text style={{ color: C.snow, fontWeight: '700' }}>{b} ›</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ) : null}
          <Check checked={done.has(m.n)} onToggle={() => toggle(m.n)}>Mission complete</Check>
        </Expand>
      ))}
    </View>
  );
}

/* ---------------- Digi-Eggs & Spirits ---------------- */
export function EggsSpirits({ go }) {
  return (
    <View>
      <Text style={font.h1}>Digi-Eggs & Spirits</Text>
      <Text style={[font.small, { marginBottom: 12 }]}>Armor and Hybrid digivolutions in Time Stranger</Text>
      <Section title="How crafting works"><Card accent={C.gold}>{craftingUnlock.map((c, i) => <Bullet key={i}>{c}</Bullet>)}</Card></Section>
      <Section title="Spirits (Hybrid)">
        {spirits.map((sp) => (
          <Card key={sp.name} accent={sp.name.includes('Light') ? C.violet : C.warn}>
            <Text style={font.h3}>{sp.name}</Text>
            <Text style={[font.body, { marginTop: 4 }]}><Text style={s.label}>Materials: </Text>{sp.mats} · 10,000 yen</Text>
            <Text style={[font.body, { marginTop: 4 }]}><Text style={s.label}>Unlocks: </Text>{sp.evo}</Text>
            <Text style={[font.small, { marginTop: 4 }]}>🛒 {sp.where}</Text>
          </Card>
        ))}
      </Section>
      <Section title="Digi-Eggs (Armor)">
        {digiEggs.map((e) => (
          <Card key={e.name}>
            <Text style={font.h3}>{e.name}</Text>
            <Text style={[font.body, { marginTop: 4 }]}><Text style={s.label}>Materials: </Text>{e.mats} · 10,000 yen</Text>
            <Text style={[font.body, { marginTop: 4 }]}><Text style={s.label}>Unlocks: </Text>{e.evo} (Agent Rank {e.rank}+)</Text>
          </Card>
        ))}
      </Section>
      <Section title="All Armor & Hybrid Digimon">
        {armorHybrid.map(([n, st, from, , req]) => (
          <Card key={n} onPress={() => go('digimon', { name: n })} accent={st === 'Armor' ? C.gold : C.violet}>
            <Text style={font.h3}>{n} ›</Text>
            <Text style={font.small}>{st} · from {from.join(' / ')} · {req}</Text>
          </Card>
        ))}
      </Section>
    </View>
  );
}

/* ---------------- CS / HM chapters ---------------- */
export function Chapters({ game }) {
  const list = game === 'CS' ? csChapters : hmChapters;
  const [done, toggle] = useChecked(`${game}-chapters`);
  return (
    <View>
      <Text style={font.h1}>Walkthrough</Text>
      <Text style={[font.small, { marginBottom: 12 }]}>{GAMES[game].overview.short} · tap a chapter to open it</Text>
      <Progress value={done.size} total={list.length} />
      {list.map((c) => (
        <Expand
          key={c.n}
          accent={done.has(c.n) ? C.gold : C.border}
          title={
            <View>
              <Text style={[font.small, { color: GAMES[game].color }]}>{c.n === 0 ? 'PROLOGUE' : `CHAPTER ${c.n}`}</Text>
              <Text style={font.h3}>{c.name}</Text>
              {c.area ? <Text style={font.small}>📍 {c.area}</Text> : null}
            </View>
          }
        >
          {c.steps ? c.steps.map((st, i) => (
            <View key={i} style={s.step}><Text style={s.stepNum}>{i + 1}</Text><Text style={[font.body, { flex: 1 }]}>{st}</Text></View>
          )) : <Note color={C.ice}>Follow the red (story) case on the case board. Red cases are the main story; blue, yellow and green ones are optional.</Note>}
          {c.tips ? c.tips.map((tp, i) => <Bullet key={i} color={C.gold}>{tp}</Bullet>) : null}
          {c.bosses ? (
            <View style={{ marginTop: 6 }}>
              <Text style={[s.label, { marginBottom: 4 }]}>BOSSES</Text>
              {c.bosses.map((b) => <Bullet key={b} color={C.warn}>{b}{csBossTips[b] ? ` · ${csBossTips[b]}` : ''}</Bullet>)}
            </View>
          ) : null}
          {c.digimon ? (
            <View style={{ marginTop: 6 }}>
              <Text style={[s.label, { marginBottom: 4 }]}>DIGIMON HERE</Text>
              {Object.entries(c.digimon).map(([area, ds]) => <Bullet key={area}>{area}: {ds.join(', ')}</Bullet>)}
            </View>
          ) : null}
          <Check checked={done.has(c.n)} onToggle={() => toggle(c.n)}>Chapter complete</Check>
        </Expand>
      ))}
    </View>
  );
}

export function CsBosses() {
  const rows = [];
  csChapters.forEach((c) => (c.bosses || []).forEach((b) => rows.push({ b, c })));
  return (
    <View>
      <Text style={font.h1}>Cyber Sleuth bosses</Text>
      <Note color={C.ice}>Vaccine hits Virus for double damage, Virus hits Data, Data hits Vaccine. Check every boss with Analyze, then bring the right attribute.</Note>
      {rows.map(({ b, c }, i) => (
        <Card key={i} accent={csBossTips[b] ? C.warn : C.border}>
          <Text style={font.h3}>{b}</Text>
          <Text style={font.small}>{c.n === 0 ? 'Prologue' : `Chapter ${c.n}`} · {c.name}</Text>
          {csBossTips[b] ? <Text style={[font.body, { marginTop: 6 }]}>{csBossTips[b]}</Text> : null}
        </Card>
      ))}
    </View>
  );
}

export function Hm100() {
  return (
    <View>
      <Text style={font.h1}>Hacker's Memory 100%</Text>
      <Section title="Good to know"><Card>{hmOverviewExtra.facts.map((f, i) => <Bullet key={i}>{f}</Bullet>)}</Card></Section>
      <Section title="Missables"><Card accent={C.warn}>{hmOverviewExtra.missables.map((f, i) => <Bullet key={i} color={C.warn}>{f}</Bullet>)}</Card></Section>
    </View>
  );
}

/* ---------------- Bosses ---------------- */
export function Bosses({ focus }) {
  return (
    <View>
      <Text style={font.h1}>Bosses</Text>
      <Text style={[font.small, { marginBottom: 12 }]}>Weaknesses and how to beat them.</Text>
      {tsBosses.map((b) => (
        <Expand
          key={b.name}
          initial={focus === b.name}
          accent={b.dlc ? C.dlc : C.blue}
          title={
            <View>
              <Text style={font.h3}>{b.name}</Text>
              {b.mission ? <Text style={font.small}>{b.mission}</Text> : null}
            </View>
          }
          right={b.dlc ? <DlcBadge /> : null}
        >
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8 }}>
            {b.attribute ? <Badge label={b.attribute.toUpperCase()} color={C.cardHi} text={C.ice} /> : null}
            {b.level ? <Badge label={`LV ${b.level}`} color={C.cardHi} text={C.gold} /> : null}
          </View>
          {b.weak ? (
            <Text style={[font.body, { marginBottom: 8 }]}>
              <Text style={{ color: C.gold, fontWeight: '800' }}>Weak to: </Text>{b.weak}
            </Text>
          ) : null}
          {b.tips ? b.tips.map((t, i) => <Bullet key={i}>{t}</Bullet>) : <Note>Use Analyze at the start of the fight to check its weaknesses.</Note>}
        </Expand>
      ))}
    </View>
  );
}

/* ---------------- Card battle ---------------- */
export function Cards() {
  const cb = tsCardBattle;
  return (
    <View>
      <Text style={font.h1}>Card Battle</Text>
      <Text style={[font.small, { marginBottom: 12 }]}>Jogmon Ultimate Card Game (JUCG) · 451 cards to collect</Text>
      <Section title="How to unlock"><Card accent={C.gold}><Text style={font.body}>{cb.unlock}</Text></Card></Section>
      <Section title="Rules"><Card>{cb.rules.map((r, i) => <Bullet key={i}>{r}</Bullet>)}</Card></Section>
      <Section title="Bonus card combos"><Card accent={C.violet}>{cb.combos.map((r, i) => <Bullet key={i} color={C.violet}>{r}</Bullet>)}</Card></Section>
      <Section title="Rewards per match">
        <Card>
          {cb.rewards.map((r) => (
            <View key={r.won} style={s.row}>
              <Text style={[font.body, { flex: 1 }]}>Win {r.won}</Text>
              <Text style={[font.body, { color: C.gold, fontWeight: '800' }]}>{r.cards}</Text>
            </View>
          ))}
          <Note color={C.ice}>{cb.rewardNote}</Note>
        </Card>
      </Section>
      <Section title="Getting every card"><Card>{cb.getCards.map((r, i) => <Bullet key={i}>{r}</Bullet>)}</Card></Section>
      <Section title={cb.cardKing.name}>
        <Card accent={C.gold}>
          {cb.cardKing.how.map((r, i) => (
            <View key={i} style={s.step}><Text style={s.stepNum}>{i + 1}</Text><Text style={[font.body, { flex: 1 }]}>{r}</Text></View>
          ))}
          <Text style={[font.body, { marginTop: 6 }]}><Text style={s.label}>Rewards: </Text>{cb.cardKing.rewards}</Text>
        </Card>
      </Section>
      <Section title="Where to find card players" sub="They show up as card icons on your map.">
        <Expand title="8 Years Ago" right={<Badge label={`${cb.opponents8YearsAgo.length}`} />}>
          {cb.opponents8YearsAgo.map((p) => <Bullet key={p}>{p}</Bullet>)}
        </Expand>
        <Expand title="Present Day" right={<Badge label={`${cb.opponentsPresent.length}`} />}>
          {cb.opponentsPresent.map((p) => <Bullet key={p}>{p}</Bullet>)}
        </Expand>
      </Section>
    </View>
  );
}

/* ---------------- Checklist ---------------- */
export function Checklist({ go }) {
  const [done, toggle] = useChecked('ts-100');
  const groups = [...new Set(tsChecklist.map((c) => c.group))];
  return (
    <View>
      <Text style={font.h1}>100% Checklist</Text>
      <Text style={[font.small, { marginBottom: 12 }]}>Time Stranger · your progress is saved on this phone</Text>
      <Progress value={done.size} total={tsChecklist.length} />
      {groups.map((g) => (
        <Section key={g} title={g}>
          <Card>
            {tsChecklist.filter((c) => c.group === g).map((c) => (
              <Check key={c.id} checked={done.has(c.id)} onToggle={() => toggle(c.id)}>{c.text}</Check>
            ))}
          </Card>
        </Section>
      ))}
      <Card onPress={() => go('dungeons')} accent={C.ice}>
        <Text style={font.h3}>Open the Dungeon Center ›</Text>
      </Card>
      <Section title="Missables? Good news">
        <Card accent={C.good}>{tsMissableNotes.map((m, i) => <Bullet key={i} color={C.good}>{m}</Bullet>)}</Card>
      </Section>
      <Note>Guides disagree on whether the 3 paid DLC Halls (EXP, Gold, Materials) count toward 100%. They're endless grinding rooms, so most players don't count them.</Note>
    </View>
  );
}

/* ---------------- DLC ---------------- */
export function Dlc() {
  return (
    <View>
      <Text style={font.h1}>DLC Digimon</Text>
      <Text style={[font.body, { marginVertical: 12 }]}>{tsDlcNote}</Text>
      {tsDlc.map((p) => (
        <Card key={p.pack} accent={C.dlc}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={[font.h3, { flex: 1 }]}>{p.pack}</Text>
            <DlcBadge />
          </View>
          <Text style={[font.small, { marginVertical: 6 }]}>{p.how}</Text>
          {p.digimon.map((d) => <Bullet key={d} color={C.dlc}>{d}</Bullet>)}
        </Card>
      ))}
    </View>
  );
}

/* ---------------- Digidex ---------------- */
export function Digidex({ game: initialGame, go }) {
  const [q, setQ] = useState('');
  const [game, setGame] = useState(initialGame || 'ALL');
  const [dlcOnly, setDlcOnly] = useState(false);
  const [stage, setStage] = useState('ALL');
  const list = useMemo(
    () =>
      digidex.filter(
        (d) =>
          (game === 'ALL' || d.games.includes(game)) &&
          (stage === 'ALL' || d.stage === stage) &&
          (!dlcOnly || d.dlc) &&
          d.name.toLowerCase().includes(q.trim().toLowerCase())
      ),
    [q, game, dlcOnly, stage]
  );
  return (
    <View>
      <Text style={font.h1}>Digidex</Text>
      <TextInput
        value={q}
        onChangeText={setQ}
        placeholder="Search Digimon…"
        placeholderTextColor={C.steelDark}
        style={s.search}
      />
      <View style={[s.tabs, { flexWrap: 'wrap' }]}>
        {['ALL', 'TS', 'CS', 'HM'].map((k) => (
          <Pressable key={k} onPress={() => setGame(k)} style={[s.tab, game === k && s.tabOn]}>
            <Text style={[s.tabText, game === k && { color: C.bg }]}>{k === 'ALL' ? 'All' : GAME_LABEL[k]}</Text>
          </Pressable>
        ))}
        <Pressable onPress={() => setDlcOnly(!dlcOnly)} style={[s.tab, dlcOnly && { backgroundColor: C.dlc, borderColor: C.dlc }]}>
          <Text style={[s.tabText, dlcOnly && { color: C.snow }]}>DLC only</Text>
        </Pressable>
      </View>
      <View style={[s.tabs, { flexWrap: 'wrap' }]}>
        {['ALL', ...STAGES].map((k) => (
          <Pressable key={k} onPress={() => setStage(k)} style={[s.tab, { paddingHorizontal: 10, paddingVertical: 5 }, stage === k && { backgroundColor: C.gold, borderColor: C.gold }]}>
            <Text style={[s.tabText, { fontSize: 12, color: stage === k ? C.bg : C.gold }]}>{k === 'ALL' ? 'All stages' : k}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={[font.small, { marginBottom: 10 }]}>{list.length} Digimon</Text>
      {list.map((d) => (
        <Card key={d.name} onPress={() => go('digimon', { name: d.name })} accent={d.dlc ? C.dlc : C.blue}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={[font.h3, { flex: 1 }]}>{d.name}</Text>
            {d.dlc ? <DlcBadge /> : null}
          </View>
          <View style={{ flexDirection: 'row', marginTop: 6, flexWrap: 'wrap' }}>
            {d.stage ? <Badge label={d.stage} color={C.bg2} text={C.gold} /> : null}
            {d.games.map((g) => <Badge key={g} label={GAME_LABEL[g]} color={C.cardHi} text={GAMES[g].color} />)}
          </View>
        </Card>
      ))}
    </View>
  );
}

function EvoChips({ names, go }) {
  if (!names || !names.length) return <Text style={font.small}>None</Text>;
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
      {names.map((n) => (
        <Pressable key={n} onPress={() => go('digimon', { name: n })} style={s.chip}>
          <Text style={{ color: C.snow, fontWeight: '700' }}>{n} ›</Text>
        </Pressable>
      ))}
    </View>
  );
}

export function DigimonDetail({ name, go }) {
  const d = digidex.find((x) => x.name === name);
  if (!d) return <Text style={font.body}>Not found.</Text>;
  return (
    <View>
      <Text style={font.h1}>{d.name}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginVertical: 10 }}>
        {d.dlc ? <DlcBadge /> : null}
        {d.stage ? <Badge label={d.stage} color={C.bg2} text={C.gold} /> : null}
        {d.attribute ? <Badge label={d.attribute.toUpperCase()} color={C.cardHi} text={C.ice} /> : null}
        {d.games.map((g) => <Badge key={g} label={GAME_LABEL[g]} color={C.cardHi} text={GAMES[g].color} />)}
      </View>
      {d.dlc ? <Note color={C.dlc}>DLC Digimon · {d.dlcPack}. Needs that pack installed.</Note> : null}
      <Section title="How to get it">
        {d.notes.length === 0 ? <Text style={font.small}>Digivolve it from one of the Digimon below.</Text> : null}
        {d.notes.map((n, i) => (
          <Card key={i} accent={GAMES[n.game].color}>
            <Text style={[font.small, { color: GAMES[n.game].color, marginBottom: 4 }]}>{GAME_LABEL[n.game]}</Text>
            <Text style={font.body}>{n.text}</Text>
          </Card>
        ))}
      </Section>
      {d.csMoves ? (
        <Section title="Moves (Cyber Sleuth & Hacker's Memory)">
          <Card accent={C.ice}>
            {d.csMoves.map((m, i) => <Bullet key={m} color={i === 0 ? C.gold : C.ice}>{m}{i === 0 ? '  ★ signature' : ''}</Bullet>)}
          </Card>
        </Section>
      ) : null}
      {d.from || d.to ? (
        <Section title="Digivolutions (Time Stranger)">
          <Card accent={C.ice}>
            <Text style={[s.label, { marginBottom: 6 }]}>⬅ DIGIVOLVES FROM</Text>
            <EvoChips names={d.from} go={go} />
            <Text style={[s.label, { marginTop: 10, marginBottom: 6 }]}>➡ DIGIVOLVES TO</Text>
            <EvoChips names={d.to} go={go} />
          </Card>
          {d.req ? <Note color={C.gold}>Requirement: {d.req}</Note> : null}
          <Note color={C.ice}>Exact level and stat requirements show in-game on the Digivolve screen when you select this Digimon.</Note>
        </Section>
      ) : null}

    </View>
  );
}

const s = StyleSheet.create({
  dcCard: { backgroundColor: C.cardHi, borderRadius: 22, padding: 20, marginBottom: 24, borderWidth: 2, borderColor: C.gold },
  dcKicker: { color: C.gold, fontWeight: '900', letterSpacing: 2, fontSize: 11 },
  dcTitle: { color: C.snow, fontWeight: '900', fontSize: 28, marginVertical: 6 },
  dcGo: { color: C.gold, fontWeight: '900', marginTop: 10, fontSize: 16 },
  hero: {
    backgroundColor: C.card, borderRadius: 24, padding: 22, marginBottom: 24,
    borderWidth: 1, borderColor: C.border, overflow: 'hidden',
  },
  stripes: { position: 'absolute', right: -20, top: -10, flexDirection: 'row', transform: [{ rotate: '20deg' }] },
  stripe: { width: 18, height: 180, backgroundColor: C.blue, opacity: 0.35, marginLeft: 14, borderRadius: 9 },
  logo: { fontSize: 38, fontWeight: '900', color: C.snow, letterSpacing: 4, marginBottom: 6, textShadowColor: C.blue, textShadowRadius: 12 },
  step: { flexDirection: 'row', marginBottom: 8 },
  stepNum: {
    width: 24, height: 24, borderRadius: 12, backgroundColor: C.blue, color: C.snow,
    textAlign: 'center', lineHeight: 24, fontWeight: '900', marginRight: 10, fontSize: 12, overflow: 'hidden',
  },
  chip: { backgroundColor: C.cardHi, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 6, marginRight: 6, marginBottom: 6, borderWidth: 1, borderColor: C.border },
  label: { color: C.gold, fontWeight: '800' },
  tabs: { flexDirection: 'row', marginBottom: 12 },
  tab: { borderWidth: 1, borderColor: C.ice, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 7, marginRight: 8, marginBottom: 8 },
  tabOn: { backgroundColor: C.ice },
  tabText: { color: C.ice, fontWeight: '800', fontSize: 13 },
  row: { flexDirection: 'row', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: C.border },
  search: {
    backgroundColor: C.bg2, borderRadius: 14, borderWidth: 1, borderColor: C.border, color: C.snow,
    paddingHorizontal: 14, paddingVertical: 12, fontSize: 16, marginVertical: 12,
  },
});
