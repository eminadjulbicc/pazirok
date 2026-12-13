import PantryItemForm from "@/components/PantryItemForm";
import { FontSize } from "@/constants/theme";
import { savePantryItem, type PantryItemInput } from "@/data/api";
import { useTheme } from "@/hooks/use-theme";
import { emptyFormValues } from "@/utils/validate";
import { Stack, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";

export default function NewItemModal() {
  const router = useRouter();
  const theme = useTheme();

  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  async function handleCreate(data: PantryItemInput) {
    await savePantryItem(data);
    close();
  }

  return (
    <>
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

      <PantryItemForm
        initialValues={emptyFormValues}
        submitLabel="Save Item"
        onSubmit={handleCreate}
      />
    </>
  );
}

const styles = StyleSheet.create({
  headerAction: {
    fontSize: FontSize.body,
    fontWeight: "600",
  },
  pressed: {
    opacity: 0.7,
  },
});
