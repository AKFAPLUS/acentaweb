// app/(control)/_layout.tsx
import { Stack, Redirect, useRootNavigationState } from 'expo-router';
import { getSession } from '../../src/store/roleStore';

export default function ControlLayout() {
  const nav = useRootNavigationState();
  if (!nav?.key) {
    return <Stack screenOptions={{ headerShown: false }} />;
  }

  const s = getSession();

  if (!s || s.role !== 'control') {
    return (
      <>
        <Stack screenOptions={{ headerShown: false }} />
        <Redirect href="/login" />
      </>
    );
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
