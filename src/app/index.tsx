import { ScrollView, StyleSheet } from 'react-native';
import PantryItemCard from '@/components/PantryItemCard';
import PantrySummaryHeader from '@/components/PantrySummaryHeader';
import { pantryItems } from '@/data/pantryItems';

export default function HomeScreen() {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.listContent}
    >
      <PantrySummaryHeader items={pantryItems} />

      {pantryItems.map((item) => (
        <PantryItemCard key={item.id} item={item} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  listContent: {
    padding: 16,
    gap: 12,
  },
});


