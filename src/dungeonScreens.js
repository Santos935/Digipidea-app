import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { C, font } from './theme';
import { Card, Section, Bullet, Badge, Expand, Check, Progress, Note } from './ui';
import { useChecked } from './storage';
import { achievementGuide, typeGuides, dungeonList, ultimateBattles } from './data/dungeons';
import { tsDungeonOrder } from './data/timeStranger';

const TYPE_ICON = { Protect: '🍖', 'Time Attack': '⏱️', Survive: '🛡️', Speed: '🏁', 'Fight Ultimate': '⚔️' };
const TYPES = ['Protect', 'Time Attack', 'Survive', 'Speed', 'Fight Ultimate'];

export function DungeonCenter({ go }) {
  const [cleared] = useChecked('ts-dungeons');
  const [bonus] = useChecked('ts-dungeon-bonus');
  const [view, setView] = useState('type');
  const byId = Object.fromEntries(dungeonList.map((d) => [d.id, d]));

  const row = (d, idx) => (
    <Card key={d.id} onPress={() => go('dungeon', { id: d.id })} accent={cleared.has(d.id) ? C.gold : C.border}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <View style={{ flex: 1 }}>
          {idx != null ? <Text style={[font.small, { color: C.gold }]}>#{idx + 1}</Text> : null}
          <Text style={font.h3}>{d.name}</Text>
          <Text style={font.small}>Reward: {d.reward.split(' · ')[0]}</Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          {cleared.has(d.id) ? <Badge label="CLEARED" color={C.gold} text={C.bg} /> : null}
          {bonus.has(d.id) ? <View style={{ marginTop: 4 }}><Badge label="BONUS ✓" color={C.violet} /></View> : null}
        </View>
        <Text style={{ color: C.ice, marginLeft: 8, fontSize: 18 }}>›</Text>
      </View>
    </Card>
  );

  return (
    <View>
      <View style={s.banner}>
        <Text style={s.bannerKicker}>TIME STRANGER</Text>
        <Text style={s.bannerTitle}>Dungeon Center</Text>
        <Text style={[font.body, { color: C.ice }]}>Every Outer Dungeon: where it is, what to bring, and exactly how to win.</Text>
      </View>

      <Text style={[font.small, { color: C.snow, marginBottom: 4 }]}>Cleared</Text>
      <Progress value={cleared.size} total={dungeonList.length} />
      <Text style={[font.small, { color: C.snow, marginBottom: 4 }]}>Bonus crystals</Text>
      <Progress value={bonus.size} total={dungeonList.length} />

      <Section title="Achievements">
        {achievementGuide.items.map((a) => (
          <Card key={a.name} accent={C.gold}>
            <Text style={font.h3}>🏆 {a.name}</Text>
            <Text style={[font.body, { marginTop: 6 }]}>{a.how}</Text>
          </Card>
        ))}
        <Expand title="General tips">
          {achievementGuide.general.map((g, i) => <Bullet key={i}>{g}</Bullet>)}
        </Expand>
      </Section>

      <Section title="Dungeons">
        <View style={s.tabs}>
          {[['type', 'By type'], ['order', 'Best order']].map(([k, l]) => (
            <Pressable key={k} onPress={() => setView(k)} style={[s.tab, view === k && s.tabOn]}>
              <Text style={[s.tabText, view === k && { color: C.bg }]}>{l}</Text>
            </Pressable>
          ))}
        </View>
        {view === 'order'
          ? tsDungeonOrder.map((id, i) => row(byId[id], i))
          : TYPES.map((t) => (
              <View key={t} style={{ marginBottom: 14 }}>
                <Pressable onPress={() => go('dungeonType', { type: t })} style={s.typeHead}>
                  <Text style={[font.h2, { flex: 1 }]}>{TYPE_ICON[t]} {typeGuides[t].title}</Text>
                  <Text style={{ color: C.gold, fontWeight: '800' }}>How it works ›</Text>
                </Pressable>
                {dungeonList.filter((d) => d.type === t).map((d) => row(d))}
              </View>
            ))}
      </Section>

      <Section title="Super bosses">
        <Card onPress={() => go('ultimateBattles')} accent={C.violet}>
          <Text style={font.h3}>👑 The Ultimate Battles ›</Text>
          <Text style={font.small}>Apocalymon, Agumon & Gabumon (Bonds), Imperialdramon DM</Text>
        </Card>
      </Section>
    </View>
  );
}

export function DungeonType({ type }) {
  const g = typeGuides[type];
  return (
    <View>
      <Text style={font.h1}>{TYPE_ICON[type]} {g.title}</Text>
      <Card accent={C.gold} style={{ marginTop: 12 }}>
        <Text style={s.label}>RULES</Text>
        <Text style={font.body}>{g.rule}</Text>
      </Card>
      <Card accent={C.violet}>
        <Text style={s.label}>BONUS CRYSTAL</Text>
        <Text style={font.body}>{g.bonus}</Text>
      </Card>
      <Section title="How to win">
        <Card>
          {g.howToWin.map((h, i) => (
            <View key={i} style={s.step}><Text style={s.stepNum}>{i + 1}</Text><Text style={[font.body, { flex: 1 }]}>{h}</Text></View>
          ))}
        </Card>
      </Section>
    </View>
  );
}

export function DungeonDetail({ id, go }) {
  const d = dungeonList.find((x) => x.id === id);
  const [cleared, toggleCleared] = useChecked('ts-dungeons');
  const [bonus, toggleBonus] = useChecked('ts-dungeon-bonus');
  if (!d) return null;
  const g = typeGuides[d.type];
  return (
    <View>
      <Text style={[font.small, { color: C.gold }]}>{TYPE_ICON[d.type]} {g.title.toUpperCase()}</Text>
      <Text style={font.h1}>{d.name}</Text>

      <Card accent={C.gold} style={{ marginTop: 12 }}>
        <Check checked={cleared.has(d.id)} onToggle={() => toggleCleared(d.id)}>Cleared (counts for the achievement)</Check>
        <Check checked={bonus.has(d.id)} onToggle={() => toggleBonus(d.id)}>Bonus crystal done</Check>
      </Card>

      <Section title="Where">
        <Card><Text style={font.body}>📍 {d.where}</Text></Card>
      </Section>

      <Section title="Goal">
        <Card>
          <Text style={font.body}>{g.rule}</Text>
          {d.laps ? <Note color={C.ice}>This race is {d.laps} laps.</Note> : null}
        </Card>
      </Section>

      <Section title="Recommended">
        <Card accent={C.ice}><Text style={font.body}>{d.rec}</Text></Card>
      </Section>

      {d.boss ? (
        <Section title="Boss">
          <Card accent={C.warn}>
            <Text style={font.h2}>{d.boss.name}</Text>
            {d.boss.attribute ? <Text style={[font.small, { marginTop: 2 }]}>{d.boss.attribute}</Text> : null}
            {d.boss.weak ? <Text style={[font.body, { marginTop: 8 }]}><Text style={s.inl}>Weak to: </Text>{d.boss.weak}</Text> : null}
            {d.boss.resist ? <Text style={[font.body, { marginTop: 4 }]}><Text style={[s.inl, { color: C.steelDark }]}>Resists: </Text>{d.boss.resist}</Text> : null}
            {d.boss.notes ? <Text style={[font.body, { marginTop: 6 }]}>{d.boss.notes}</Text> : null}
          </Card>
        </Section>
      ) : null}

      <Section title="Enemies inside">
        <Card><Text style={font.body}>{d.enemies}</Text></Card>
      </Section>

      <Section title="How to win this one">
        <Card accent={C.gold}>
          {d.steps.map((st, i) => (
            <View key={i} style={s.step}><Text style={s.stepNum}>{i + 1}</Text><Text style={[font.body, { flex: 1 }]}>{st}</Text></View>
          ))}
        </Card>
        <Card onPress={() => go('dungeonType', { type: d.type })}>
          <Text style={[font.body, { color: C.ice }]}>General {g.title} strategy ›</Text>
        </Card>
      </Section>

      <Section title="Bonus crystal (optional)">
        <Card accent={C.violet}>
          <Text style={font.body}>{g.bonus}</Text>
          <Text style={[font.body, { marginTop: 6 }]}><Text style={s.inl}>Bonus reward: </Text>{d.bonusReward}</Text>
        </Card>
      </Section>

      <Section title="Rewards">
        <Card><Text style={font.body}>🎁 {d.reward}</Text></Card>
      </Section>
    </View>
  );
}

export function UltimateBattles() {
  return (
    <View>
      <Text style={font.h1}>👑 Ultimate Battles</Text>
      <Text style={[font.body, { marginVertical: 12 }]}>{ultimateBattles.intro}</Text>
      {ultimateBattles.bosses.map((b) => (
        <Expand key={b.name} accent={C.violet} title={b.name}>
          <Text style={font.body}>{b.notes}</Text>
          <Text style={[font.body, { marginTop: 8 }]}><Text style={s.inl}>Weak to: </Text>{b.weak}</Text>
          <Text style={[font.body, { marginTop: 4 }]}><Text style={[s.inl, { color: C.steelDark }]}>Resists: </Text>{b.resist}</Text>
          <View style={{ marginTop: 8 }}>{b.steps.map((st, i) => <Bullet key={i}>{st}</Bullet>)}</View>
        </Expand>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  banner: { backgroundColor: C.cardHi, borderRadius: 22, padding: 20, marginBottom: 18, borderWidth: 1, borderColor: C.ice },
  bannerKicker: { color: C.gold, fontWeight: '900', letterSpacing: 3, fontSize: 12 },
  bannerTitle: { color: C.snow, fontWeight: '900', fontSize: 32, marginVertical: 4 },
  tabs: { flexDirection: 'row', marginBottom: 12 },
  tab: { borderWidth: 1, borderColor: C.ice, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 7, marginRight: 8 },
  tabOn: { backgroundColor: C.ice },
  tabText: { color: C.ice, fontWeight: '800', fontSize: 13 },
  typeHead: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  label: { color: C.gold, fontWeight: '900', letterSpacing: 1.5, fontSize: 12, marginBottom: 6 },
  inl: { color: C.gold, fontWeight: '800' },
  step: { flexDirection: 'row', marginBottom: 10 },
  stepNum: {
    width: 24, height: 24, borderRadius: 12, backgroundColor: C.blue, color: C.snow,
    textAlign: 'center', lineHeight: 24, fontWeight: '900', marginRight: 10, fontSize: 12, overflow: 'hidden',
  },
});
