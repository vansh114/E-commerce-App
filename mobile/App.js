import AppNavigator from "./src/navigation/AppNavigator";
import { AuthContextProvider } from "./src/context/auth-context";
import { ProductContextProvider } from "./src/context/product-context";
import { CartContextProvider } from "./src/context/cart-context";
import { OrderContextProvider } from "./src/context/order-context";
import { UserContextProvider } from "./src/context/user-context";

const App = () => {
  return (
    <AuthContextProvider>
      <ProductContextProvider>
        <CartContextProvider>
          <OrderContextProvider>
            <UserContextProvider>
              <AppNavigator />
            </UserContextProvider>
          </OrderContextProvider>
        </CartContextProvider>
      </ProductContextProvider>
    </AuthContextProvider>
  );
};

export default App;
