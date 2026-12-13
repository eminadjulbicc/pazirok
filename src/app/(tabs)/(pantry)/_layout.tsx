import { Link, Stack } from 'expo-router';
import { FontSize } from '@/constants/theme';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTheme } from '@/hooks/use-theme';

export const unstable_settings = {
  initialRouteName: 'index',
};

export default function PantryLayout() {
  const theme = useTheme();
  const headerOptions = useHeaderOptions();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: 'PaziRok',
          headerLeft: () => (
            <Link
              href="/about"
              style={{
                color: theme.primary,
                fontSize: FontSize.body,
                fontWeight: '600',
              }}
            >
              About
            </Link>
          ),
          headerRight: () => (
            <Link
              href="/new-item"
              style={{
                color: theme.primary,
                fontSize: FontSize.body,
                fontWeight: '600',
              }}
            >
              Add
            </Link>
          ),
        }}
      />
      <Stack.Screen name="item/[id]" options={{ title: '' }} />
    </Stack>
  );
}

