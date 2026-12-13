import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { ExpirationStatus, PantryItem } from '@/types';

type PantryItemCardProps = {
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

export default function PantryItemCard({ item }: PantryItemCardProps) {
  const badge = statusConfig[item.status];

  return (
    <Pressable
      onPress={() => console.log('Open', item.id)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Image source={{ uri: item.photoUrl }} style={styles.image} />

      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{item.name}</Text>
          <Text style={styles.quantity}>{item.quantity}x</Text>
        </View>

        <Text style={styles.details}>
          {item.category} · {item.location} · Exp: {item.expirationDate}
        </Text>

        <View style={[styles.badge, { backgroundColor: badge.bg }]}>
          <Text style={[styles.badgeText, { color: badge.text }]}>
            {badge.label}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  pressed: {
    opacity: 0.6,
  },
  image: {
    width: '100%',
    height: 160,
  },
  content: {
    padding: 12,
    gap: 6,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1E293B',
  },
  quantity: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
  },
  details: {
    fontSize: 13,
    color: '#64748B',
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginTop: 2,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
