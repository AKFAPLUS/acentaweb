import { Stack, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { BackHandler } from 'react-native';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useKeepAwake } from 'expo-keep-awake';
import { getSession } from '../../src/store/roleStore';

export default function DisplayLayout() {
  useKeepAwake();
  const router = useRouter();

  useEffect(() => {
    const s = getSession();
    if (!s || s.role !== 'display') router.replace('/login');

    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
    const sub = BackHandler.addEventListener('hardwareBackPress', () => true);
    return () => { sub.remove(); ScreenOrientation.unlockAsync(); };
  }, []);

  return <Stack screenOptions={{ headerShown:false }} />;
}
