import { NavigatorScreenParams } from "@react-navigation/native";

// =========================================================
// ROOT STACK
// =========================================================
export type RootStackParamList = {
  Login: undefined;
  BottomTabs: NavigatorScreenParams<BottomTabParamList> | undefined;
};

// =========================================================
// BOTTOM TAB
// =========================================================
export type BottomTabParamList = {
  Profile: undefined;
  Home: NavigatorScreenParams<HomeStackParamList> | undefined;
  Notifications: undefined;
};

// =========================================================
// HOME STACK
// This type represents the screens that are part of the Home stack navigator i.e Home tab.
// =========================================================

export type HomeStackParamList = {
  Dashboard: undefined;
  MyWorkplace: undefined;
  QuizWizard: undefined;
  TransportManagement: undefined;
  ServiceDesk: undefined;
  Directory: undefined;
  GlowClassifieds: undefined;
};
