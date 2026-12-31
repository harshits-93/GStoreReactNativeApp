import theme from "@/theme/theme";
import { Pressable, StyleSheet } from "react-native";
import AppText from "./AppText";

interface AppButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}

const AppButton = ({ title, onPress, disabled = false }: AppButtonProps) => {
  return (
    <Pressable
      style={({ pressed }) => [styles.button, disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled}
    >
      <AppText style={styles.label}>{title}</AppText>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.md,
    borderRadius: theme.radius.button,
    alignItems: "center",
  },
  disabled: { opacity: 0.5 },
  label: { color: theme.colors.textOnPrimary, fontWeight: "600" },
});

export default AppButton;
