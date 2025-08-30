import { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useRoom } from '../hooks/useRoom';
import ScoreCard from '../components/ScoreCard';
import PlusMinusBar from '../components/PlusMinusBar';
import InfoSheet from '../components/InfoSheet';


const randomId = () => Array.from({ length: 6 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*32)]).join('');


export default function ControllerScreen() {
const [roomId, setRoomId] = useState('');
const [setup, setSetup] = useState(true);
const [infoOpen, setInfoOpen] = useState(false);
const { score, rules, setRules, ensureRoom, changeScore, resetScore, saveRules } = useRoom(roomId);


useEffect(() => { if (roomId) ensureRoom(roomId); }, [roomId]);


return (
<View style={styles.container}>
{setup ? (
<View>
<Text style={styles.title}>Oda Kodu</Text>
<View style={{ flexDirection: 'row', gap: 8 }}>
<TextInput style={styles.input} placeholder="ABCD12" value={roomId} onChangeText={setRoomId} />
<Button title="Oluştur" onPress={() => { setRoomId(randomId()); }} />
</View>
<View style={{ height: 8 }} />
<Button title="Başla" onPress={() => setSetup(false)} />
</View>
) : (
<View>
<Text style={{ fontWeight: '700' }}>Oda: {roomId}</Text>
<View style={{ height: 12 }} />
<ScoreCard score={score} />
<PlusMinusBar onMinus={() => changeScore(roomId, -1)} onPlus={() => changeScore(roomId, +1)} />
<View style={{ height: 12 }} />
<Button title="Reset" onPress={() => resetScore(roomId)} />
<View style={{ height: 8 }} />
<Button title="Info (Kurallar)" onPress={() => setInfoOpen(true)} />
<InfoSheet
visible={infoOpen}
editable
rules={rules}
setRules={setRules}
onSave={() => saveRules(roomId, rules)}
onClose={() => setInfoOpen(false)}
/>
</View>
)}
</View>
);
}


const styles = StyleSheet.create({
container: { flex: 1, padding: 16, backgroundColor: '#f2f2f7' },
title: { fontSize: 22, fontWeight: '800', marginBottom: 8 },
input: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 12, padding: 10 }
});