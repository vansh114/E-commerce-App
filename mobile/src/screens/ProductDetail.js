import {
  ActivityIndicator,
  Alert,
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useProducts } from "../context/product-context";
import { useEffect, useState } from "react";
import { useCart } from "../context/cart-context";

const { width } = Dimensions.get("window");

const ProductDetail = ({ navigation, route }) => {
  const productId = route.params.productId;
  const { addToCart } = useCart();
  const { loading, selectedProduct, fetchProductById } = useProducts();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    fetchProductById(productId);
  }, [productId]);

  useEffect(() => {
    if (selectedProduct) {
      navigation.setOptions({ title: selectedProduct.name });
    }
  }, [selectedProduct]);

  const addToCartHandler = async () => {
    const result = await addToCart(productId, quantity);
    if (result.success) {
      Alert.alert(
        "Success",
        `${quantity} x ${selectedProduct.name} has been added to your cart.`
      );
      setQuantity(1);
    } else {
      Alert.alert("Error", result.error);
    }
  };

  const buyNowHandler = async () => {
    navigation.navigate("Checkout", {
      from: "ProductDetail",
      productId: selectedProduct._id,
      quantity: quantity,
    });
  };

  if (loading || !selectedProduct) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: selectedProduct.images[selectedImage] }}
          style={styles.mainImage}
        />
        {selectedProduct.images.length > 1 && (
          <ScrollView
            horizontal
            style={styles.thumbnailContainer}
            showsHorizontalScrollIndicator={false}
          >
            {selectedProduct.images.map((image, index) => (
              <Pressable key={index} onPress={() => setSelectedImage(index)}>
                <Image
                  source={{ uri: image }}
                  style={[
                    styles.thumbnail,
                    selectedImage === index && styles.selectedThumbnail,
                  ]}
                />
              </Pressable>
            ))}
          </ScrollView>
        )}
      </View>

      <View style={styles.productInfo}>
        <Text style={styles.productName}>{selectedProduct.name}</Text>
        {selectedProduct.brand && (
          <Text style={styles.brand}>{selectedProduct.brand}</Text>
        )}

        <View style={styles.priceContainer}>
          <Text style={styles.price}>₹{selectedProduct.price}</Text>
          {selectedProduct.originalPrice && (
            <Text style={styles.originalPrice}>
              ₹{selectedProduct.originalPrice}
            </Text>
          )}
        </View>

        <View style={styles.ratingContainer}>
          <View style={styles.stars}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Ionicons
                key={star}
                name={star <= selectedProduct.rating ? "star" : "star-outline"}
                size={16}
                color="#FFD700"
              />
            ))}
          </View>
          <Text style={styles.rating}>
            {selectedProduct.rating} ({selectedProduct.numReviews} Reviews)
          </Text>
        </View>

        <View style={styles.stockContainer}>
          <Text
            style={[
              styles.stockText,
              selectedProduct.stock > 0 ? styles.inStock : styles.outOfStock,
            ]}
          >
            {selectedProduct.stock > 0
              ? `In Stock (${selectedProduct.stock})`
              : "Out of Stock"}
          </Text>
        </View>

        <Text style={styles.description}>{selectedProduct.description}</Text>

        {selectedProduct.stock > 0 && (
          <View style={styles.quantityContainer}>
            <Text style={styles.quantityLabel}>Quantity:</Text>
            <View style={styles.quantityControls}>
              <Pressable
                style={({ pressed }) => [
                  styles.quantityButton,
                  pressed && styles.pressed,
                ]}
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Ionicons name="remove" size={20} color="#007AFF" />
              </Pressable>
              <Text style={styles.quantityText}>{quantity}</Text>
              <Pressable
                style={({ pressed }) => [
                  styles.quantityButton,
                  pressed && styles.pressed,
                ]}
                onPress={() =>
                  setQuantity(Math.min(selectedProduct.stock, quantity + 1))
                }
              >
                <Ionicons name="add" size={20} color="#007AFF" />
              </Pressable>
            </View>
          </View>
        )}

        {selectedProduct.stock > 0 && (
          <View>
            <Pressable
              style={({ pressed }) => [
                styles.addToCartButton,
                pressed && styles.pressed,
              ]}
              onPress={addToCartHandler}
            >
              <Ionicons name="cart" size={20} color="white" />
              <Text style={styles.btnText}>Add to Cart</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.buyNowButton,
                pressed && styles.pressed,
              ]}
              onPress={buyNowHandler}
            >
              <Text style={styles.btnText}>Buy Now</Text>
            </Pressable>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default ProductDetail;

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
  imageContainer: {
    backgroundColor: "white",
  },
  mainImage: {
    width: width,
    height: width,
    resizeMode: "cover",
  },
  thumbnailContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
    borderWidth: 2,
    borderColor: "transparent",
  },
  selectedThumbnail: {
    borderColor: "#007AFF",
  },
  productInfo: {
    backgroundColor: "white",
    padding: 20,
    marginTop: 8,
  },
  productName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
  },
  brand: {
    fontSize: 16,
    color: "#666",
    marginBottom: 12,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  price: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#007AFF",
    marginRight: 12,
  },
  originalPrice: {
    fontSize: 18,
    color: "#999",
    textDecorationLine: "line-through",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  stars: {
    flexDirection: "row",
    marginRight: 8,
  },
  rating: {
    fontSize: 14,
    color: "#666",
  },
  stockContainer: {
    marginBottom: 16,
  },
  stockText: {
    fontSize: 16,
    fontWeight: "600",
  },
  inStock: {
    color: "#28a745",
  },
  outOfStock: {
    color: "#dc3545",
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#333",
    marginBottom: 24,
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  quantityLabel: {
    fontSize: 16,
    fontWeight: "600",
    marginRight: 16,
    color: "#333",
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
  },
  quantityButton: {
    padding: 12,
    borderRadius: 8,
  },
  quantityText: {
    fontSize: 18,
    fontWeight: "600",
    paddingHorizontal: 20,
    color: "#333",
  },
  addToCartButton: {
    backgroundColor: "#007AFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 12,
  },
  btnText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 8,
  },
  buyNowButton: {
    backgroundColor: "#ffa43d",
    marginTop: 4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 12,
  },
  pressed: {
    opacity: 0.75,
  },
});
