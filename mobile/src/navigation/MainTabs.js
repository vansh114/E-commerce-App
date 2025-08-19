import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeStack from "./HomeStack";
import CartStack from "./CartStack";
import ProfileStack from "./ProfileStack";
import { getFocusedRouteNameFromRoute } from "@react-navigation/native";

const MainTabs = () => {
  const Tab = createBottomTabNavigator();
  return (
    <Tab.Navigator
      initialRouteName="HomeStack"
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === "HomeStack") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "CartStack") {
            iconName = focused ? "cart" : "cart-outline";
          } else if (route.name === "ProfileStack") {
            iconName = focused ? "person" : "person-outline";
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#007AFF",
        tabBarInactiveTintColor: "gray",
        headerShown: false,
      })}
    >
      <Tab.Screen
        name="HomeStack"
        component={HomeStack}
        options={({ route }) => {
          const routeName = getFocusedRouteNameFromRoute(route) ?? "Home";
          return {
            title: "Home",
            tabBarStyle: routeName === "Home" ? undefined : { display: "none" },
          };
        }}
      />
      <Tab.Screen
        name="CartStack"
        component={CartStack}
        options={({ route }) => {
          const routeName = getFocusedRouteNameFromRoute(route) ?? "Cart";
          return {
            title: "Cart",
            tabBarStyle: routeName === "Cart" ? undefined : { display: "none" },
          };
        }}
      />
      <Tab.Screen
        name="ProfileStack"
        component={ProfileStack}
        options={({ route }) => {
          const routeName = getFocusedRouteNameFromRoute(route) ?? "Profile";
          return {
            title: "Profile",
            tabBarStyle:
              routeName === "Profile" ? undefined : { display: "none" },
          };
        }}
      />
    </Tab.Navigator>
  );
};

export default MainTabs;
