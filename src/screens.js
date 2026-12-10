import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { C, font } from './theme';
import { Card, Section, Bullet, Badge, DlcBadge, Expand, Check, Progress, Note } from './ui';
import { useChecked } from './storage';
import {
  tsOverview, tsStarters, tsMissions, tsBosses, tsDungeonTypes, tsDungeons, tsDungeonOrder,
  tsSpecialDungeons, tsCardBattle, tsChecklist,
} from './data/timeStranger';
import { tsDlc, tsDlcNote } from './data/dlc';
import { csOverview, csStarters, hmOverview, hmStarters } from './data/cyberSleuth';
import { digidex, GAME_LABEL } from './data/digimon';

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
        <Card onPress={() => go('checklist')} accent={C.gold}>
          <Text style={font.h3}>🏆 Time Stranger 100% checklist</Text>
          <Text style={font.small}>Track your completion. Saved on your phone</Text>
        </Card>
        <Card onPress={() => go('dungeons')} accent={C.ice}>
          <Text style={font.h3}>🌀 Outer Dungeons</Text>
          <Text style={font.small}>All 20, where they are, how to clear them, rewards</Text>
        </Card>
      </Section>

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
          ['bosses', '⚔️ Bosses & weaknesses'],
          ['dungeons', '🌀 Outer Dungeons'],
          ['cards', '🃏 Card Battle (JUCG)'],
          ['checklist', '🏆 100% checklist'],
          ['dlc', '💠 DLC Digimon'],
          ['digidex', '🔎 Digidex'],
        ]
      : [
          ['starters', '🐾 Starter partners'],
          ['digidex', '🔎 Digidex'],
          ['soon', '📜 Walkthrough'],
          ['soon', '⚔️ Bosses & weaknesses'],
          ['soon', '🧪 Moves & items'],
          ['soon', '💠 DLC Digimon'],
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
          {b.tips ? b.tips.map((t, i) => <Bullet key={i}>{t}</Bullet>) : <Note>Strategy coming in an update.</Note>}
        </Expand>
      ))}
    </View>
  );
}

/* ---------------- Dungeons ---------------- */
export function Dungeons() {
  const [done, toggle] = useChecked('ts-dungeons');
  const [view, setView] = useState('type');
  const byId = Object.fromEntries(tsDungeons.map((d) => [d.id, d]));
  const list = view === 'order' ? tsDungeonOrder.map((id) => byId[id]) : tsDungeons;
  return (
    <View>
      <Text style={font.h1}>Outer Dungeons</Text>
      <Text style={[font.body, { marginVertical: 10 }]}>
        Optional challenge portals that unlock once you reach the Digital World. Clearing all 20 is needed for 100% and the "Problem Solver" trophy. Each one rewards money, items and a rare Digimon.
      </Text>
      <Progress value={done.size} total={tsDungeons.length} />

      <Section title="How each type works">
        {tsDungeonTypes.map((t) => (
          <Card key={t.type}>
            <Text style={font.h3}>{t.type}</Text>
            <Text style={[font.body, { marginTop: 4 }]}>{t.how}</Text>
          </Card>
        ))}
      </Section>

      <Section title="All dungeons">
        <View style={s.tabs}>
          {[['type', 'By type'], ['order', 'Suggested order']].map(([k, l]) => (
            <Pressable key={k} onPress={() => setView(k)} style={[s.tab, view === k && s.tabOn]}>
              <Text style={[s.tabText, view === k && { color: C.bg }]}>{l}</Text>
            </Pressable>
          ))}
        </View>
        {list.map((d, i) => (
          <Expand
            key={d.id}
            accent={done.has(d.id) ? C.gold : C.border}
            title={
              <View>
                {view === 'order' ? <Text style={[font.small, { color: C.gold }]}>#{i + 1}</Text> : null}
                <Text style={font.h3}>{d.name}</Text>
                <Text style={font.small}>Reward Digimon: {d.reward}</Text>
              </View>
            }
          >
            <Text style={font.body}><Text style={s.label}>Where: </Text>{d.where}</Text>
            {d.access ? <Text style={[font.body, { marginTop: 6 }]}><Text style={s.label}>How to get there: </Text>{d.access}</Text> : null}
            <Text style={[font.body, { marginTop: 6 }]}>
              <Text style={s.label}>How to clear: </Text>
              {tsDungeonTypes.find((t) => t.type.toLowerCase().includes(d.type.toLowerCase().split(' ')[0]))?.how}
            </Text>
            <Check checked={done.has(d.id)} onToggle={() => toggle(d.id)}>Cleared</Check>
          </Expand>
        ))}
        <Note>
          Guides disagree on a few locations and rewards (for example, one lists Speed is Victory 1 as Witchmon and 2 as Lalamon). If something doesn't match your game, trust what you see on the portal.
        </Note>
      </Section>

      <Section title="Special">
        {tsSpecialDungeons.map((d) => (
          <Card key={d.name} accent={d.dlc ? C.dlc : C.violet}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
              <Text style={[font.h3, { flex: 1 }]}>{d.name}</Text>
              {d.dlc ? <DlcBadge /> : null}
            </View>
            <Text style={font.body}>{d.detail}</Text>
          </Card>
        ))}
      </Section>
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
        <Text style={font.h3}>Track each Outer Dungeon ›</Text>
      </Card>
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
  const list = useMemo(
    () =>
      digidex.filter(
        (d) =>
          (game === 'ALL' || d.games.includes(game)) &&
          (!dlcOnly || d.dlc) &&
          d.name.toLowerCase().includes(q.trim().toLowerCase())
      ),
    [q, game, dlcOnly]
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
      <Text style={[font.small, { marginBottom: 10 }]}>{list.length} Digimon · the full database grows with each update</Text>
      {list.map((d) => (
        <Card key={d.name} onPress={() => go('digimon', { name: d.name })} accent={d.dlc ? C.dlc : C.blue}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={[font.h3, { flex: 1 }]}>{d.name}</Text>
            {d.dlc ? <DlcBadge /> : null}
          </View>
          <View style={{ flexDirection: 'row', marginTop: 6 }}>
            {d.games.map((g) => <Badge key={g} label={GAME_LABEL[g]} color={C.cardHi} text={GAMES[g].color} />)}
          </View>
        </Card>
      ))}
    </View>
  );
}

export function DigimonDetail({ name }) {
  const d = digidex.find((x) => x.name === name);
  if (!d) return <Text style={font.body}>Not found.</Text>;
  return (
    <View>
      <Text style={font.h1}>{d.name}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginVertical: 10 }}>
        {d.dlc ? <DlcBadge /> : null}
        {d.attribute ? <Badge label={d.attribute.toUpperCase()} color={C.cardHi} text={C.ice} /> : null}
        {d.games.map((g) => <Badge key={g} label={GAME_LABEL[g]} color={C.cardHi} text={GAMES[g].color} />)}
      </View>
      {d.dlc ? <Note color={C.dlc}>DLC Digimon · {d.dlcPack}. Needs that pack installed.</Note> : null}
      <Section title="How to get it">
        {d.notes.map((n, i) => (
          <Card key={i} accent={GAMES[n.game].color}>
            <Text style={[font.small, { color: GAMES[n.game].color, marginBottom: 4 }]}>{GAME_LABEL[n.game]}</Text>
            <Text style={font.body}>{n.text}</Text>
          </Card>
        ))}
      </Section>
      <Section title="Moves & digivolutions">
        <Card><Text style={font.body}>Moves, digivolution paths and requirements for this Digimon are coming in an update.</Text></Card>
      </Section>
    </View>
  );
}

const s = StyleSheet.create({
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
