import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useState, useEffect } from "react";
import { Ionicons } from "@expo/vector-icons";

import { useCart } from "../context/cart-context";
import { useOrder } from "../context/order-context";
import { useProducts } from "../context/product-context";

const Checkout = ({ navigation, route }) => {
  const { cart, clearCart } = useCart();
  const { loading, createOrder, createAnOrder } = useOrder();
  const { fetchProductById, selectedProduct } = useProducts();
  const [shippingAddress, setShippingAddress] = useState({
    street: "",
    city: "",
    state: "",
    pinCode: "",
    country: "India",
  });
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const fromScreen = route.params?.from || "Unknown";
  const productId = route.params.productId ? route.params.productId : null;
  const quantity = route.params.quantity ? route.params.quantity : null;

  useEffect(() => {
    if (productId) {
      fetchProductById(productId);
    }
  }, []);

  const handlePlaceOrder = async () => {
    if (fromScreen === "Cart") {
      if (
        !shippingAddress.street ||
        !shippingAddress.city ||
        !shippingAddress.state ||
        !shippingAddress.pinCode
      ) {
        Alert.alert("Error", "Please fill in all shipping address fields");
        return;
      }
      try {
        const result = await createOrder(shippingAddress, paymentMethod);

        if (!result) {
          Alert.alert("Error", "Failed to place order");
          return;
        }

        clearCart();
        Alert.alert("Success", "Order placed successfully");
        navigation.navigate("OrderSuccess", { orderId: result.order._id });
      } catch (error) {
        Alert.alert("Error", error.message);
      }
    } else if (fromScreen === "ProductDetail") {
      if (
        !shippingAddress.street ||
        !shippingAddress.city ||
        !shippingAddress.state ||
        !shippingAddress.pinCode
      ) {
        Alert.alert("Error", "Please fill in all shipping address fields");
        return;
      }
      try {
        const result = await createAnOrder(
          productId,
          quantity,
          shippingAddress,
          paymentMethod
        );

        if (!result) {
          Alert.alert("Error", "Failed to place order");
          return;
        }

        Alert.alert("Success", "Order placed successfully");
        navigation.navigate("OrderSuccess", { orderId: result.order._id });
      } catch (error) {
        Alert.alert("Error", error.message);
      }
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Shipping Address</Text>
        {["street", "city", "state", "pinCode", "country"].map((field) => (
          <TextInput
            key={field}
            style={styles.input}
            placeholder={
              field === "pinCode"
                ? "PIN Code"
                : field.charAt(0).toUpperCase() + field.slice(1)
            }
            placeholderTextColor="#373839"
            value={shippingAddress[field]}
            keyboardType={field === "pinCode" ? "numeric" : "default"}
            onChangeText={(text) =>
              setShippingAddress({ ...shippingAddress, [field]: text })
            }
          />
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Payment Menthod</Text>
        <Pressable
          style={({ pressed }) => [
            styles.paymentOption,
            paymentMethod === "cod" && styles.selectedPayment,
            pressed && styles.pressed,
          ]}
          onPress={() => setPaymentMethod("cod")}
        >
          <Ionicons
            name={
              paymentMethod === "cod" ? "radio-button-on" : "radio-button-off"
            }
            size={20}
            color="#007AFF"
          />
          <Text style={styles.paymentText}>Cash on Delivery</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.paymentOption,
            paymentMethod === "online" && styles.selectedPayment,
            pressed && styles.pressed,
          ]}
          onPress={() => setPaymentMethod("online")}
        >
          <Ionicons
            name={
              paymentMethod === "online"
                ? "radio-button-on"
                : "radio-button-off"
            }
            size={20}
            color="#007AFF"
          />
          <Text style={styles.paymentText}>Online Payment</Text>
        </Pressable>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Order Summary</Text>
        {fromScreen === "Cart" ? (
          cart.items.map((item) => (
            <View key={item.product._id} style={styles.orderItem}>
              <Text style={styles.itemName}>{item.product.name}</Text>
              <Text style={styles.itemDetails}>
                Qty: {item.quantity} × ₹{item.price}
              </Text>
            </View>
          ))
        ) : (
          <View key={selectedProduct._id} style={styles.orderItem}>
            <Text style={styles.itemName}>{selectedProduct.name}</Text>
            <Text style={styles.itemDetails}>
              Qty: {quantity} × ₹{selectedProduct.price}
            </Text>
          </View>
        )}
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total Amount:</Text>
          <Text style={styles.totalAmount}>
            ₹
            {fromScreen === "ProductDetail"
              ? quantity * selectedProduct.price
              : cart.totalAmount}
          </Text>
        </View>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.placeOrderButton,
          loading && styles.disabledButton,
          pressed && styles.pressed,
        ]}
        onPress={handlePlaceOrder}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.placeOrderText}>Place Order</Text>
        )}
      </Pressable>
    </ScrollView>
  );
};

export default Checkout;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  section: {
    backgroundColor: "white",
    margin: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 12,
    backgroundColor: "#fafafa",
  },
  paymentOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginBottom: 8,
  },
  selectedPayment: {
    borderColor: "#007AFF",
    backgroundColor: "#f0f8ff",
  },
  paymentText: {
    marginLeft: 12,
    fontSize: 16,
    color: "#333",
  },
  orderItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  itemName: {
    fontSize: 16,
    color: "#333",
    flex: 1,
  },
  itemDetails: {
    fontSize: 16,
    color: "#666",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 16,
    marginTop: 16,
    borderTopWidth: 2,
    borderTopColor: "#007AFF",
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#007AFF",
  },
  placeOrderButton: {
    backgroundColor: "#007AFF",
    margin: 16,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  disabledButton: {
    backgroundColor: "#ccc",
  },
  placeOrderText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
  pressed: {
    opacity: 0.75,
  },
});
