import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "../screens/Home";
import ProductList from "../screens/ProductList";
import ProductDetail from "../screens/ProductDetail";
import Checkout from "../screens/Checkout";
import OrderDetail from "../screens/OrderDetail";
import OrderSuccess from "../screens/OrderSuccess";

const HomeStack = () => {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen
        name="Home"
        component={Home}
        options={{
          title: "Shop App",
        }}
      />
      <Stack.Screen
        name="ProductList"
        component={ProductList}
        options={{
          title: "Products",
        }}
      />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetail}
        options={{ title: "Product Detail" }}
      />
      <Stack.Screen name="Checkout" component={Checkout} />
    </Stack.Navigator>
  );
};

export default HomeStack;
