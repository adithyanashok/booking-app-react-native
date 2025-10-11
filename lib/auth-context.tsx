// lib/auth-context.tsx
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../api/api";
import {
  LOGOUT_URL,
  SIGNIN_URL,
  SIGNUP_URL,
  UPDATE_USER,
} from "../constants/Apis";
type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  signUp: (
    username: string,
    email: string,
    phone: string,
    password: string
  ) => Promise<string>;
  signIn: (email: string, password: string) => Promise<string>;
  logout: () => Promise<void>;
  updateUser: (email: string, username: string, phone: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true); // Track loading state

  // Check for existing session on app startup
  useEffect(() => {
    const loadStoredUser = async () => {
      try {
        setLoading(true);
        const storedUser = await AsyncStorage.getItem("user");
        const storedCookie = await AsyncStorage.getItem("session_cookie");
        if (storedUser && storedCookie) {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);

          // Set the cookie in axios defaults for future requests
          api.defaults.headers.common["Cookie"] = storedCookie;

          console.log("Restored user session:", parsedUser);
        }
      } catch (error: any) {
        console.error("Error loading stored user:", error);
        // Clear potentially corrupted data
        await AsyncStorage.multiRemove(["user", "session_cookie"]);
        throw new Error(error.response?.data.error);
      } finally {
        setLoading(false);
      }
    };

    loadStoredUser();
  }, []);
  const signUp = async (
    username: string,
    email: string,
    phone: string,
    password: string
  ) => {
    try {
      // const token = (await Notifications.getDevicePushTokenAsync()).data;

      const res = await api.post(
        SIGNUP_URL,
        { username, email, phone, password, fcmToken: "token" },
        { withCredentials: true }
      );

      const { user } = res.data;
      setUser(user);
      await AsyncStorage.setItem("user", JSON.stringify(user));
      const rawSetCookie = res.headers["set-cookie"];
      if (rawSetCookie && rawSetCookie.length > 0) {
        const sessionCookie = rawSetCookie[0].split(";")[0];
        await AsyncStorage.setItem("session_cookie", sessionCookie);
      }
      return user["role"];
    } catch (error: any) {
      console.error("Signup error:", error.response?.data || error.message);
      throw new Error(error.response?.data.error);
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      // const token = (await Notifications.getDevicePushTokenAsync()).data;
      const res = await api.post(
        SIGNIN_URL,
        { email, password, fcmToken: "token" },
        { withCredentials: true }
      );
      console.log(res);

      const { user } = res.data;

      setUser(user);
      await AsyncStorage.setItem("user", JSON.stringify(user));
      const rawSetCookie = res.headers["set-cookie"];
      if (rawSetCookie && rawSetCookie.length > 0) {
        const sessionCookie = rawSetCookie[0].split(";")[0];
        await AsyncStorage.setItem("session_cookie", sessionCookie);
      }
      return user["role"];
    } catch (error: any) {
      console.error("Signin error:", error.response?.data.error);
      throw new Error(error.response?.data.error);
    }
  };

  const logout = async () => {
    try {
      const res = await api.post(LOGOUT_URL, { withCredentials: true });
      console.log("LOGOUT ", res);

      const { success } = res.data;
      if (success === true) {
        setUser(null);
        router.navigate("/screens/auth/SignIn");
        await AsyncStorage.clear();
      }
    } catch (error: any) {
      console.error("logout error:", error.response?.data || error.message);
      throw error;
    }
  };

  const updateUser = async (name: string, email: string, phone: string) => {
    try {
      const res = await api.patch(
        `${UPDATE_USER}`,
        { username: name, email, phone },
        { withCredentials: true }
      );
      console.info(res.headers);
      const { user } = res.data;
      setUser(user);
      await AsyncStorage.setItem("user", JSON.stringify(user));
      const rawSetCookie = res.headers["set-cookie"];
      if (rawSetCookie && rawSetCookie.length > 0) {
        const sessionCookie = rawSetCookie[0].split(";")[0];
        await AsyncStorage.setItem("session_cookie", sessionCookie);
      }
    } catch (error: any) {
      console.error("updateUser:", error.response?.data || error.message);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, signUp, signIn, logout, updateUser, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
