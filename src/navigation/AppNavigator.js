import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import LoginScreen from "./screens/Auth/LoginScreen";
import HomeScreen from "./screens/Dashboard/HomeScreen";
import MembersScreen from "./screens/Dashboard/MembersScreen";
import PaymentsScreen from "./screens/Dashboard/PaymentsScreen";
import MinutesScreen from "./screens/Dashboard/MinutesScreen";
import ReportsScreen from "./screens/Dashboard/ReportsScreen";

import { RoleContext } from "./context/RoleContext";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// 🎯 Define what each role sees in their tab navigator
const RoleBasedTabs = ({ role }) => {
  const getTabs = () => {
    switch (role) {
      case "chairman":
        return [
          { name: "Home", icon: "home-outline", component: HomeScreen },
          { name: "Members", icon: "people-outline", component: MembersScreen },
          { name: "Payments", icon: "cash-outline", component: PaymentsScreen },
          { name: "Reports", icon: "stats-chart-outline", component: ReportsScreen },
        ];
      case "secretary":
        return [
          { name: "Home", icon: "home-outline", component: HomeScreen },
          { name: "Minutes", icon: "document-text-outline", component: MinutesScreen },
          { name: "Members", icon: "people-outline", component: MembersScreen },
        ];
      case "treasurer":
        return [
          { name: "Home", icon: "home-outline", component: HomeScreen },
          { name: "Payments", icon: "cash-outline", component: PaymentsScreen },
          { name: "Reports", icon: "stats-chart-outline", component: ReportsScreen },
        ];
      default:
        return [
          { name: "Home", icon: "home-outline", component: HomeScreen },
          { name: "Members", icon: "people-outline", component: MembersScreen },
        ];
    }
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          const icon = getTabs().find((t) => t.name === route.name)?.icon;
          return <Ionicons name={icon} color={color} size={size} />;
        },
        tabBarActiveTintColor: "#000",
        tabBarInactiveTintColor: "#aaa",
        headerShown: false,
      })}
    >
      {getTabs().map((tab) => (
        <Tab.Screen key={tab.name} name={tab.name} component={tab.component} />
      ))}
    </Tab.Navigator>
  );
};

// 🧠 Master Navigator
const AppNavigator = () => {
  const { role, loading } = useContext(RoleContext);

  if (loading) return null; // Optionally show splash screen

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!role ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : (
          <Stack.Screen name="Main" children={() => <RoleBasedTabs role={role} />} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
