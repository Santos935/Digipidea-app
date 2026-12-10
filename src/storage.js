import { useEffect, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Saves a set of checked IDs on the phone so progress survives app restarts.
export function useChecked(key) {
  const [set, setSet] = useState(() => new Set());
  useEffect(() => {
    AsyncStorage.getItem(key)
      .then((v) => { if (v) setSet(new Set(JSON.parse(v))); })
      .catch(() => {});
  }, [key]);
  const toggle = useCallback((id) => {
    setSet((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      AsyncStorage.setItem(key, JSON.stringify([...next])).catch(() => {});
      return next;
    });
  }, [key]);
  return [set, toggle];
}
