import EmptyState from "@/components/EmptyState";
import PantryItemForm from "@/components/PantryItemForm";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { usePantryItem, usePantryStore } from "@/store/pantry-store";
import type { PantryItemInput } from "@/types";
import { toFormValues } from "@/utils/validate";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function EditItemModal() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const itemId = Array.isArray(id) ? id[0] : id;
  const status = usePantryStore((s) => s.status);
  const error = usePantryStore((s) => s.error);
  const load = usePantryStore((s) => s.load);
  const updateItem = usePantryStore((s) => s.updateItem);
  const item = usePantryItem(itemId);

  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  if (status === "error") {
    return (
      <View
        style={[styles.centerScreen, { backgroundColor: theme.background }]}
      >
        <Stack.Screen
          options={{
            title: "Error",
            headerLeft: () => (
              <Pressable
                onPress={close}
                style={({ pressed }) => pressed && styles.pressed}
              >
                <Text style={[styles.headerAction, { color: theme.primary }]}>
                  Close
                </Text>
              </Pressable>
            ),
          }}
        />
        <Text style={[styles.errorTitle, { color: theme.text }]}>
          {error ?? "Could not load pantry items"}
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
          <Text style={[styles.retryText, { color: theme.onPrimary }]}>
            Try again
          </Text>
        </Pressable>
      </View>
    );
  }

  if (status !== "ready") {
    return (
      <View
        style={[styles.centerScreen, { backgroundColor: theme.background }]}
      >
        <Stack.Screen
          options={{
            title: "Edit Item",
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
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  if (!item) {
    return (
      <View style={[styles.screen, { backgroundColor: theme.background }]}>
        <Stack.Screen
          options={{
            title: "Item not found",
            headerLeft: () => (
              <Pressable
                onPress={close}
                style={({ pressed }) => pressed && styles.pressed}
              >
                <Text style={[styles.headerAction, { color: theme.primary }]}>
                  Close
                </Text>
              </Pressable>
            ),
          }}
        />

        <EmptyState
          title="Item not found"
          message="We could not find a pantry item with this ID to edit."
        />

        <View
          style={[styles.footer, { paddingBottom: Spacing.lg + insets.bottom }]}
        >
          <Pressable
            onPress={close}
            style={({ pressed }) => [
              styles.closeButton,
              { backgroundColor: theme.card, borderColor: theme.border },
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.closeButtonText, { color: theme.primary }]}>
              Back to the list
            </Text>
          </Pressable>
        </View>
      </View>
    );
  }

  async function handleUpdate(data: PantryItemInput) {
    await updateItem(item!.id, data);
    close();
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: "Edit Item",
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

      <PantryItemForm
        initialValues={toFormValues(item)}
        submitLabel="Save Changes"
        onSubmit={handleUpdate}
      />
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  centerScreen: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  errorTitle: {
    fontSize: FontSize.title,
    fontWeight: "700",
    textAlign: "center",
  },
  retryButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
  },
  retryText: {
    fontSize: FontSize.body,
    fontWeight: "600",
  },
  headerAction: {
    fontSize: FontSize.body,
    fontWeight: "600",
  },
  footer: {
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    paddingHorizontal: Spacing.md,
  },
  closeButton: {
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    alignItems: "center",
  },
  closeButtonText: {
    fontSize: FontSize.body,
    fontWeight: "600",
  },
  pressed: {
    opacity: 0.7,
  },
});
