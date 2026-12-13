import { StyleSheet, View } from 'react-native';
import { Link, Stack } from 'expo-router';
import EmptyState from '@/components/EmptyState';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function NotFoundScreen() {
  const theme = useTheme();

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <Stack.Screen options={{ title: 'Not Found' }} />

      <View style={styles.content}>
        <EmptyState
          title="Screen not found"
          message="The address you opened does not exist in PaziRok."
        />
        <Link
          href="/"
          replace
          style={[
            styles.linkButton,
            { backgroundColor: theme.primary, color: theme.onPrimary },
          ]}
        >
          Back to Pantry
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: Spacing.md,
  },
  content: {
    flex: 1,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
  },
  linkButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
    fontSize: FontSize.body,
    fontWeight: '600',
    overflow: 'hidden',
  },
});
