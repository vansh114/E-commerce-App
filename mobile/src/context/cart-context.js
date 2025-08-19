import { createContext, useContext, useEffect, useReducer } from "react";
import { useAuth } from "./auth-context";
import { API_BASE_URL } from "../config/api";

export const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case "LOADING":
      return { ...state, loading: action.payload };
    case "SET_CART":
      return { ...state, cart: action.payload, loading: false };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    case "CLEAR_CART":
      return { ...state, cart: { items: [], totalAmount: 0 }, loading: false };
    default:
      return state;
  }
};

export const CartContextProvider = ({ children }) => {
  const { token } = useAuth();
  const [state, dispatch] = useReducer(cartReducer, {
    cart: { items: [], totalAmount: 0 },
    loading: false,
    error: null,
  });

  useEffect(() => {
    if (token) {
      fetchCart();
    }
  }, [token]);

  const fetchCart = async () => {
    if (!token) return;

    try {
      dispatch({ type: "LOADING", payload: true });

      const response = await fetch(`${API_BASE_URL}/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (data.success) {
        dispatch({ type: "SET_CART", payload: data.cart });
      } else {
        dispatch({ type: "SET_ERROR", payload: "Failed to fetch cart" });
      }
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Network error" });
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    if (!token) return { success: false, error: "Not authenticated" };

    try {
      const response = await fetch(`${API_BASE_URL}/cart/add`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId, quantity }),
      });

      const data = await response.json();

      if (data.success) {
        dispatch({ type: "SET_CART", payload: data.cart });
        return { success: true };
      } else {
        return { success: false, error: data.message };
      }
    } catch (error) {
      return { success: false, error: "Network error" };
    }
  };

  const updateCartItem = async (productId, quantity) => {
    if (!token) return;

    try {
      const response = await fetch(`${API_BASE_URL}/cart/update`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId, quantity }),
      });

      const data = await response.json();

      if (data.success) {
        dispatch({ type: "SET_CART", payload: data.cart });
      } else {
        dispatch({ type: "SET_ERROR", payload: "Failed to update cart" });
      }
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Network error" });
    }
  };

  const removeFromCart = async (productId) => {
    if (!token) return;

    try {
      dispatch({ type: "LOADING", payload: true });

      const response = await fetch(`${API_BASE_URL}/cart/remove/${productId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (data.success) {
        dispatch({ type: "SET_CART", payload: data.cart });
      } else {
        dispatch({ type: "SET_ERROR", payload: "Failed to remove item" });
      }
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Network error" });
    }
  };

  const clearCart = async () => {
    if (!token) return;

    try {
      const response = await fetch(`${API_BASE_URL}/cart/clear`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (data.success) {
        dispatch({ type: "CLEAR_CART" });
      } else {
        dispatch({ type: "SET_ERROR", payload: "Failed to clear cart" });
      }
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Network error" });
    }
  };

  const values = {
    cart: state.cart,
    loading: state.loading,
    error: state.error,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    fetchCart,
  };

  return <CartContext.Provider value={values}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartContextProvider");
  }
  return context;
};
