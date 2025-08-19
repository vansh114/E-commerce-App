import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const RenderOrder = ({ item, navigation, getStatusColor }) => {
  return (
    <Pressable
      style={({ pressed }) => [styles.orderCard, pressed && styles.pressed]}
      onPress={() => navigation.navigate("OrderDetail", { orderId: item._id })}
    >
      <View style={styles.orderHeader}>
        <Text style={styles.orderNumber}>#{item.orderNumber}</Text>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: getStatusColor(item.orderStatus) },
          ]}
        >
          <Text style={styles.statusText}>
            {item.orderStatus.toUpperCase()}
          </Text>
        </View>
      </View>

      <Text style={styles.orderDate}>
        {new Date(item.createdAt).toLocaleDateString()}
      </Text>

      <Text style={styles.orderAmount}>₹{item.totalAmount}</Text>

      <View style={styles.orderDetails}>
        <Text style={styles.itemCount}>
          {item.items.length} item{item.items.length > 1 ? "s" : ""}
        </Text>

        <View style={styles.orderFooter}>
          <Ionicons name="chevron-forward" size={20} color="#ccc" />
        </View>
      </View>
    </Pressable>
  );
};

export default RenderOrder;

const styles = StyleSheet.create({
  orderCard: {
    backgroundColor: "white",
    marginHorizontal: 16,
    marginVertical: 4,
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  pressed: {
    opacity: 0.85,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  orderNumber: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
  orderDate: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  orderAmount: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#007AFF",
    marginBottom: 4,
  },
  orderDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  itemCount: {
    fontSize: 14,
    color: "#666",
  },
  orderFooter: {
    alignItems: "flex-end",
  },
});
