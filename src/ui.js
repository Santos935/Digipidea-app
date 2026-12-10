import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { C, font } from './theme';

export function Card({ children, style, onPress, accent }) {
  const body = (
    <View style={[s.card, accent && { borderLeftColor: accent, borderLeftWidth: 4 }, style]}>{children}</View>
  );
  if (!onPress) return body;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? 0.75 : 1 })}>
      {body}
    </Pressable>
  );
}

export function Section({ title, children, sub }) {
  return (
    <View style={{ marginBottom: 22 }}>
      <Text style={s.sectionTitle}>{title}</Text>
      {sub ? <Text style={[font.small, { marginBottom: 10 }]}>{sub}</Text> : null}
      {children}
    </View>
  );
}

export function Bullet({ children, color = C.ice }) {
  return (
    <View style={s.bulletRow}>
      <Text style={[s.bulletDot, { color }]}>◆</Text>
      <Text style={[font.body, { flex: 1 }]}>{children}</Text>
    </View>
  );
}

export function Badge({ label, color = C.blue, text = C.snow }) {
  return (
    <View style={[s.badge, { backgroundColor: color }]}>
      <Text style={[s.badgeText, { color: text }]}>{label}</Text>
    </View>
  );
}

export function DlcBadge() {
  return <Badge label="DLC" color={C.dlc} />;
}

export function Expand({ title, right, children, initial = false, accent }) {
  const [open, setOpen] = useState(initial);
  return (
    <Card accent={accent} style={{ paddingVertical: 12 }}>
      <Pressable onPress={() => setOpen(!open)} style={s.expandHead}>
        <View style={{ flex: 1 }}>{typeof title === 'string' ? <Text style={font.h3}>{title}</Text> : title}</View>
        {right}
        <Text style={s.chev}>{open ? '▲' : '▼'}</Text>
      </Pressable>
      {open ? <View style={{ marginTop: 10 }}>{children}</View> : null}
    </Card>
  );
}

export function Check({ checked, onToggle, children }) {
  return (
    <Pressable onPress={onToggle} style={s.checkRow}>
      <View style={[s.box, checked && { backgroundColor: C.gold, borderColor: C.gold }]}>
        {checked ? <Text style={{ color: C.bg, fontWeight: '900' }}>✓</Text> : null}
      </View>
      <Text style={[font.body, { flex: 1 }, checked && { color: C.steelDark, textDecorationLine: 'line-through' }]}>
        {children}
      </Text>
    </Pressable>
  );
}

export function Progress({ value, total }) {
  const pct = total ? Math.round((value / total) * 100) : 0;
  return (
    <View style={{ marginBottom: 16 }}>
      <View style={s.barBg}>
        <View style={[s.barFg, { width: `${pct}%` }]} />
      </View>
      <Text style={[font.small, { marginTop: 6, color: C.ice }]}>
        {value} / {total} done · {pct}%
      </Text>
    </View>
  );
}

export function Note({ children, color = C.warn }) {
  return (
    <View style={[s.note, { borderColor: color }]}>
      <Text style={[font.small, { color: C.steel }]}>{children}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  card: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: C.border,
  },
  sectionTitle: { fontSize: 13, fontWeight: '900', color: C.gold, letterSpacing: 2, marginBottom: 10, textTransform: 'uppercase' },
  bulletRow: { flexDirection: 'row', marginBottom: 6 },
  bulletDot: { fontSize: 9, marginTop: 7, marginRight: 8 },
  badge: { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3, marginRight: 6, alignSelf: 'flex-start' },
  badgeText: { fontSize: 11, fontWeight: '900', letterSpacing: 0.5 },
  expandHead: { flexDirection: 'row', alignItems: 'center' },
  chev: { color: C.ice, marginLeft: 10, fontSize: 12 },
  checkRow: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 8 },
  box: {
    width: 24, height: 24, borderRadius: 7, borderWidth: 2, borderColor: C.ice,
    marginRight: 12, alignItems: 'center', justifyContent: 'center', marginTop: 1,
  },
  barBg: { height: 10, backgroundColor: C.bg2, borderRadius: 5, overflow: 'hidden', borderWidth: 1, borderColor: C.border },
  barFg: { height: '100%', backgroundColor: C.gold },
  note: { borderLeftWidth: 3, paddingLeft: 10, paddingVertical: 6, marginVertical: 8, backgroundColor: 'rgba(255,255,255,0.03)' },
});
