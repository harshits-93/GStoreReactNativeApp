import { useMemo, useState } from "react";
import { ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";

import AppButton from "@/components/AppButton";
import AppText from "@/components/AppText";
import theme from "@/theme/theme";

/**
 * Temporary screen to visually test design-system components as we build them.
 * Not part of the assignment deliverable — delete once real screens consume the components.
 */
export default function DesignSystemDemoScreen() {
  const { width } = useWindowDimensions();
  const [pressCount, setPressCount] = useState(0);

  // Responsive column count: 2 columns on small phones, 3 on large phones/tablets.
  const numColumns = width < 380 ? 2 : 3;

  // Demo tiles for the responsive grid.
  const tiles = useMemo(() => Array.from({ length: 6 }, (_, i) => `Tile ${i + 1}`), []);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      {/* Typography */}
      <AppText variant="h1">Design System</AppText>
      <AppText variant="caption" style={{ color: theme.colors.textSecondary }}>
        Visual test of every primitive. Resize the window to see the grid adapt.
      </AppText>

      {/* Buttons */}
      <AppText variant="h3">Buttons</AppText>
      <AppButton title={`Pressed ${pressCount} times`} onPress={() => setPressCount(pressCount + 1)} />
      <AppButton title="Disabled button" onPress={() => {}} disabled />

      {/* Responsive Flexbox grid via useWindowDimensions */}
      <AppText variant="h3">
        Responsive grid ({numColumns} columns at {Math.round(width)}pt)
      </AppText>
      <View style={styles.grid}>
        {tiles.map((tile) => (
          <View key={tile} style={[styles.tile, { width: `${100 / numColumns - 2}%` }]}>
            <AppText variant="label">{tile}</AppText>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  container: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
  },
  tile: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderWidth: 1,
    borderRadius: theme.radius.card,
    padding: theme.spacing.lg,
    alignItems: "center",
  },
});
