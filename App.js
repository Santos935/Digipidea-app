import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, ScrollView, BackHandler, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { C } from './src/theme';
import {
  Home, Game, ComingSoon, Starters, Walkthrough, Bosses, Cards, Checklist, Dlc, Digidex, DigimonDetail, Chapters, CsBosses, Hm100, EggsSpirits, About,
} from './src/screens';
import { DungeonCenter, DungeonDetail, DungeonType, UltimateBattles, Areas, AreaDetail } from './src/dungeonScreens';

const SCREENS = {
  home: Home, game: Game, soon: ComingSoon, starters: Starters, walkthrough: Walkthrough, bosses: Bosses,
  dungeons: DungeonCenter, dungeon: DungeonDetail, dungeonType: DungeonType, ultimateBattles: UltimateBattles, areas: Areas, area: AreaDetail, cards: Cards, checklist: Checklist, dlc: Dlc, digidex: Digidex, digimon: DigimonDetail, chapters: Chapters, csBosses: CsBosses, hm100: Hm100, eggs: EggsSpirits, about: About,
};

export default function App() {
  const [stack, setStack] = useState([{ name: 'home', params: {} }]);
  const scrollRef = useRef(null);

  const go = useCallback((name, params = {}) => {
    setStack((s) => [...s, { name, params }]);
    requestAnimationFrame(() => scrollRef.current?.scrollTo({ y: 0, animated: false }));
  }, []);
  const back = useCallback(() => {
    if (stack.length <= 1) return false;
    setStack((s) => s.slice(0, -1));
    return true;
  }, [stack.length]);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', back);
    return () => sub.remove();
  }, [back]);

  const top = stack[stack.length - 1];
  const Screen = SCREENS[top.name] || Home;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
        <StatusBar style="light" />
        <View style={styles.bar}>
          {stack.length > 1 ? (
            <Pressable onPress={back} hitSlop={12} style={styles.backBtn}>
              <Text style={styles.backText}>‹ Back</Text>
            </Pressable>
          ) : (
            <View style={styles.backBtn} />
          )}
          <Text style={styles.barTitle}>DIGIPIDEA</Text>
          {stack.length > 1 ? (
            <Pressable onPress={() => setStack([{ name: 'home', params: {} }])} hitSlop={12} style={styles.homeBtn}>
              <Text style={styles.backText}>⌂</Text>
            </Pressable>
          ) : (
            <View style={styles.homeBtn} />
          )}
        </View>
        <ScrollView ref={scrollRef} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Screen key={stack.length} {...top.params} go={go} />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  bar: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: C.border, backgroundColor: C.bg2,
  },
  barTitle: { flex: 1, textAlign: 'center', color: C.ice, fontWeight: '900', letterSpacing: 3 },
  backBtn: { width: 70 },
  homeBtn: { width: 70, alignItems: 'flex-end' },
  backText: { color: C.gold, fontWeight: '800', fontSize: 16 },
  content: { padding: 16, paddingBottom: 48 },
});
