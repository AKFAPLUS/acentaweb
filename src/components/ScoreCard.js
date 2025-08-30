import { View, Text, StyleSheet } from 'react-native';
export default function ScoreCard({ score }) {
return (
<View style={styles.card}><Text style={styles.score}>{String(score)}</Text></View>
);
}
const styles = StyleSheet.create({
card: { padding: 24, borderRadius: 24, backgroundColor: '#fff', elevation: 4, alignItems: 'center' },
score: { fontSize: 64, fontWeight: '800' }
});