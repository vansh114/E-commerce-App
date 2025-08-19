import {
  ActivityIndicator,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";

import { useProducts } from "../context/product-context";
import RenderProduct from "../components/ProductList/RenderProduct";

const ProductList = ({ navigation, route }) => {
  const { loading, products, categories, fetchProducts, fetchCategories } =
    useProducts();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(
    route.params?.category || ""
  );
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    const filters = {
      search: searchQuery,
      category: selectedCategory,
      sortBy: sortBy,
      limit: 50,
    };
    fetchProducts(filters);
  }, [selectedCategory, sortBy]);

  const searchHandler = () => {
    setSearchQuery(searchQuery.trim());
    setSelectedCategory(selectedCategory);
    setSortBy(sortBy);

    fetchProducts({
      search: searchQuery.trim(),
      category: selectedCategory,
      sortBy: sortBy,
      limit: 50,
    });
    setShowFilters(false);
  };

  const cancelSearchHandler = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setSortBy("newest");

    fetchProducts({
      search: "",
      category: "",
      sortBy: "newest",
      limit: 50,
    });
    setShowFilters(false);
  };

  const sortOptions = [
    { label: "Oldest", value: "oldest" },
    { label: "Newest", value: "newest" },
    { label: "Price: Low to High", value: "price_low" },
    { label: "Price: High to low", value: "price_high" },
    { label: "Rating: High to Low", value: "rating_high" },
    { label: "Rating: Low to High", value: "rating_low" },
  ];

  if (!loading && products.length === 0) {
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No products found.</Text>
    </View>;
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons
            name="search"
            size={20}
            color="#666"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search products..."
            placeholderTextColor="#373839"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery && (
            <Pressable onPress={cancelSearchHandler}>
              <Ionicons name="close" size={20} color="#007AFF" />
            </Pressable>
          )}
        </View>
        <Pressable style={styles.searchButton} onPress={searchHandler}>
          <Ionicons name="search" size={20} color="#007AFF" />
        </Pressable>
        <Pressable
          style={styles.filterButton}
          onPress={() => setShowFilters(!showFilters)}
        >
          <Ionicons name="filter" size={20} color="#007AFF" />
        </Pressable>
      </View>

      {showFilters && (
        <View style={styles.filtersContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <Pressable
              style={[
                styles.categoryChip,
                styles.catStart,
                !selectedCategory && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory("")}
            >
              <Text
                style={[
                  styles.categoryChipText,
                  !selectedCategory && styles.categoryChipTextActive,
                ]}
              >
                All
              </Text>
            </Pressable>
            {categories.map((category) => (
              <Pressable
                key={category}
                style={[
                  styles.categoryChip,
                  selectedCategory === category && styles.categoryChipActive,
                ]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    selectedCategory === category &&
                      styles.categoryChipTextActive,
                  ]}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.sortContainer}>
            <Text style={styles.sortLabel}>Sort by:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {sortOptions.map((option) => (
                <Pressable
                  key={option.value}
                  style={[
                    styles.sortChip,
                    sortBy === option.value && styles.sortChipActive,
                  ]}
                  onPress={() => {
                    setSortBy(option.value);
                  }}
                >
                  <Text
                    style={[
                      styles.sortChipText,
                      sortBy === option.value && styles.sortChipTextActive,
                    ]}
                  >
                    {option.label}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </View>
      )}

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <RenderProduct item={item} navigation={navigation} />
          )}
          numColumns={2}
          contentContainerStyle={styles.productsList}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

export default ProductList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  emptyText: {
    fontSize: 18,
    color: "#666",
  },
  searchContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: "white",
    alignItems: "center",
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
  },
  searchButton: {
    marginLeft: 2,
    padding: 8,
  },
  filterButton: {
    marginLeft: 2,
    padding: 8,
  },
  filtersContainer: {
    backgroundColor: "white",
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  categoryChip: {
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 6,
    marginVertical: 8,
  },
  catStart: {
    marginStart: 14,
  },
  categoryChipActive: {
    backgroundColor: "#007AFF",
  },
  categoryChipText: {
    color: "#666",
    fontWeight: "500",
  },
  categoryChipTextActive: {
    color: "white",
  },
  sortContainer: {
    paddingHorizontal: 20,
  },
  sortLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  sortChip: {
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },
  sortChipActive: {
    backgroundColor: "#007AFF",
  },
  sortChipText: {
    color: "#666",
    fontSize: 14,
  },
  sortChipTextActive: {
    color: "white",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  productsList: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
});
