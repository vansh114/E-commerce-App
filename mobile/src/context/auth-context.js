import { createContext, useReducer, useEffect, useContext } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { API_BASE_URL } from "../config/api";

export const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case "LOADING":
      return { ...state, loading: action.payload };
    case "LOGIN_SUCCESS":
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        loading: false,
      };
    case "LOGOUT":
      return {
        ...state,
        user: null,
        token: null,
        loading: false,
      };
    case "SET_ERROR":
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    default:
      return state;
  }
};

export const AuthContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    token: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    checkAuthState();
  }, []);

  const checkAuthState = async () => {
    try {
      const token = await AsyncStorage.getItem("token");
      const userData = await AsyncStorage.getItem("user");

      if (token && userData) {
        dispatch({
          type: "LOGIN_SUCCESS",
          payload: { token, user: JSON.parse(userData) },
        });
      } else {
        dispatch({ type: "LOADING", payload: false });
      }
    } catch (error) {
      dispatch({ type: "LOADING", payload: false });
    }
  };

  const login = async (email, password) => {
    try {
      console.log(`Attempting to login user with email: ${email}`);

      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      console.log(`Login response status: ${response.status}`);

      const data = await response.json();
      console.log(`Login response data:`, data);

      if (response.ok) {
        dispatch({ type: "LOADING", payload: true });

        await AsyncStorage.setItem("token", data.token);
        await AsyncStorage.setItem("user", JSON.stringify(data.user));

        dispatch({
          type: "LOGIN_SUCCESS",
          payload: { token: data.token, user: data.user },
        });

        return { success: true };
      } else {
        dispatch({ type: "SET_ERROR", payload: data.error });
        return { success: false, error: data.error };
      }
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Network error" });
      return { success: false, error: "Network error" };
    }
  };

  const register = async (name, email, password) => {
    try {
      console.log(`Attempting to register user with email: ${email}`);

      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      console.log(`Register response status: ${response.status}`);

      const data = await response.json();
      console.log(`Register response data:`, data);

      if (response.ok) {
        dispatch({ type: "LOADING", payload: true });
        console.log(`Registration successful for: ${email}`);
        dispatch({ type: "LOADING", payload: false });

        return { success: true };
      } else {
        console.log(
          `Registration failed for: ${email}, Error: ${
            data.error || data.errors?.[0]?.msg
          }`
        );
        dispatch({
          type: "SET_ERROR",
          payload: data.error || data.errors?.[0]?.msg,
        });
        return {
          success: false,
          error: data.error || data.errors?.[0]?.msg,
        };
      }
    } catch (error) {
      console.error(`Registration error:`, error);
      dispatch({ type: "SET_ERROR", payload: "Network error" });
      return { success: false, error: "Network error" };
    }
  };

  const logout = async () => {
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("user");
    dispatch({ type: "LOGOUT" });
  };

  const values = {
    user: state.user,
    token: state.token,
    loading: state.loading,
    error: state.error,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthContextProvider");
  }
  return context;
};
