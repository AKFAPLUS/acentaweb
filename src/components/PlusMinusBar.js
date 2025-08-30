import { View, Button, StyleSheet } from 'react-native';
export default function PlusMinusBar({ onMinus, onPlus }) {
return (
<View style={styles.row}>
<Button title="-1" onPress={onMinus} />
<Button title="+1" onPress={onPlus} />
</View>
);
}
const styles = StyleSheet.create({ row: { flexDirection: 'row', gap: 12, justifyContent: 'space-between', marginTop: 12 } });