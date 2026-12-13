import FilterChip from "@/components/FilterChip";
import FormField from "@/components/FormField";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import type { PantryItemInput } from "@/data/api";
import { useTheme } from "@/hooks/use-theme";
import type { FoodCategory, StorageLocation } from "@/types";
import {
    parseQuantity,
    validatePantryForm,
    type PantryFormValues,
} from "@/utils/validate";
import { useHeaderHeight } from "expo-router/react-navigation";
import { useRef, useState } from "react";
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Pressable,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    View,
    type TextInputInstance,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type PantryItemFormProps = {
  initialValues: PantryFormValues;
  submitLabel: string;
  onSubmit: (data: PantryItemInput) => Promise<void>;
};

const categories: FoodCategory[] = [
  "Dairy",
  "Produce",
  "Bakery",
  "Meat",
  "Pantry",
  "Beverages",
];

const locations: StorageLocation[] = ["Fridge", "Freezer", "Pantry", "Counter"];

export default function PantryItemForm({
  initialValues,
  submitLabel,
  onSubmit,
}: PantryItemFormProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();

  const [values, setValues] = useState<PantryFormValues>(initialValues);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  const dateRef = useRef<TextInputInstance>(null);
  const quantityRef = useRef<TextInputInstance>(null);

  function set<K extends keyof PantryFormValues>(
    key: K,
    value: PantryFormValues[K],
  ) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  const errors = validatePantryForm(values);

  async function handleSave() {
    if (saving) {
      return;
    }

    setSubmitted(true);
    if (Object.keys(errors).length > 0) {
      return;
    }

    if (!values.category || !values.location) {
      return;
    }

    setSaving(true);
    try {
      const trimmedNotes = values.notes.trim();
      await onSubmit({
        name: values.name.trim(),
        expirationDate: values.expirationDate.trim(),
        quantity: parseQuantity(values.quantity),
        category: values.category,
        location: values.location,
        notes: values.hasNotes && trimmedNotes ? trimmedNotes : undefined,
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: theme.background }]}
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView
        style={styles.flex}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Spacing.lg + insets.bottom },
        ]}
      >
        <View style={styles.container}>
          <FormField
            label="Item Name"
            placeholder="e.g. Organic Milk"
            value={values.name}
            onChangeText={(text) => set("name", text)}
            autoCapitalize="words"
            keyboardType="default"
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => dateRef.current?.focus()}
            error={submitted ? errors.name : undefined}
          />

          <FormField
            ref={dateRef}
            label="Expiration Date (YYYY-MM-DD)"
            placeholder="e.g. 2026-12-28"
            value={values.expirationDate}
            onChangeText={(text) => set("expirationDate", text)}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="numbers-and-punctuation"
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => quantityRef.current?.focus()}
            error={submitted ? errors.expirationDate : undefined}
          />

          <FormField
            ref={quantityRef}
            label="Quantity"
            placeholder="e.g. 2 or 1,5"
            value={values.quantity}
            onChangeText={(text) => set("quantity", text)}
            keyboardType="decimal-pad"
            returnKeyType="done"
            error={submitted ? errors.quantity : undefined}
          />

          <View style={styles.group}>
            <Text style={[styles.groupLabel, { color: theme.text }]}>
              Category
            </Text>
            <View style={styles.chipRow}>
              {categories.map((category) => (
                <FilterChip
                  key={category}
                  label={category}
                  selected={values.category === category}
                  onPress={() => set("category", category)}
                />
              ))}
            </View>
            {submitted && errors.category ? (
              <Text style={[styles.error, { color: theme.danger }]}>
                {errors.category}
              </Text>
            ) : null}
          </View>

          <View style={styles.group}>
            <Text style={[styles.groupLabel, { color: theme.text }]}>
              Storage Location
            </Text>
            <View style={styles.chipRow}>
              {locations.map((location) => (
                <FilterChip
                  key={location}
                  label={location}
                  selected={values.location === location}
                  onPress={() => set("location", location)}
                />
              ))}
            </View>
            {submitted && errors.location ? (
              <Text style={[styles.error, { color: theme.danger }]}>
                {errors.location}
              </Text>
            ) : null}
          </View>

          <View
            style={[
              styles.switchRow,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.switchLabel, { color: theme.text }]}>
              Add notes
            </Text>
            <Switch
              value={values.hasNotes}
              onValueChange={(enabled) => set("hasNotes", enabled)}
              trackColor={{ false: theme.border, true: theme.primary }}
            />
          </View>

          {values.hasNotes ? (
            <FormField
              label="Notes"
              placeholder="e.g. Opened this morning for coffee"
              value={values.notes}
              onChangeText={(text) => set("notes", text)}
              autoCapitalize="sentences"
              multiline
              numberOfLines={3}
              textAlignVertical="top"
              style={styles.multilineInput}
            />
          ) : null}

          <Pressable
            onPress={handleSave}
            disabled={saving}
            style={({ pressed }) => [
              styles.submitButton,
              { backgroundColor: theme.primary },
              (pressed || saving) && styles.pressed,
            ]}
          >
            {saving ? (
              <ActivityIndicator color={theme.onPrimary} />
            ) : (
              <Text style={[styles.submitText, { color: theme.onPrimary }]}>
                {submitLabel}
              </Text>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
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
  group: {
    gap: Spacing.xs,
  },
  groupLabel: {
    fontSize: FontSize.small,
    fontWeight: "600",
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  error: {
    fontSize: FontSize.small,
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  switchLabel: {
    fontSize: FontSize.body,
    fontWeight: "600",
  },
  multilineInput: {
    minHeight: 96,
    paddingTop: Spacing.sm,
  },
  submitButton: {
    minHeight: 50,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
    marginTop: Spacing.xs,
  },
  pressed: {
    opacity: 0.7,
  },
  submitText: {
    fontSize: FontSize.body,
    fontWeight: "600",
  },
});
