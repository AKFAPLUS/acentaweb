import { useEffect, useMemo, useState } from 'react';
import { db, ref, onValue, get, set, update } from '../firebase';


export function useRoom(roomId) {
const [score, setScore] = useState(0);
const [rules, setRules] = useState({ faults: [], good: [] });


useEffect(() => {
if (!roomId) return;
const scoreRef = ref(db, `rooms/${roomId}/score`);
const rulesRef = ref(db, `rooms/${roomId}/rules`);
const unsub1 = onValue(scoreRef, (snap) => setScore(snap.val() ?? 0));
const unsub2 = onValue(rulesRef, (snap) => setRules(snap.val() ?? { faults: [], good: [] }));
return () => { unsub1(); unsub2(); };
}, [roomId]);


const api = useMemo(() => ({
async ensureRoom(id) {
const r = await get(ref(db, `rooms/${id}`));
if (!r.exists()) {
await set(ref(db, `rooms/${id}`), { score: 0, updatedAt: Date.now(), rules: { faults: [], good: [] } });
}
},
async changeScore(id, delta) {
const current = (await get(ref(db, `rooms/${id}/score`))).val() ?? 0;
await set(ref(db, `rooms/${id}/score`), current + delta);
await update(ref(db, `rooms/${id}`), { updatedAt: Date.now() });
},
async resetScore(id) {
await update(ref(db, `rooms/${id}`), { score: 0, updatedAt: Date.now() });
},
async saveRules(id, newRules) {
await set(ref(db, `rooms/${id}/rules`), newRules);
}
}), []);


return { score, rules, setRules, ...api };
}