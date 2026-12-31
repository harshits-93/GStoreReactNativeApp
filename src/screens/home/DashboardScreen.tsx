import {
    Alert,
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type { HomeStackParamList } from "../../navigation/types";

import theme from "../../theme/theme";

// =========================================================

type Props = NativeStackScreenProps<HomeStackParamList, "Dashboard">;

type ModuleRoute = "MyWorkplace" | "Directory" | "GlowClassifieds";

type ModuleItem = {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  route?: ModuleRoute;
};

// =========================================================

const MODULES: ModuleItem[] = [
  {
    id: "1",
    title: "My Workplace",
    icon: "briefcase-outline",
    route: "MyWorkplace",
  },
  {
    id: "2",
    title: "Quiz Wizard",
    icon: "trophy-outline",
  },
  {
    id: "3",
    title: "Transport Management",
    icon: "car-outline",
  },
  {
    id: "4",
    title: "Service Desk",
    icon: "headset-outline",
  },
  {
    id: "5",
    title: "Directory",
    icon: "people-outline",
    route: "Directory",
  },
  {
    id: "6",
    title: "Glow Classifieds",
    icon: "pricetag-outline",
    route: "GlowClassifieds",
  },
];

// =========================================================

export default function ApplicationBoardScreen({ navigation }: Props) {
  const { width } = useWindowDimensions();

  // Initial responsive breakpoint; tune after device testing.
  const numColumns = width >= 600 ? 3 : 2;

  const handleModulePress = (item: ModuleItem) => {
    if (item.route) {
      navigation.navigate(item.route);
    } else {
      Alert.alert("Coming Soon", `${item.title} will be available soon.`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Application Board</Text>

      <Text style={styles.sectionTitle}>Applications</Text>

      <FlatList
        key={numColumns}
        data={MODULES}
        numColumns={numColumns}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}

        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => handleModulePress(item)}>
            <Ionicons name={item.icon} size={32} color={theme.colors.primary} />

            <Text style={styles.cardTitle}>{item.title}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

// =========================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  heading: {
    fontSize: 24,
    fontWeight: "700",
    color: theme.colors.textPrimary,
    paddingHorizontal: 20,
    paddingTop: 24,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: theme.colors.textPrimary,
    paddingHorizontal: 20,
    marginTop: 24,
    marginBottom: 12,
  },

  list: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },

  card: {
    flex: 1,
    minHeight: 130,
    marginHorizontal: 6,
    marginBottom: 12,
    backgroundColor: theme.colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    gap: 12,
  },

  cardTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.textPrimary,
    textAlign: "center",
  },
});
