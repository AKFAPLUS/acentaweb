import { useState } from 'react';
import { Modal, View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';


export default function InfoSheet({ visible, editable, rules, setRules, onSave, onClose }) {
const [name, setName] = useState('');
const [pts, setPts] = useState('');


const addItem = (key) => {
const p = parseInt(pts, 10);
if (!name || Number.isNaN(p)) return;
setRules((r) => ({ ...r, [key]: [...(r[key] || []), { name, points: p }] }));
setName(''); setPts('');
};


return (
<Modal visible={visible} animationType="slide" onRequestClose={onClose}>
<View style={styles.container}>
<Text style={styles.title}>Puan Kuralları</Text>


<Text style={styles.subtitle}>Hatalar</Text>
<FlatList data={rules.faults || []} keyExtractor={(item, i) => `f-${i}`}
renderItem={({ item }) => <Text style={styles.item}>{item.name} ({item.points})</Text>} />


<Text style={[styles.subtitle, { marginTop: 12 }]}>İyilikler</Text>
<FlatList data={rules.good || []} keyExtractor={(item, i) => `g-${i}`}
renderItem={({ item }) => <Text style={styles.item}>{item.name} ({item.points})</Text>} />


{editable && (
<View style={{ marginTop: 16 }}>
<TextInput placeholder="Ad" value={name} onChangeText={setName} style={styles.input} />
<TextInput placeholder="Puan" value={pts} onChangeText={setPts} style={styles.input} keyboardType="number-pad" />
<View style={{ flexDirection: 'row', gap: 8 }}>
<Button title="Hata Ekle" onPress={() => addItem('faults')} />
<Button title="İyilik Ekle" onPress={() => addItem('good')} />
</View>
<View style={{ height: 8 }} />
<Button title="Kaydet" onPress={onSave} />
</View>
)}


<View style={{ height: 12 }} />
<Button title="Kapat" onPress={onClose} />
</View>
</Modal>
);
}


const styles = StyleSheet.create({
container: { flex: 1, padding: 16, gap: 8, backgroundColor: '#fafafa' },
title: { fontSize: 22, fontWeight: '800' },
subtitle: { fontSize: 16, fontWeight: '700', marginTop: 4 },
item: { fontSize: 16, paddingVertical: 4 },
input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 12, padding: 10, marginVertical: 6 }
});