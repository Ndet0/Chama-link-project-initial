import React, { useContext } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { RoleContext } from "../../context/RoleContext";

const HomeScreen = ({ navigation }) => {
  const { role } = useContext(RoleContext);

  const renderRoleHeader = () => {
    switch (role) {
      case "chairman":
        return "Chairman's Control Panel";
      case "secretary":
        return "Secretary's Workspace";
      case "treasurer":
        return "Treasurer's Desk";
      case "senior":
        return "Senior Member Dashboard";
      default:
        return "Member Dashboard";
    }
  };

  const renderActions = () => {
    const baseActions = [
      { icon: "people-outline", label: "Members", route: "Members" },
      { icon: "calendar-outline", label: "Events", route: "Events" },
    ];

    const roleActions = {
      chairman: [
        ...baseActions,
        { icon: "document-text-outline", label: "Minutes", route: "Minutes" },
        { icon: "cash-outline", label: "Payments", route: "Payments" },
        { icon: "stats-chart-outline", label: "Reports", route: "Reports" },
      ],
      secretary: [
        { icon: "document-text-outline", label: "Minutes", route: "Minutes" },
        { icon: "calendar-outline", label: "Events", route: "Events" },
      ],
      treasurer: [
        { icon: "cash-outline", label: "Payments", route: "Payments" },
        { icon: "stats-chart-outline", label: "Reports", route: "Reports" },
      ],
      senior: [
        { icon: "people-outline", label: "Members", route: "Members" },
        { icon: "stats-chart-outline", label: "Reports", route: "Reports" },
      ],
      member: baseActions,
    };

    return roleActions[role] || baseActions;
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.headerText}>{renderRoleHeader()}</Text>
      <Text style={styles.subText}>Welcome back! Here’s your quick access panel.</Text>

      <View style={styles.grid}>
        {renderActions().map((action, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            onPress={() => navigation.navigate(action.route)}
          >
            <Ionicons name={action.icon} size={36} color="#000" />
            <Text style={styles.label}>{action.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  headerText: {
    fontSize: 22,
    fontWeight: "600",
    color: "#000",
  },
  subText: {
    color: "#666",
    marginVertical: 6,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 20,
  },
  card: {
    width: "47%",
    backgroundColor: "#f8f8f8",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  label: {
    marginTop: 8,
    color: "#000",
    fontWeight: "500",
  },
});

export default HomeScreen;
