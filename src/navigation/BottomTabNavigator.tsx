import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NotificationsScreen, ProfileScreen } from "../screens/PlaceholderScreens";
import theme from "../theme/theme";
import HomeStackNavigator from "./HomeStackNavigator";
import type { BottomTabParamList } from "./types";

const tabIcons = {
  Profile: {
    active: "person",
    inactive: "person-outline",
  },
  Home: {
    active: "home",
    inactive: "home-outline",
  },
  Notifications: {
    active: "notifications",
    inactive: "notifications-outline",
  },
} as const;

const Tab = createBottomTabNavigator<BottomTabParamList>();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      backBehavior="initialRoute"
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: theme.colors.primary,

        tabBarInactiveTintColor: theme.colors.textSecondary,

        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },

        tabBarHideOnKeyboard: true,

        tabBarIcon: ({ focused, color, size }) => (
          <Ionicons
            name={tabIcons[route.name][focused ? "active" : "inactive"]}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Home" component={HomeStackNavigator} />
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
