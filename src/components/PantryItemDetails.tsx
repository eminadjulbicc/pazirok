import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { ExpirationStatus, PantryItem } from '@/types';

type PantryItemDetailsProps = {
  item: PantryItem;
};

const statusConfig: Record<
  ExpirationStatus,
  { label: string; bg: string; text: string }
> = {
  expired: { label: 'Expired', bg: '#FEE2E2', text: '#991B1B' },
  expiring_soon: { label: 'Expiring Soon', bg: '#FCE7E7', text: '#B91C1C' },
  fresh: { label: 'Fresh', bg: '#DCFCE7', text: '#166534' },
};

export default function PantryItemDetails({ item }: PantryItemDetailsProps) {
  const badge = statusConfig[item.status];

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
    >
      <Image source={{ uri: item.photoUrl }} style={styles.image} />

      <View style={styles.headerBlock}>
        <Text style={styles.title}>{item.name}</Text>
        <View style={[styles.badge, { backgroundColor: badge.bg }]}>
          <Text style={[styles.badgeText, { color: badge.text }]}>
            {badge.label}
          </Text>
        </View>
      </View>

      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Expires</Text>
          <Text style={styles.metaValue}>{item.expirationDate}</Text>
        </View>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Quantity</Text>
          <Text style={styles.metaValue}>{item.quantity}x</Text>
        </View>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Location</Text>
          <Text style={styles.metaValue}>
            {item.category} · {item.location}
          </Text>
        </View>
      </View>

      {item.storageTips ? (
        <View style={styles.infoCard}>
          <Text style={styles.cardHeading}>Storage Tips</Text>
          <Text style={styles.cardBody}>{item.storageTips}</Text>
        </View>
      ) : null}

      {item.consumptionHistory ? (
        <View style={styles.infoCard}>
          <Text style={styles.cardHeading}>Consumption History</Text>
          <Text style={styles.cardBody}>{item.consumptionHistory}</Text>
        </View>
      ) : null}

      {item.notes ? (
        <View style={styles.infoCard}>
          <Text style={styles.cardHeading}>Notes</Text>
          <Text style={styles.cardBody}>{item.notes}</Text>
        </View>
      ) : null}

      <Pressable
        onPress={() => console.log('Mark as consumed:', item.id)}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonText}>Mark as Consumed</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  container: {
    paddingBottom: 32,
    gap: 16,
  },
  image: {
    width: '100%',
    height: 240,
  },
  headerBlock: {
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1E293B',
    textAlign: 'center',
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  metaItem: {
    alignItems: 'center',
    gap: 4,
  },
  metaLabel: {
    fontSize: 12,
    color: '#64748B',
  },
  metaValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  infoCard: {
    marginHorizontal: 16,
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 6,
  },
  cardHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
  },
  cardBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#475569',
  },
  button: {
    marginHorizontal: 16,
    marginTop: 8,
    backgroundColor: '#4F6D8A',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
