import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Link } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EmptyState from '@/components/EmptyState';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { usePantryStore } from '@/store/pantry-store';
import { formatDate } from '@/utils/format';

export default function ShoppingListScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const items = usePantryStore((s) => s.items);
  const status = usePantryStore((s) => s.status);
  const error = usePantryStore((s) => s.error);
  const load = usePantryStore((s) => s.load);

  function toggleChecked(id: string) {
    setCheckedIds((current) =>
      current.includes(id)
        ? current.filter((entry) => entry !== id)
        : [...current, id]
    );
  }

  if (status === 'idle' || status === 'loading') {
    return (
      <View
        style={[styles.centerScreen, { backgroundColor: theme.background }]}
      >
        <ActivityIndicator size="large" color={theme.primary} />
        <Text style={[styles.statusText, { color: theme.muted }]}>
          Loading shopping list...
        </Text>
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View
        style={[styles.centerScreen, { backgroundColor: theme.background }]}
      >
        <Text style={[styles.errorTitle, { color: theme.text }]}>
          {error ?? 'Could not load pantry items'}
        </Text>
        <Pressable
          onPress={() => {
            void load();
          }}
          style={({ pressed }) => [
            styles.retryButton,
            { backgroundColor: theme.primary },
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.retryText, { color: theme.onPrimary }]}>
            Try again
          </Text>
        </Pressable>
      </View>
    );
  }

  if (items.length === 0) {
    return (
      <View style={[styles.screen, { backgroundColor: theme.background }]}>
        <EmptyState
          title="No items in your pantry"
          message="Add groceries in the Pantry tab to see restock suggestions here."
        />
      </View>
    );
  }

  const restockItems = items.filter(
    (item) => item.status === 'expired' || item.status === 'expiring_soon'
  );

  const sortedByDate = [...items].sort((a, b) =>
    a.expirationDate.localeCompare(b.expirationDate)
  );
  const urgentItem = sortedByDate[0];

  const totalToBuy = restockItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  const completedCount = restockItems.filter((item) =>
    checkedIds.includes(item.id)
  ).length;

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.background }]}
      contentContainerStyle={[
        styles.scrollContent,
        { paddingBottom: Spacing.lg + insets.bottom },
      ]}
    >
      <View style={styles.container}>
        <View style={styles.summaryRow}>
          <View
            style={[
              styles.summaryBox,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.summaryValue, { color: theme.primary }]}>
              {restockItems.length}
            </Text>
            <Text style={[styles.summaryLabel, { color: theme.muted }]}>
              To Restock
            </Text>
          </View>

          <View
            style={[
              styles.summaryBox,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.summaryValue, { color: theme.primary }]}>
              {totalToBuy}
            </Text>
            <Text style={[styles.summaryLabel, { color: theme.muted }]}>
              Units Needed
            </Text>
          </View>

          <View
            style={[
              styles.summaryBox,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.summaryValue, { color: theme.successText }]}>
              {completedCount}/{restockItems.length}
            </Text>
            <Text style={[styles.summaryLabel, { color: theme.muted }]}>
              In Basket
            </Text>
          </View>
        </View>

        {urgentItem ? (
          <View
            style={[
              styles.card,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Priority Re-order
            </Text>
            <Text style={[styles.body, { color: theme.muted }]}>
              {urgentItem.name} ({urgentItem.quantity}x) expires{' '}
              {formatDate(urgentItem.expirationDate)}.
            </Text>
            <Link
              href={`/item/${urgentItem.id}`}
              style={[styles.link, { color: theme.primary }]}
            >
              Open item details
            </Link>
          </View>
        ) : null}

        <View
          style={[
            styles.card,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Quick Re-order List
          </Text>

          {restockItems.length === 0 ? (
            <EmptyState
              title="All stocked up"
              message="No expired or expiring soon items need restocking right now."
            />
          ) : (
            restockItems.map((item) => {
              const isChecked = checkedIds.includes(item.id);

              return (
                <Pressable
                  key={item.id}
                  onPress={() => toggleChecked(item.id)}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: isChecked }}
                  style={({ pressed }) => [
                    styles.itemRow,
                    { borderColor: theme.border },
                    pressed && styles.pressed,
                  ]}
                >
                  <View
                    style={[
                      styles.checkbox,
                      {
                        borderColor: isChecked ? theme.primary : theme.border,
                        backgroundColor: isChecked
                          ? theme.primary
                          : 'transparent',
                      },
                    ]}
                  >
                    {isChecked ? (
                      <Text
                        style={[styles.checkmark, { color: theme.onPrimary }]}
                      >
                        ✓
                      </Text>
                    ) : null}
                  </View>

                  <Image
                    source={{ uri: item.photoUrl }}
                    style={styles.thumbnail}
                  />

                  <View style={styles.itemInfo}>
                    <Text
                      style={[
                        styles.itemName,
                        { color: isChecked ? theme.muted : theme.text },
                        isChecked && styles.strikethrough,
                      ]}
                    >
                      {item.name}
                    </Text>
                    <Text style={[styles.itemMeta, { color: theme.muted }]}>
                      {item.category} · {item.location}
                    </Text>
                  </View>

                  <Text style={[styles.itemQty, { color: theme.primary }]}>
                    {item.quantity}x
                  </Text>
                </Pressable>
              );
            })
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  centerScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  statusText: {
    fontSize: FontSize.body,
  },
  errorTitle: {
    fontSize: FontSize.title,
    fontWeight: '700',
    textAlign: 'center',
  },
  retryButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
  },
  retryText: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  scrollContent: {
    padding: Spacing.md,
  },
  container: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    gap: Spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  summaryBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  summaryValue: {
    fontSize: FontSize.title,
    fontWeight: '700',
  },
  summaryLabel: {
    fontSize: FontSize.small,
    textAlign: 'center',
  },
  card: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  sectionTitle: {
    fontSize: FontSize.title,
    fontWeight: '700',
  },
  body: {
    fontSize: FontSize.body,
    lineHeight: 22,
  },
  link: {
    fontSize: FontSize.body,
    fontWeight: '600',
    marginTop: Spacing.xs,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
    borderTopWidth: 1,
  },
  pressed: {
    opacity: 0.7,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    fontSize: FontSize.small,
    fontWeight: '700',
  },
  thumbnail: {
    width: 44,
    height: 44,
    borderRadius: Radius.sm,
  },
  itemInfo: {
    flex: 1,
    gap: 2,
  },
  itemName: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  strikethrough: {
    textDecorationLine: 'line-through',
  },
  itemMeta: {
    fontSize: FontSize.small,
  },
  itemQty: {
    fontSize: FontSize.body,
    fontWeight: '700',
  },
});
