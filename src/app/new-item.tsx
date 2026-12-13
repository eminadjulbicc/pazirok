import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Stack, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function NewItemModal() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  return (
    <View
      style={[
        styles.screen,
        {
          backgroundColor: theme.background,
          paddingBottom: Spacing.lg + insets.bottom,
        },
      ]}
    >
      <Stack.Screen
        options={{
          title: "Add Item",
          headerLeft: () => (
            <Pressable
              onPress={close}
              style={({ pressed }) => pressed && styles.pressed}
            >
              <Text style={[styles.headerAction, { color: theme.primary }]}>
                Cancel
              </Text>
            </Pressable>
          ),
        }}
      />

      <View style={styles.container}>
        <View
          style={[
            styles.card,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.title, { color: theme.text }]}>
            New Pantry Item
          </Text>
          <Text style={[styles.body, { color: theme.muted }]}>
            The form for adding an item name, category, expiration date,
            quantity, and photo will be implemented in Week 9.
          </Text>
        </View>

        <Pressable
          onPress={close}
          style={({ pressed }) => [
            styles.doneButton,
            { backgroundColor: theme.primary },
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.doneText, { color: theme.onPrimary }]}>
            Done
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: Spacing.md,
  },
  container: {
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    gap: Spacing.md,
  },
  card: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: "700",
  },
  body: {
    fontSize: FontSize.body,
    lineHeight: 22,
  },
  headerAction: {
    fontSize: FontSize.body,
    fontWeight: "600",
  },
  doneButton: {
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    alignItems: "center",
  },
  doneText: {
    fontSize: FontSize.body,
    fontWeight: "600",
  },
  pressed: {
    opacity: 0.7,
  },
});
