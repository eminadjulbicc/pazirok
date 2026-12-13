import { ScrollView, StyleSheet } from 'react-native';
import PantryItemCard from '@/components/PantryItemCard';
import PantrySummaryHeader from '@/components/PantrySummaryHeader';
import { pantryItems } from '@/data/pantryItems';
// Uncomment to temporarily test Task 7 (Details Component):
// import PantryItemDetails from '@/components/PantryItemDetails';

export default function HomeScreen() {
  // For Task 7 verification, temporarily return:
  // return <PantryItemDetails item={pantryItems[0]} />;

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

