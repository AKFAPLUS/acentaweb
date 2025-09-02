// src/store/roleStore.ts
import { MMKV } from 'react-native-mmkv';
import { useEffect, useReducer } from 'react';

export type Role = 'control' | 'display';
export type Session = {
  role: Role;
  code: string;
  createdAt: number;  // debug/analiz için
  lastActiveAt: number;
};

// Tek ve sabit bir storage ID kullan -> uygulama tekrarlarında veri aynı yerde kalsın
const storage = new MMKV({ id: 'app-storage' });
const KEY = 'session';

export const getSession = (): Session | null => {
  const raw = storage.getString(KEY);
  if (!raw) return null;
  try { return JSON.parse(raw) as Session; } catch { return null; }
};

export const setSession = (s: { role: Role; code: string }) => {
  const now = Date.now();
  const full: Session = { role: s.role, code: s.code.trim().toUpperCase(), createdAt: now, lastActiveAt: now };
  storage.set(KEY, JSON.stringify(full));
};

export const touchSession = () => {
  const s = getSession();
  if (!s) return;
  s.lastActiveAt = Date.now();
  storage.set(KEY, JSON.stringify(s));
};

export const clearSession = () => storage.delete(KEY);

// Reaktif hook: session değişince UI otomatik güncellensin
export const useSession = (): Session | null => {
  const [, force] = useReducer((x) => x + 1, 0);
  useEffect(() => {
    const listener = storage.addOnValueChangedListener((changedKey) => {
      if (changedKey === KEY) force();
    });
    return () => listener.remove();
  }, []);
  return getSession();
};
