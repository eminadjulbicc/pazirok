import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function AboutScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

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
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    gap: Spacing.md,
  },
  title: {
    fontSize: FontSize.hero,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: FontSize.body,
    fontWeight: "600",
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
});
