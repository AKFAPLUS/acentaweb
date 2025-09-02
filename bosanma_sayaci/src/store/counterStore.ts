// src/store/counterStore.ts
import { MMKV } from 'react-native-mmkv';
import { useEffect, useReducer } from 'react';

const storage = new MMKV({ id: 'app-storage' });

const KEY_VAL = 'counter:value';
const KEY_AT  = 'counter:updatedAt';

export const getCounter = () => storage.getNumber(KEY_VAL) ?? 0;
export const getUpdatedAt = () => storage.getNumber(KEY_AT) ?? 0;

export const setCounter = (val: number) => {
  storage.set(KEY_VAL, val);
  storage.set(KEY_AT, Date.now());
};

export const addCounter = (delta: number) => setCounter(getCounter() + delta);
export const incCounter = () => addCounter(1);
export const decCounter = () => addCounter(-1);
export const resetCounter = () => setCounter(0);

// Reaktif hook
export const useCounter = () => {
  const [, force] = useReducer((x) => x + 1, 0);
  useEffect(() => {
    const sub = storage.addOnValueChangedListener((k) => {
      if (k === KEY_VAL || k === KEY_AT) force();
    });
    return () => sub.remove();
  }, []);
  return { value: getCounter(), updatedAt: getUpdatedAt() };
};
