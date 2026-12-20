import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EmptyState from '@/components/EmptyState';
import FilterChip from '@/components/FilterChip';
import PantryItemCard from '@/components/PantryItemCard';
import PantrySummaryHeader from '@/components/PantrySummaryHeader';
import { FontSize, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { usePantryStore } from '@/store/pantry-store';
import type { ExpirationStatus, PantryItem } from '@/types';

type FilterOption = 'all' | ExpirationStatus;
type SortOption = 'none' | 'soonest' | 'most_stock';

const filterOptions: { value: FilterOption; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'expired', label: 'Expired' },
  { value: 'expiring_soon', label: 'Expiring Soon' },
  { value: 'fresh', label: 'Fresh' },
];

export default function HomeScreen() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const items = usePantryStore((s) => s.items);
  const hydrated = usePantryStore((s) => s.hydrated);
  const deleteItem = usePantryStore((s) => s.deleteItem);

  const [filter, setFilter] = useState<FilterOption>('all');
  const [sortBy, setSortBy] = useState<SortOption>('none');

  function confirmDelete(item: PantryItem) {
    Alert.alert('Delete item?', `"${item.name}" will be removed.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteItem(item.id),
      },
    ]);
  }

  function toggleSort(option: Exclude<SortOption, 'none'>) {
    setSortBy((current) => (current === option ? 'none' : option));
  }

  if (!hydrated) {
    return (
      <View
        style={[styles.centerScreen, { backgroundColor: theme.background }]}
      >
        <ActivityIndicator size="large" color={theme.primary} />
        <Text style={[styles.statusText, { color: theme.muted }]}>
          Loading pantry...
        </Text>
      </View>
    );
  }

  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const cardWidth = Math.floor(
    (width - 2 * Spacing.md - (columns - 1) * Spacing.md) / columns
  );

  const visible =
    filter === 'all'
      ? items
      : items.filter((item) => item.status === filter);

  const displayedItems =
    sortBy === 'soonest'
      ? [...visible].sort((a, b) =>
          a.expirationDate.localeCompare(b.expirationDate)
        )
      : sortBy === 'most_stock'
        ? [...visible].sort((a, b) => b.quantity - a.quantity)
        : visible;

  const activeFilterLabel =
    filterOptions.find((option) => option.value === filter)?.label ?? '';

  const emptyTitle =
    filter === 'all'
      ? 'No pantry items yet'
      : `No ${activeFilterLabel.toLowerCase()} items`;

  const emptyMessage =
    filter === 'all'
      ? 'Your pantry items will appear here.'
      : 'Choose another expiration status filter.';

  return (
    <FlatList
      key={columns}
      data={displayedItems}
      keyExtractor={(item) => item.id}
      numColumns={columns}
      columnWrapperStyle={columns > 1 ? styles.columnWrapper : undefined}
      style={[styles.list, { backgroundColor: theme.background }]}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: Spacing.md + insets.bottom },
      ]}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      ListHeaderComponentStyle={styles.headerSpacing}
      ListHeaderComponent={
        <View style={styles.headerContainer}>
          <PantrySummaryHeader items={items} />

          <View style={styles.chipRow}>
            {filterOptions.map((option) => (
              <FilterChip
                key={option.value}
                label={option.label}
                selected={filter === option.value}
                onPress={() => setFilter(option.value)}
              />
            ))}
          </View>

          <View style={styles.chipRow}>
            <FilterChip
              label="Soonest"
              selected={sortBy === 'soonest'}
              onPress={() => toggleSort('soonest')}
            />
            <FilterChip
              label="Most Stock"
              selected={sortBy === 'most_stock'}
              onPress={() => toggleSort('most_stock')}
            />
          </View>
        </View>
      }
      ListEmptyComponent={
        <EmptyState title={emptyTitle} message={emptyMessage} />
      }
      renderItem={({ item }) => (
        <PantryItemCard
          item={item}
          style={{ width: cardWidth }}
          onPress={() => router.push(`/item/${item.id}`)}
          onLongPress={() => confirmDelete(item)}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: Spacing.md,
  },
  columnWrapper: {
    gap: Spacing.md,
  },
  separator: {
    height: Spacing.md,
  },
  headerSpacing: {
    marginBottom: Spacing.md,
  },
  headerContainer: {
    gap: Spacing.sm,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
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
});
