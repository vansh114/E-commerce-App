import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../context/auth-context";
import { useCallback, useEffect } from "react";
import { useUser } from "../context/user-context";
import { useFocusEffect } from "@react-navigation/native";

const Profile = ({ navigation }) => {
  const { logout } = useAuth();
  const user = useUser().profile;
  const { fetchProfile, resetUserState } = useUser();

  // useEffect(() => {
  //   fetchProfile();
  // }, []);

  useFocusEffect(
    useCallback(() => {
      fetchProfile();
    }, [])
  );

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", onPress: logout },
    ]);
    resetUserState();
  };

  const menuItems = [
    {
      title: "My Orders",
      icon: "bag-outline",
      onPress: () => navigation.navigate("Orders"),
    },
    {
      title: "Profile Settings",
      icon: "person-outline",
      onPress: () => navigation.navigate("ProfileSettings"),
    },
    {
      title: "Help & Support",
      icon: "help-circle-outline",
      onPress: () => {
        Alert.alert("Help & Support", "Contact us at support@shopapp.com");
      },
    },
    {
      title: "About Us",
      icon: "information-circle-outline",
      onPress: () => {
        Alert.alert("About Us", "ShopApp v1.0.0\nBuilt with React Native.");
      },
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={40} color="#007AFF" />
        </View>
        <Text style={styles.userName}>{user?.name}</Text>
        <Text style={styles.userEmail}>{user?.email}</Text>
      </View>

      <View style={styles.menuContainer}>
        {menuItems.map((item, index) => (
          <Pressable style={styles.menuItem} key={index} onPress={item.onPress}>
            <Ionicons name={item.icon} size={24} color="#007AFF" />
            <Text style={styles.menuText}>{item.title}</Text>
            <Ionicons name="chevron-forward" size={24} color="#ccc" />
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.logoutButton} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={24} color="#dc3545" />
        <Text style={styles.logoutText}>Logout</Text>
      </Pressable>
    </ScrollView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    backgroundColor: "white",
    alignItems: "center",
    paddingVertical: 32,
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#f0f8ff",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  userName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    color: "#666",
  },
  menuContainer: {
    backgroundColor: "white",
    marginHorizontal: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    color: "#333",
    marginLeft: 16,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white",
    marginHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 32,
  },
  logoutText: {
    fontSize: 16,
    color: "#dc3545",
    marginLeft: 8,
    fontWeight: "600",
  },
});
