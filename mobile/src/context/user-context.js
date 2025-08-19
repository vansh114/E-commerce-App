import { createContext, useContext, useReducer } from "react";
import { useAuth } from "./auth-context";
import { API_BASE_URL } from "../config/api";

export const UserContext = createContext();

const userReducer = (state, action) => {
  switch (action.type) {
    case "LOADING":
      return { ...state, loading: action.payload };
    case "SET_PROFILE":
      return { ...state, profile: action.payload, loading: false };
    case "UPDATE_PROFILE":
      return { ...state, profile: action.payload, loading: false };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    case "CLEAR_ERROR":
      return { ...state, error: null };
    case "RESET":
      return {
        profile: null,
        loading: false,
        error: null,
      };
    default:
      return state;
  }
};

export const UserContextProvider = ({ children }) => {
  const { token, user } = useAuth();
  const [state, dispatch] = useReducer(userReducer, {
    profile: null,
    loading: false,
    error: null,
  });

  const fetchProfile = async () => {
    if (!token) return;

    try {
      dispatch({ type: "LOADING", payload: true });

      const response = await fetch(`${API_BASE_URL}/user/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (response.ok) {
        dispatch({ type: "SET_PROFILE", payload: data });
      } else {
        dispatch({
          type: "SET_ERROR",
          payload: data.message || "Failed to fetch profile",
        });
      }
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Network error" });
    }
  };

  const updateProfile = async (profileData) => {
    if (!token) return { success: false, error: "Not authenticated" };

    try {
      dispatch({ type: "CLEAR_ERROR" });
      dispatch({ type: "LOADING", payload: true });

      const response = await fetch(`${API_BASE_URL}/user/profile`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(profileData),
      });

      const data = await response.json();

      if (response.ok) {
        dispatch({ type: "UPDATE_PROFILE", payload: data.user });
        return { success: true, user: data.user };
      } else {
        dispatch({
          type: "SET_ERROR",
          payload: data.message || "Failed to update profile",
        });
        return { success: false, error: data.message };
      }
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Network error" });
      return { success: false, error: "Network error" };
    }
  };

  const clearError = () => {
    dispatch({ type: "CLEAR_ERROR" });
  };

  const resetUserState = () => {
    dispatch({ type: "RESET" });
  };

  const values = {
    profile: state.profile || user,
    loading: state.loading,
    error: state.error,
    fetchProfile,
    updateProfile,
    clearError,
    resetUserState,
  };

  return <UserContext.Provider value={values}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserContextProvider");
  }
  return context;
};
