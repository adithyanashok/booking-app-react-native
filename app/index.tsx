// app/index.tsx
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function SplashScreen() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (loading) return; // Wait for auth to finish loading
    if (user) {
      // User is logged in, redirect to appropriate screen based on role
      if (user.role === "user") {
        router.replace("/screens/users/(tabs)");
      } else if (user.role === "staff") {
        router.replace("/screens/staffs/(tabs)");
      } else {
        // Handle other roles or default route
        router.replace("/screens/auth/SignIn");
      }
    } else {
      router.replace("/screens/auth/SignIn");
    }
  }, [user, loading, router]);

  // Show loading while checking auth status
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
        <Text style={{ marginTop: 16 }}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Salon App</Text>
      <ActivityIndicator size="large" color="#fff" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    color: "#fff",
    marginBottom: 20,
    fontWeight: "bold",
  },
});
