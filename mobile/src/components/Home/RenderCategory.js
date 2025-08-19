import { Pressable, StyleSheet, Text } from "react-native";

const RenderCategory = ({ item, navigation }) => (
  <Pressable
    style={({ pressed }) => [styles.categoryCard, pressed && styles.pressed]}
    onPress={() => navigation.navigate("ProductList", { category: item })}
  >
    <Text style={styles.categoryText}>
      {item.charAt(0).toUpperCase() + item.slice(1)}
    </Text>
  </Pressable>
);

export default RenderCategory;

const styles = StyleSheet.create({
  categoryCard: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    marginRight: 12,
  },
  pressed: {
    opacity: 0.75,
  },
  categoryText: {
    color: "white",
    fontWeight: "600",
  },
});
