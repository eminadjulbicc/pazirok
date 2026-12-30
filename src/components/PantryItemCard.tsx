import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import type { ExpirationStatus, PantryItem } from "@/types";
import { formatDate } from "@/utils/format";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

type PantryItemCardProps = {
  item: PantryItem;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  onLongPress?: () => void;
};

const statusLabels: Record<ExpirationStatus, string> = {
  expired: "Expired",
  expiring_soon: "Expiring Soon",
  fresh: "Fresh",
};

export default function PantryItemCard({
  item,
  style,
  onPress,
  onLongPress,
}: PantryItemCardProps) {
  const theme = useTheme();
  const statusLabel = statusLabels[item.status];
  const formattedDate = formatDate(item.expirationDate);

  const badgeColors =
    item.status === "expired"
      ? { bg: theme.dangerBg, text: theme.dangerText }
      : item.status === "expiring_soon"
        ? { bg: theme.warningBg, text: theme.warningText }
        : { bg: theme.successBg, text: theme.successText };

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      android_ripple={{ color: theme.border }}
      accessibilityRole="button"
      accessibilityLabel={`${item.name}, quantity ${item.quantity}, ${item.category} in ${item.location}, ${statusLabel}, expires ${formattedDate}`}
      accessibilityHint="Opens the item. Long press to delete."
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.border },
        pressed && styles.pressed,
        style,
      ]}
    >
      <View>
        <Image source={{ uri: item.photoUri ?? item.photoUrl }} style={styles.photo} />
        <Text
          style={[
            styles.badge,
            { backgroundColor: badgeColors.bg, color: badgeColors.text },
          ]}
        >
          {statusLabel}
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={[styles.title, { color: theme.text }]}>{item.name}</Text>
          <Text style={[styles.quantity, { color: theme.primary }]}>
            {item.quantity}x
          </Text>
        </View>

        <Text style={[styles.details, { color: theme.muted }]}>
          {item.category} · {item.location} · Exp: {formattedDate}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.md,
    borderWidth: 1,
    overflow: "hidden",
  },
  pressed: {
    opacity: 0.6,
  },
  photo: {
    width: "100%",
    aspectRatio: 16 / 9,
  },
  badge: {
    position: "absolute",
    top: Spacing.sm,
    right: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.pill,
    fontSize: FontSize.small,
    fontWeight: "600",
    overflow: "hidden",
  },
  content: {
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: Spacing.sm,
  },
  title: {
    flex: 1,
    fontSize: FontSize.title,
    fontWeight: "700",
  },
  quantity: {
    fontSize: FontSize.body,
    fontWeight: "700",
  },
  details: {
    fontSize: FontSize.small,
  },
});
