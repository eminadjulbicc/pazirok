import { StyleSheet, Text, View } from 'react-native';
import type { PantryItem } from '@/types';

type PantrySummaryHeaderProps = {
  items: PantryItem[];
};

export default function PantrySummaryHeader({
  items,
}: PantrySummaryHeaderProps) {
  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);
  const urgentCount = items.reduce(
    (count, item) =>
      item.status === 'expiring_soon' || item.status === 'expired'
        ? count + 1
        : count,
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.summaryText}>
        {items.length} items · {totalUnits} total units · {urgentCount} need
        attention
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#E6EEF7',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  summaryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C4259',
  },
});
