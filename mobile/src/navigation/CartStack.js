import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Cart from "../screens/Cart";
import Checkout from "../screens/Checkout";
import OrderDetail from "../screens/OrderDetail";
import OrderSuccess from "../screens/OrderSuccess";

const CartStack = () => {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator initialRouteName="Cart">
      <Stack.Screen name="Cart" component={Cart} />
      <Stack.Screen name="Checkout" component={Checkout} />
    </Stack.Navigator>
  );
};

export default CartStack;
