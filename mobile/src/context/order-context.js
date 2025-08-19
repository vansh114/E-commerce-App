import { createContext, useContext, useReducer } from "react";
import { useAuth } from "./auth-context";
import { API_BASE_URL } from "../config/api";

export const OrderContext = createContext();

const orderReducer = (state, action) => {
  switch (action.type) {
    case "LOADING":
      return { ...state, loading: action.payload };
    case "SET_ORDERS":
      return { ...state, orders: action.payload, loading: false };
    case "SET_ORDER_DETAIL":
      return { ...state, selectedOrder: action.payload, loading: false };
    case "ADD_ORDER":
      return {
        ...state,
        orders: [...state.orders, action.payload],
        loading: false,
      };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    case "CLEAR_ERROR":
      return { ...state, error: null };
    default:
      return state;
  }
};

export const OrderContextProvider = ({ children }) => {
  const { token } = useAuth();
  const [state, dispatch] = useReducer(orderReducer, {
    orders: [],
    selectedOrder: null,
    loading: false,
    error: null,
  });

  const fetchOrders = async () => {
    if (!token) return;

    try {
      dispatch({ type: "LOADING", payload: true });

      const response = await fetch(`${API_BASE_URL}/orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (data.success) {
        dispatch({ type: "SET_ORDERS", payload: data.orders });
      } else {
        dispatch({ type: "SET_ERROR", payload: "Failed to fetch orders" });
      }
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Network error" });
    }
  };

  const fetchOrderById = async (id) => {
    if (!token) return;

    try {
      dispatch({ type: "LOADING", payload: true });

      const response = await fetch(`${API_BASE_URL}/orders/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (data.success) {
        dispatch({ type: "SET_ORDER_DETAIL", payload: data.order });
      } else {
        dispatch({ type: "SET_ERROR", payload: "Failed to fetch order" });
      }
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Network error" });
    }
  };

  const createOrder = async (shippingAddress, paymentInfo) => {
    if (!token) return { success: false, message: "Not authenticated" };

    try {
      dispatch({ type: "CLEAR_ERROR" });
      dispatch({ type: "LOADING", payload: true });

      const response = await fetch(`${API_BASE_URL}/orders/createorder`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ shippingAddress, paymentInfo }),
      });

      const data = await response.json();

      if (data.success) {
        dispatch({ type: "ADD_ORDER", payload: data.order });
        return { success: true, order: data.order };
      } else {
        dispatch({
          type: "SET_ERROR",
          payload: data.message || "Failed to create order",
        });
        return { success: false, message: data.message };
      }
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Network error" });
      return { success: false, message: "Network error" };
    }
  };

  const createAnOrder = async (
    productId,
    quantity,
    shippingAddress,
    paymentInfo
  ) => {
    if (!token) return { success: false, message: "Not authenticated" };

    try {
      dispatch({ type: "CLEAR_ERROR" });
      dispatch({ type: "LOADING", payload: true });

      const response = await fetch(`${API_BASE_URL}/orders/createanorder`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId,
          quantity,
          shippingAddress,
          paymentInfo,
        }),
      });

      const data = await response.json();

      if (data.success) {
        dispatch({ type: "ADD_ORDER", payload: data.order });
        return { success: true, order: data.order };
      } else {
        dispatch({
          type: "SET_ERROR",
          payload: data.message || "Failed to create order",
        });
        return { success: false, message: data.message };
      }
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Network error" });
      return { success: false, message: "Network error" };
    }
  };

  const clearError = () => {
    dispatch({ type: "CLEAR_ERROR" });
  };

  const values = {
    orders: state.orders,
    selectedOrder: state.selectedOrder,
    loading: state.loading,
    error: state.error,
    fetchOrders,
    fetchOrderById,
    createOrder,
    createAnOrder,
    clearError,
  };

  return (
    <OrderContext.Provider value={values}>{children}</OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrder must be used within an OrderContextProvider");
  }
  return context;
};
