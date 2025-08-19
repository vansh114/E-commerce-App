import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Profile from "../screens/Profile";
import Orders from "../screens/Orders";
import OrderDetail from "../screens/OrderDetail";
import ProfileSettings from "../screens/ProfileSettings";

const ProfileStack = () => {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator initialRouteName="Profile">
      <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="Orders" component={Orders} />
      <Stack.Screen
        name="OrderDetail"
        component={OrderDetail}
        options={{ title: "Order Detail" }}
      />
      <Stack.Screen
        name="ProfileSettings"
        component={ProfileSettings}
        options={{ title: "Profile Settings" }}
      />
    </Stack.Navigator>
  );
};

export default ProfileStack;
