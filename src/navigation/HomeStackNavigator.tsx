import DashboardScreen from "@/screens/home/DashboardScreen";
import {
  DirectoryScreen,
  GlowClassifiedsScreen,
  MyWorkplaceScreen,
  QuizWizardScreen,
  ServiceDeskScreen,
  TransportManagementScreen,
} from "@/screens/PlaceholderScreens";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { HomeStackParamList } from "./types";

import theme from "@/theme/theme";

const HomeStack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStackNavigator() {
  return (
    <HomeStack.Navigator
      initialRouteName="Dashboard"
      screenOptions={{
        headerTintColor: theme.colors.primary,
        headerStyle: {
          backgroundColor: theme.colors.surface,
        },
        headerTitleStyle: {
          fontWeight: "600",
        },
      }}
    >
      <HomeStack.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          headerShown: false,
        }}
      />

      <HomeStack.Screen
        name="MyWorkplace"
        component={MyWorkplaceScreen}
        options={{
          title: "My Workplace",
        }}
      />

      <HomeStack.Screen
        name="QuizWizard"
        component={QuizWizardScreen}
        options={{
          title: "Quiz Wizard",
        }}
      />

      <HomeStack.Screen
        name="TransportManagement"
        component={TransportManagementScreen}
        options={{
          title: "Transport Management",
        }}
      />

      <HomeStack.Screen
        name="ServiceDesk"
        component={ServiceDeskScreen}
        options={{
          title: "Service Desk",
        }}
      />

      <HomeStack.Screen
        name="Directory"
        component={DirectoryScreen}
        options={{
          title: "Directory",
        }}
      />

      <HomeStack.Screen
        name="GlowClassifieds"
        component={GlowClassifiedsScreen}
        options={{
          title: "Glow Classifieds",
        }}
      />
    </HomeStack.Navigator>
  );
}
