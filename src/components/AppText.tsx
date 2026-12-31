import { Text as RNText, TextProps as RNTextProps } from "react-native";

import theme from "@/theme/theme";

// Type of the keys inside theme.typography ("h1" | "h2" | ...).
type TextVariant = keyof typeof theme.typography;

interface AppTextProps extends RNTextProps {
  /** Typography variant — controls size, line height and default weight. */
  variant?: TextVariant;
  children: React.ReactNode;
}

/**
 * Themed text component. Use this everywhere instead of react-native's Text
 * so typography stays consistent and dark mode can restyle it in one place.
 */
export default function AppText({ variant = "body", style, children, ...restProps }: AppTextProps) {
  return (
    <RNText style={[theme.typography[variant], { color: theme.colors.textPrimary }, style]} {...restProps}>
      {children}
    </RNText>
  );
}
