import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MainTabs from "./MainTabs";
import OrderSuccess from "../screens/OrderSuccess";
import OrderDetail from "../screens/OrderDetail";

const Stack = createNativeStackNavigator();

const MainStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen
        name="OrderDetail"
        component={OrderDetail}
        options={{ title: "Order Detail", headerShown: true }}
      />
      <Stack.Screen
        name="OrderSuccess"
        component={OrderSuccess}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default MainStack;
