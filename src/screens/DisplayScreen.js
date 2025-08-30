import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useRoom } from '../hooks/useRoom';
import ScoreCard from '../components/ScoreCard';
import InfoSheet from '../components/InfoSheet';


export default function DisplayScreen() {
const [roomId, setRoomId] = useState('');
const [setup, setSetup] = useState(true);
const [infoOpen, setInfoOpen] = useState(false);
const { score, rules } = useRoom(roomId);


return (
<View style={styles.container}>
{setup ? (
<View>
<Text style={styles.title}>Oda Kodu</Text>
<TextInput style={styles.input} placeholder="ABCD12" value={roomId} onChangeText={setRoomId} />
<View style={{ height: 8 }} />
<Button title="Katıl" onPress={() => setSetup(false)} />
</View>
) : (
<View>
<Text style={{ fontWeight: '700' }}>Oda: {roomId}</Text>
<View style={{ height: 12 }} />
<ScoreCard score={score} />
<View style={{ height: 8 }} />
<Button title="Info (Kurallar)" onPress={() => setInfoOpen(true)} />
<InfoSheet visible={infoOpen} editable={false} rules={rules} setRules={() => {}} onClose={() => setInfoOpen(false)} />
</View>
)}
</View>
);
}


const styles = StyleSheet.create({
container: { flex: 1, padding: 16, backgroundColor: '#f2f2f7' },
title: { fontSize: 22, fontWeight: '800', marginBottom: 8 },
input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 12, padding: 10 }
});