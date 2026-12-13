/*
 * Root Stack (src/app/_layout.tsx)
 * ├── (tabs) — NativeTabs (src/app/(tabs)/_layout.tsx)
 * │   ├── (pantry) — Stack (src/app/(tabs)/(pantry)/_layout.tsx)
 * │   │   ├── index — Main Pantry List (/)
 * │   │   └── item/[id] — Item Details (/item/[id])
 * │   └── shopping — Stack (src/app/(tabs)/shopping/_layout.tsx)
 * │       └── index — Shopping List (/shopping)
 * ├── new-item — Modal (Add Item, presentation: 'modal')
 * ├── edit-item/[id] — Modal (Edit Item, presentation: 'modal')
 * ├── about — About Screen (/about)
 * └── +not-found — Not Found Screen
 */

import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { usePantryStore } from '@/store/pantry-store';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  const headerOptions = useHeaderOptions();
  const load = usePantryStore((s) => s.load);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={headerOptions}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="new-item"
          options={{
            title: 'Add Item',
            presentation: 'modal',
          }}
        />
        <Stack.Screen
          name="edit-item/[id]"
          options={{
            title: 'Edit Item',
            presentation: 'modal',
          }}
        />
        <Stack.Screen name="about" options={{ title: 'About' }} />
        <Stack.Screen name="+not-found" options={{ title: 'Not Found' }} />
      </Stack>
    </>
  );
}
