import { createContext, useContext, useReducer } from "react";
import { API_BASE_URL } from "../config/api";

export const ProductContext = createContext();

const productReducer = (state, action) => {
  switch (action.type) {
    case "LOADING":
      return { ...state, loading: action.payload };
    case "SET_PRODUCTS":
      return { ...state, products: action.payload, loading: false };
    case "SET_CATEGORIES":
      return { ...state, categories: action.payload };
    case "SET_PRODUCT_DETAIL":
      return { ...state, selectedProduct: action.payload, loading: false };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

export const ProductContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, {
    products: [],
    categories: [],
    selectedProduct: null,
    loading: false,
    error: null,
  });

  const fetchProducts = async (filters = {}) => {
    try {
      dispatch({ type: "LOADING", payload: true });

      const queryParams = new URLSearchParams(filters).toString();
      const response = await fetch(`${API_BASE_URL}/products?${queryParams}`);
      const data = await response.json();

      if (data.success) {
        dispatch({ type: "SET_PRODUCTS", payload: data.products });
      } else {
        dispatch({ type: "SET_ERROR", payload: "Failed to fetch products" });
      }
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Network error" });
    }
  };

  const fetchProductById = async (id) => {
    try {
      dispatch({ type: "LOADING", payload: true });

      const response = await fetch(`${API_BASE_URL}/products/${id}`);
      const data = await response.json();

      if (data.success) {
        dispatch({ type: "SET_PRODUCT_DETAIL", payload: data.product });
      } else {
        dispatch({
          type: "SET_ERROR",
          payload: "Product not found",
        });
      }
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Network error" });
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/categories`);
      const data = await response.json();

      if (data.success) {
        dispatch({ type: "SET_CATEGORIES", payload: data.categories });
      } else {
        dispatch({ type: "SET_ERROR", payload: "Failed to fetch categories" });
      }
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Network error" });
    }
  };

  const values = {
    products: state.products,
    categories: state.categories,
    selectedProduct: state.selectedProduct,
    loading: state.loading,
    error: state.error,
    fetchProducts,
    fetchProductById,
    fetchCategories,
  };

  return (
    <ProductContext.Provider value={values}>{children}</ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProduct must be used within a ProductContextProvider");
  }
  return context;
};
