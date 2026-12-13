import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Link, Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EmptyState from '@/components/EmptyState';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { usePantryItem, usePantryStore } from '@/store/pantry-store';
import type { ExpirationStatus } from '@/types';
import { formatDate } from '@/utils/format';

const statusLabels: Record<ExpirationStatus, string> = {
  expired: 'Expired',
  expiring_soon: 'Expiring Soon',
  fresh: 'Fresh',
};

export default function ItemDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const itemId = Array.isArray(id) ? id[0] : id;
  const status = usePantryStore((s) => s.status);
  const error = usePantryStore((s) => s.error);
  const load = usePantryStore((s) => s.load);
  const item = usePantryItem(itemId);

  function handleBackToList() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  if (status === 'error') {
    return (
      <View
        style={[styles.centerScreen, { backgroundColor: theme.background }]}
      >
        <Stack.Screen options={{ title: 'Error' }} />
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
          <Text style={[styles.primaryButtonText, { color: theme.onPrimary }]}>
            Try again
          </Text>
        </Pressable>
      </View>
    );
  }

  if (status !== 'ready') {
    return (
      <View
        style={[styles.centerScreen, { backgroundColor: theme.background }]}
      >
        <Stack.Screen options={{ title: '' }} />
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  if (!item) {
    return (
      <View style={[styles.screen, { backgroundColor: theme.background }]}>
        <Stack.Screen options={{ title: 'Item not found' }} />
        <EmptyState
          title="Item not found"
          message="We could not find a pantry item with this ID."
        />
        <View
          style={[
            styles.notFoundFooter,
            { paddingBottom: Spacing.lg + insets.bottom },
          ]}
        >
          <Pressable
            onPress={handleBackToList}
            style={({ pressed }) => [
              styles.secondaryButton,
              { backgroundColor: theme.card, borderColor: theme.border },
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.secondaryButtonText, { color: theme.primary }]}>
              Back to the list
            </Text>
          </Pressable>
        </View>
      </View>
    );
  }

  const badgeColors =
    item.status === 'expired'
      ? { bg: theme.dangerBg, text: theme.dangerText }
      : item.status === 'expiring_soon'
        ? { bg: theme.warningBg, text: theme.warningText }
        : { bg: theme.successBg, text: theme.successText };

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.background }]}
      contentContainerStyle={[
        styles.scrollContent,
        { paddingBottom: Spacing.lg + insets.bottom },
      ]}
    >
      <Stack.Screen
        options={{
          title: item.name,
          headerRight: () => (
            <Link
              href={`/edit-item/${item.id}`}
              style={{
                color: theme.primary,
                fontSize: FontSize.body,
                fontWeight: '600',
              }}
            >
              Edit
            </Link>
          ),
        }}
      />

      <View style={styles.container}>
        <Image source={{ uri: item.photoUrl }} style={styles.photo} />

        <View style={styles.headerBlock}>
          <Text style={[styles.title, { color: theme.text }]}>{item.name}</Text>
          <Text style={[styles.subtitle, { color: theme.muted }]}>
            {item.category} · {item.location}
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View
            style={[
              styles.statBox,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.statValue, { color: theme.text }]}>
              {item.quantity}x
            </Text>
            <Text style={[styles.statLabel, { color: theme.muted }]}>
              Quantity
            </Text>
          </View>

          <View
            style={[
              styles.statBox,
              { backgroundColor: badgeColors.bg, borderColor: badgeColors.bg },
            ]}
          >
            <Text style={[styles.statValue, { color: badgeColors.text }]}>
              {statusLabels[item.status]}
            </Text>
            <Text style={[styles.statLabel, { color: badgeColors.text }]}>
              Status
            </Text>
          </View>

          <View
            style={[
              styles.statBox,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.statValue, { color: theme.text }]}>
              {formatDate(item.expirationDate)}
            </Text>
            <Text style={[styles.statLabel, { color: theme.muted }]}>
              Expires
            </Text>
          </View>
        </View>

        {item.storageTips ? (
          <View
            style={[
              styles.card,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.cardHeading, { color: theme.text }]}>
              Storage Tips
            </Text>
            <Text style={[styles.cardBody, { color: theme.muted }]}>
              {item.storageTips}
            </Text>
          </View>
        ) : null}

        {item.consumptionHistory ? (
          <View
            style={[
              styles.card,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.cardHeading, { color: theme.text }]}>
              Consumption History
            </Text>
            <Text style={[styles.cardBody, { color: theme.muted }]}>
              {item.consumptionHistory}
            </Text>
          </View>
        ) : null}

        <View
          style={[
            styles.card,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.cardHeading, { color: theme.text }]}>Notes</Text>
          <Text style={[styles.cardBody, { color: theme.muted }]}>
            {item.notes ? item.notes : 'No notes for this item.'}
          </Text>
        </View>

        <Pressable
          onPress={() => console.log('Mark as consumed:', item.id)}
          style={({ pressed }) => [
            styles.primaryButton,
            { backgroundColor: theme.primary },
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.primaryButtonText, { color: theme.onPrimary }]}>
            Mark as Consumed
          </Text>
        </Pressable>

        <Pressable
          onPress={handleBackToList}
          style={({ pressed }) => [
            styles.secondaryButton,
            { backgroundColor: theme.card, borderColor: theme.border },
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.secondaryButtonText, { color: theme.primary }]}>
            Back to the list
          </Text>
        </Pressable>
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
  scrollContent: {
    padding: Spacing.md,
  },
  container: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    gap: Spacing.md,
  },
  photo: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: Radius.md,
  },
  headerBlock: {
    gap: Spacing.xs,
  },
  title: {
    fontSize: FontSize.hero,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: FontSize.body,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.xs,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  statValue: {
    fontSize: FontSize.small,
    fontWeight: '700',
    textAlign: 'center',
  },
  statLabel: {
    fontSize: FontSize.small,
    textAlign: 'center',
  },
  card: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  cardHeading: {
    fontSize: FontSize.title,
    fontWeight: '700',
  },
  cardBody: {
    fontSize: FontSize.body,
    lineHeight: 22,
  },
  primaryButton: {
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  secondaryButton: {
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.7,
  },
  notFoundFooter: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    paddingHorizontal: Spacing.md,
  },
});

