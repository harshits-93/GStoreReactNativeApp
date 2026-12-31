import { Pressable, StyleSheet, Text, View } from "react-native";

import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type { RootStackParamList } from "../../navigation/types";

import theme from "../../theme/theme";

// =========================================================

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

// =========================================================

export default function LoginScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>GStore</Text>

      <Text style={styles.subtitle}>Welcome to GStore</Text>

      <Pressable style={styles.button} onPress={() => navigation.replace("BottomTabs")}>
        <Text style={styles.buttonText}>Continue</Text>
      </Pressable>
    </View>
  );
}

// =========================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.background,
    padding: 24,
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    color: theme.colors.primary,
  },

  subtitle: {
    fontSize: 18,
    color: theme.colors.textPrimary,
    marginTop: 12,
    marginBottom: 28,
  },

  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 10,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
  },
});
