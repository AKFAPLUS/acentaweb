// src/sync/firebaseSync.ts
import { db } from '../lib/firebase';
import { doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';

export type CloudState = {
  v: 1;
  count: number;
  info: [string, number][];   // [behavior, points]
  updatedAt?: any;
};

const debouncers: Record<string, any> = {};
const lastSent: Record<string, string> = {}; // JSON string hash

export function codeToRoomId(code: string) {
  const m = (code || '').trim().toUpperCase().match(/^(CTRL|DISP)-([A-Z0-9]{4,})$/);
  // CTRL-ABCD ve DISP-ABCD aynı odaya düşsün -> "ABCD"
  return m ? m[2] : (code || '').replace(/[^A-Z0-9]/gi, '').toUpperCase();
}

export function publishState(roomId: string, state: { count: number; info: { behavior: string; points: number }[] }) {
  if (!roomId) return;
  // QR’de yaptığımız gibi biraz sıkıştır: sadece gerekli alanlar, ilk 30 madde yeter
  const payload: CloudState = {
    v: 1,
    count: state.count,
    info: (state.info || []).slice(0, 30).map(x => [x.behavior.slice(0, 100), Number(x.points) || 0]),
  };
  const key = JSON.stringify(payload);
  if (lastSent[roomId] === key) return; // aynı state ise yazma

  if (debouncers[roomId]) clearTimeout(debouncers[roomId]);
  debouncers[roomId] = setTimeout(async () => {
    try {
      await setDoc(doc(db, 'rooms', roomId), { ...payload, updatedAt: serverTimestamp() }, { merge: true });
      lastSent[roomId] = key;
    } catch (e) {
      // sessiz geç; istersen buraya retry/backoff koyarız
    } finally {
      debouncers[roomId] = null;
    }
  }, 350); // burst altında 350ms grupla -> düşük trafik
}

export function subscribeState(roomId: string, cb: (s: CloudState) => void) {
  if (!roomId) return () => {};
  const ref = doc(db, 'rooms', roomId);
  const unsub = onSnapshot(ref, (snap) => {
    const data = snap.data() as CloudState | undefined;
    if (data?.v === 1) cb(data);
  });
  return unsub;
}
