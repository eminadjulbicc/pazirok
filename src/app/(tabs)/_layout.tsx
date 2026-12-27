import { NativeTabs } from 'expo-router/native-tabs';
import { useTheme } from '@/hooks/use-theme';
import { usePantryStore } from '@/store/pantry-store';

export default function TabsLayout() {
  const theme = useTheme();
  const hydrated = usePantryStore((s) => s.hydrated);
  const urgentCount = usePantryStore(
    (s) =>
      s.items.filter(
        (item) => item.status === 'expired' || item.status === 'expiring_soon'
      ).length
  );

  return (
    <NativeTabs
      tintColor={theme.primary}
      backgroundColor={theme.background}
      indicatorColor={theme.border}
      iconColor={{ default: theme.muted, selected: theme.primary }}
    >
      <NativeTabs.Trigger name="(pantry)">
        <NativeTabs.Trigger.Icon sf="refrigerator" md="kitchen" />
        <NativeTabs.Trigger.Label>Pantry</NativeTabs.Trigger.Label>
        {hydrated && urgentCount > 0 ? (
          <NativeTabs.Trigger.Badge>
            {String(urgentCount)}
          </NativeTabs.Trigger.Badge>
        ) : null}
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="shopping">
        <NativeTabs.Trigger.Icon sf="cart" md="shopping_cart" />
        <NativeTabs.Trigger.Label>Shopping List</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
