import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import type { PantryItem } from "@/types";
import { StyleSheet, Text, View } from "react-native";

type PantrySummaryHeaderProps = {
  items: PantryItem[];
};

export default function PantrySummaryHeader({
  items,
}: PantrySummaryHeaderProps) {
  const theme = useTheme();

  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);
  const urgentCount = items.reduce(
    (count, item) =>
      item.status === "expiring_soon" || item.status === "expired"
        ? count + 1
        : count,
    0,
  );

  return (
    <View style={styles.row}>
      <View
        style={[
          styles.box,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <Text style={[styles.value, { color: theme.primary }]}>
          {items.length}
        </Text>
        <Text style={[styles.label, { color: theme.muted }]}>Items</Text>
      </View>

      <View
        style={[
          styles.box,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <Text style={[styles.value, { color: theme.primary }]}>
          {totalUnits}
        </Text>
        <Text style={[styles.label, { color: theme.muted }]}>Units</Text>
      </View>

      <View
        style={[
          styles.box,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <Text style={[styles.value, { color: theme.dangerText }]}>
          {urgentCount}
        </Text>
        <Text style={[styles.label, { color: theme.muted }]}>Urgent</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  box: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  value: {
    fontSize: FontSize.title,
    fontWeight: "700",
  },
  label: {
    fontSize: FontSize.small,
    textAlign: "center",
  },
});
