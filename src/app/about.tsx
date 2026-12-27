import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { getSamplePantryItems } from '@/data/pantryItems';
import { useTheme } from '@/hooks/use-theme';
import { usePantryStore } from '@/store/pantry-store';
import { usePreferencesStore } from '@/store/preferences-store';

export default function AboutScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  async function reset() {
    await usePantryStore.persist.clearStorage();
    await usePreferencesStore.persist.clearStorage();
    usePantryStore.setState({ items: getSamplePantryItems() });
    usePreferencesStore.getState().resetPreferences();
  }

  function confirmReset() {
    Alert.alert(
      'Reset sample data?',
      'All saved pantry changes and filter preferences on this device will be cleared and replaced with the default items.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            void reset();
          },
        },
      ]
    );
  }

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.background }]}
      contentContainerStyle={[
        styles.scrollContent,
        { paddingBottom: Spacing.lg + insets.bottom },
      ]}
    >
      <View style={styles.container}>
        <Text style={[styles.title, { color: theme.text }]}>PaziRok</Text>
        <Text style={[styles.subtitle, { color: theme.primary }]}>
          Smart Pantry & Expiration Tracker
        </Text>

        <View
          style={[
            styles.card,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.body, { color: theme.text }]}>
            PaziRok helps you track home groceries, monitor expiration dates,
            and organize your fridge and pantry inventory so good food never
            goes to waste.
          </Text>
          <Text style={[styles.body, { color: theme.muted }]}>
            Filter items by expiration urgency, view storage tips and notes for
            every product, and keep your household inventory up to date.
          </Text>
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Device Storage
          </Text>
          <Text style={[styles.body, { color: theme.muted }]}>
            Clear saved pantry data and restore the original sample items for
            testing.
          </Text>
          <Pressable
            onPress={confirmReset}
            style={({ pressed }) => [
              styles.resetButton,
              { backgroundColor: theme.dangerBg, borderColor: theme.danger },
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.resetText, { color: theme.dangerText }]}>
              Reset Sample Data
            </Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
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
  title: {
    fontSize: FontSize.hero,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: FontSize.title,
    fontWeight: '700',
  },
  card: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  body: {
    fontSize: FontSize.body,
    lineHeight: 24,
  },
  resetButton: {
    marginTop: Spacing.xs,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  resetText: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.7,
  },
});
