// src/store/infoStore.ts
import { MMKV } from 'react-native-mmkv';
import { useEffect, useReducer } from 'react';

export type InfoItem = {
  id: string;          // benzersiz
  behavior: string;    // davranış açıklaması
  points: number;      // + / - puan
  createdAt: number;   // sıralama için
};

const storage = new MMKV({ id: 'app-storage' }); // aynı storage havuzu
const KEY = 'info:items';

const read = (): InfoItem[] => {
  const raw = storage.getString(KEY);
  if (!raw) return [];
  try {
    const arr = JSON.parse(raw) as InfoItem[];
    // veriyi korurken minimal doğrulama
    return Array.isArray(arr) ? arr.filter(x => typeof x?.id === 'string') : [];
  } catch {
    return [];
  }
};

const write = (items: InfoItem[]) => {
  storage.set(KEY, JSON.stringify(items));
};

export const listInfo = (): InfoItem[] => read().sort((a, b) => b.createdAt - a.createdAt);

export const addInfo = (behavior: string, points: number) => {
  const items = read();
  const item: InfoItem = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    behavior: behavior.trim(),
    points: Math.round(points), // tam sayıya yuvarla
    createdAt: Date.now(),
  };
  write([item, ...items]);
  return item;
};

export const removeInfo = (id: string) => {
  const items = read().filter(i => i.id !== id);
  write(items);
};

export const updateInfo = (id: string, patch: Partial<Pick<InfoItem, 'behavior' | 'points'>>) => {
  const items = read().map(i => (i.id === id ? { ...i, ...patch } : i));
  write(items);
};

// Reaktif hook: liste değişince UI otomatik yenilensin
export const useInfoList = (): InfoItem[] => {
  const [, force] = useReducer(x => x + 1, 0);
  useEffect(() => {
    const sub = storage.addOnValueChangedListener((k) => { if (k === KEY) force(); });
    return () => sub.remove();
  }, []);
  return listInfo();
};
