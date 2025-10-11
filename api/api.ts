import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { router } from "expo-router";

const api = axios.create({
  // baseURL: "http://10.0.2.2:5000/api/v1",
  baseURL: "http://192.168.1.100:5000/api/v1",
  withCredentials: true,
});

// Add session cookie to every request
api.interceptors.request.use(async (config) => {
  const cookie = await AsyncStorage.getItem("session_cookie");
  if (cookie) {
    config.headers.Cookie = cookie;
  }
  return config;
});

// Check for expired session
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Session expired or invalidz
      await AsyncStorage.removeItem("session_cookie");
      router.replace("/");
    }
    return Promise.reject(error);
  }
);

export default api;
