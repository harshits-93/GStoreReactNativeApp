import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import theme from "../theme/theme";

// =========================================================

function PlaceholderScreens({ title }: { title: string }) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>{title}</Text>
    </SafeAreaView>
  );
}

// =========================================================

export function ProfileScreen() {
  return <PlaceholderScreens title="Profile Screen" />;
}

export function NotificationsScreen() {
  return <PlaceholderScreens title="Notifications Screen" />;
}

export function MyWorkplaceScreen() {
  return <PlaceholderScreens title="My Workplace Screen" />;
}

export function QuizWizardScreen() {
  return <PlaceholderScreens title="Quiz Wizard Screen" />;
}

export function TransportManagementScreen() {
  return <PlaceholderScreens title="Transport Management Screen" />;
}

export function ServiceDeskScreen() {
  return <PlaceholderScreens title="Service Desk Screen" />;
}

export function DirectoryScreen() {
  return <PlaceholderScreens title="Directory Screen" />;
}

export function GlowClassifiedsScreen() {
  return <PlaceholderScreens title="Glow Classifieds Screen" />;
}

// =========================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.background,
  },

  title: {
    fontSize: 20,
    fontWeight: "600",
    color: theme.colors.textPrimary,
  },
});
