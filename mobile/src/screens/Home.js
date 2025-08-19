import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { useCallback, useEffect } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import RenderCategory from "../components/Home/RenderCategory";
import RenderProducts from "../components/Home/RenderProducts";
import { useProducts } from "../context/product-context";
import { useCart } from "../context/cart-context";

const Home = ({ navigation }) => {
  const { loading, products, categories, fetchProducts, fetchCategories } =
    useProducts();
  const { fetchCart } = useCart();

  // useEffect(() => {
  //   fetchProducts({ limit: 10 });
  //   fetchCategories();
  //   fetchCart();
  // }, []);

  useFocusEffect(
    useCallback(() => {
      fetchProducts({ limit: 10 });
      fetchCategories();
      fetchCart();
    }, [])
  );

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable onPress={() => navigation.navigate("ProductList")}>
          <Ionicons name="search" size={24} color="#333" />
        </Pressable>
      ),
    });
  });

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  const refreshHandler = () => {
    fetchProducts({ limit: 10 });
    fetchCategories();
    fetchCart();
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={refreshHandler} />
      }
    >
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <FlatList
          data={categories}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <RenderCategory item={item} navigation={navigation} />
          )}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Products</Text>
          <Pressable onPress={() => navigation.navigate("ProductList")}>
            <Text style={styles.seeAllText}>See All</Text>
          </Pressable>
        </View>
        <FlatList
          data={products}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <RenderProducts item={item} navigation={navigation} />
          )}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.productsList}
        />
      </View>
    </ScrollView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "white",
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  section: {
    marginVertical: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  seeAllText: {
    color: "#007AFF",
    fontSize: 16,
    fontWeight: "600",
  },
  categoriesList: {
    paddingHorizontal: 20,
  },
  productsList: {
    paddingHorizontal: 20,
  },
});
