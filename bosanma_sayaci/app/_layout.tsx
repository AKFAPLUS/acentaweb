// app/_layout.tsx
import { Stack, Redirect, useRootNavigationState } from 'expo-router';
import { useSession } from '../src/store/roleStore';

export default function RootLayout() {
  const nav = useRootNavigationState();
  const session = useSession();

  if (!nav?.key) return <Stack screenOptions={{ headerShown: false }} />;

  if (!session) {
    return (
      <>
        <Stack screenOptions={{ headerShown: false }} />
        <Redirect href="/login" />
      </>
    );
  }

  return (
    <>
      <Stack screenOptions={{ headerShown: false }} />
      <Redirect href={session.role === 'control' ? '/(control)' : '/(display)'} />
    </>
  );
}
