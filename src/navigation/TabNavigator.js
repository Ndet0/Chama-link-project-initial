import React, { useContext } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

// Import screens
import HomeScreen from "../screens/Dashboard/HomeScreen";
import MembersScreen from "../screens/Members/MembersScreen";
import PaymentsScreen from "../screens/Payments/PaymentsScreen";
import MinutesScreen from "../screens/Minutes/MinutesScreen";
import ReportsScreen from "../screens/Reports/ReportsScreen";
import EventsScreen from "../screens/Events/EventsScreen";

// Context for roles
import { RoleContext } from "../context/RoleContext";

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  const { role } = useContext(RoleContext); 
  // role can be "chairman", "treasurer", "secretary", "senior", "member"

  const renderTabs = () => {
    switch (role) {
      case "chairman":
        return (
          <>
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Members" component={MembersScreen} />
            <Tab.Screen name="Payments" component={PaymentsScreen} />
            <Tab.Screen name="Minutes" component={MinutesScreen} />
            <Tab.Screen name="Reports" component={ReportsScreen} />
            <Tab.Screen name="Events" component={EventsScreen} />
          </>
        );

      case "treasurer":
        return (
          <>
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Payments" component={PaymentsScreen} />
            <Tab.Screen name="Reports" component={ReportsScreen} />
          </>
        );

      case "secretary":
        return (
          <>
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Minutes" component={MinutesScreen} />
            <Tab.Screen name="Events" component={EventsScreen} />
          </>
        );

      case "senior":
        return (
          <>
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Members" component={MembersScreen} />
            <Tab.Screen name="Reports" component={ReportsScreen} />
          </>
        );

      default:
        return (
          <>
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Events" component={EventsScreen} />
          </>
        );
    }
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#000",
        tabBarInactiveTintColor: "#888",
        tabBarStyle: { backgroundColor: "#fff" },
        tabBarIcon: ({ color, size }) => {
          let iconName;

          switch (route.name) {
            case "Home":
              iconName = "home-outline";
              break;
            case "Members":
              iconName = "people-outline";
              break;
            case "Payments":
              iconName = "cash-outline";
              break;
            case "Minutes":
              iconName = "document-text-outline";
              break;
            case "Reports":
              iconName = "stats-chart-outline";
              break;
            case "Events":
              iconName = "calendar-outline";
              break;
            default:
              iconName = "ellipse-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      {renderTabs()}
    </Tab.Navigator>
  );
};

export default TabNavigator;
