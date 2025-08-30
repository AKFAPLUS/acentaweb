import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { View, Button } from 'react-native';
import Constants from 'expo-constants';
import ControllerScreen from './src/screens/ControllerScreen';
import DisplayScreen from './src/screens/DisplayScreen';


export default function App() {
const role = Constants?.expoConfig?.extra?.ROLE || 'controller';
const [screen, setScreen] = useState(role);


return (
<View style={{ flex: 1 }}>
{/* Geliştirirken hızlı geçiş butonları (build’de ROLE belirleyeceğiz) */}
<View style={{ flexDirection: 'row', justifyContent: 'space-evenly', padding: 6 }}>
<Button title="Controller" onPress={() => setScreen('controller')} />
<Button title="Display" onPress={() => setScreen('display')} />
</View>
{screen === 'controller' ? <ControllerScreen /> : <DisplayScreen />}
<StatusBar style="auto" />
</View>
);
}