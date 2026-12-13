import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import type { ExpirationStatus, PantryItem } from "@/types";
import {
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type PantryItemDetailsProps = {
  item: PantryItem;
};

const statusLabels: Record<ExpirationStatus, string> = {
  expired: "Expired",
  expiring_soon: "Expiring Soon",
  fresh: "Fresh",
};

export default function PantryItemDetails({ item }: PantryItemDetailsProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const badgeColors =
    item.status === "expired"
      ? { bg: theme.dangerBg, text: theme.dangerText }
      : item.status === "expiring_soon"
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
      <View style={styles.container}>
        <Image source={{ uri: item.photoUrl }} style={styles.photo} />

        <View style={styles.headerBlock}>
          <Text style={[styles.title, { color: theme.text }]}>{item.name}</Text>
          <View style={[styles.badge, { backgroundColor: badgeColors.bg }]}>
            <Text style={[styles.badgeText, { color: badgeColors.text }]}>
              {statusLabels[item.status]}
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: theme.muted }]}>
              Expiration Date
            </Text>
            <Text style={[styles.detailValue, { color: theme.text }]}>
              {item.expirationDate}
            </Text>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: theme.muted }]}>
              Quantity
            </Text>
            <Text style={[styles.detailValue, { color: theme.text }]}>
              {item.quantity}x
            </Text>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: theme.muted }]}>
              Category
            </Text>
            <Text style={[styles.detailValue, { color: theme.text }]}>
              {item.category}
            </Text>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: theme.muted }]}>
              Storage Location
            </Text>
            <Text style={[styles.detailValue, { color: theme.text }]}>
              {item.location}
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

        {item.notes ? (
          <View
            style={[
              styles.card,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.cardHeading, { color: theme.text }]}>
              Notes
            </Text>
            <Text style={[styles.cardBody, { color: theme.muted }]}>
              {item.notes}
            </Text>
          </View>
        ) : null}

        <Pressable
          onPress={() => console.log("Mark as consumed:", item.id)}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: theme.primary },
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.buttonText, { color: theme.onPrimary }]}>
            Mark as Consumed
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
  scrollContent: {
    padding: Spacing.md,
  },
  container: {
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    gap: Spacing.md,
  },
  photo: {
    width: "100%",
    aspectRatio: 16 / 9,
    borderRadius: Radius.md,
  },
  headerBlock: {
    alignItems: "center",
    gap: Spacing.sm,
  },
  title: {
    fontSize: FontSize.hero,
    fontWeight: "700",
    textAlign: "center",
  },
  badge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.pill,
  },
  badgeText: {
    fontSize: FontSize.small,
    fontWeight: "600",
  },
  card: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: Spacing.md,
  },
  detailLabel: {
    fontSize: FontSize.body,
  },
  detailValue: {
    fontSize: FontSize.body,
    fontWeight: "600",
    flexShrink: 1,
    textAlign: "right",
  },
  divider: {
    height: 1,
  },
  cardHeading: {
    fontSize: FontSize.title,
    fontWeight: "700",
  },
  cardBody: {
    fontSize: FontSize.body,
    lineHeight: 22,
  },
  button: {
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    alignItems: "center",
  },
  pressed: {
    opacity: 0.7,
  },
  buttonText: {
    fontSize: FontSize.body,
    fontWeight: "600",
  },
});
