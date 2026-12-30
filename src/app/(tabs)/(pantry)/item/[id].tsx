import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import * as Haptics from 'expo-haptics';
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
  const hydrated = usePantryStore((s) => s.hydrated);
  const consumeItem = usePantryStore((s) => s.consumeItem);
  const deleteItem = usePantryStore((s) => s.deleteItem);
  const item = usePantryItem(itemId);

  function handleBackToList() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  if (!hydrated) {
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

  const currentItem = item;

    function handleConsume() {
    if (currentItem.quantity <= 1) {
      Alert.alert(
        'Finish this item?',
        `Marking the last unit of "${currentItem.name}" as consumed will remove it from your pantry.`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Consume & Remove',
            style: 'destructive',
            onPress: () => {
              if (Platform.OS !== 'web') {
                void Haptics.notificationAsync(
                  Haptics.NotificationFeedbackType.Success
                );
              }
              consumeItem(currentItem.id);
              handleBackToList();
            },
          },
        ]
      );
      return;
    }
    if (Platform.OS !== 'web') {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    consumeItem(currentItem.id);
  }


  function confirmDelete() {
    Alert.alert('Delete item?', `"${currentItem.name}" will be removed.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteItem(currentItem.id);
          handleBackToList();
        },
      },
    ]);
  }

  const badgeColors =
    currentItem.status === 'expired'
      ? { bg: theme.dangerBg, text: theme.dangerText }
      : currentItem.status === 'expiring_soon'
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
          title: currentItem.name,
          headerRight: () => (
            <Link
              href={`/edit-item/${currentItem.id}`}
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
        <Image
  source={{ uri: currentItem.photoUri ?? currentItem.photoUrl }}
  style={styles.photo}
/>

        <View style={styles.headerBlock}>
          <Text style={[styles.title, { color: theme.text }]}>
            {currentItem.name}
          </Text>
          <Text style={[styles.subtitle, { color: theme.muted }]}>
            {currentItem.category} · {currentItem.location}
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
              {currentItem.quantity}x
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
              {statusLabels[currentItem.status]}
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
              {formatDate(currentItem.expirationDate)}
            </Text>
            <Text style={[styles.statLabel, { color: theme.muted }]}>
              Expires
            </Text>
          </View>
        </View>

        {currentItem.storageTips ? (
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
              {currentItem.storageTips}
            </Text>
          </View>
        ) : null}

        {currentItem.consumptionHistory ? (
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
              {currentItem.consumptionHistory}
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
            {currentItem.notes ? currentItem.notes : 'No notes for this item.'}
          </Text>
        </View>

        <Pressable
          onPress={handleConsume}
          style={({ pressed }) => [
            styles.primaryButton,
            { backgroundColor: theme.primary },
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.primaryButtonText, { color: theme.onPrimary }]}>
            {currentItem.quantity > 1
              ? 'Mark 1 Unit as Consumed'
              : 'Mark as Consumed'}
          </Text>
        </Pressable>

        <Pressable
          onPress={confirmDelete}
          style={({ pressed }) => [
            styles.dangerButton,
            { backgroundColor: theme.dangerBg, borderColor: theme.danger },
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.dangerButtonText, { color: theme.dangerText }]}>
            Delete Item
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
  dangerButton: {
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  dangerButtonText: {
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

