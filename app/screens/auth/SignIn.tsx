// SignUpScreen.tsx

import { router } from "expo-router";
import React, { useState } from "react";
import {
  ImageBackground,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  View,
} from "react-native";
import { authStyles } from "../../../constants/AuthStyle";
import { useAuth } from "../../../lib/auth-context";

export default function SignInScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = async () => {
    if (email.length === 0 || password.length === 0) {
      ToastAndroid.show(`All Fields are required`, ToastAndroid.LONG);
      return;
    }
    try {
      const userRole = await signIn(email, password);
      if (userRole === "user") {
        router.replace("/screens/users/(tabs)");
      } else {
        router.replace("/screens/staffs/(tabs)");
      }
    } catch (error: any) {
      const message = error?.message || "Unknown error occurred";
      ToastAndroid.show(`${message}`, ToastAndroid.LONG);
    }
  };
  return (
    <ImageBackground
      source={require("../../../assets/images/salon.jpg")}
      style={authStyles.background}
      resizeMode="cover"
    >
      <View style={authStyles.overlay}>
        <Text style={authStyles.title}>Welcome back</Text>
        <Text style={authStyles.subtitle}>
          Book salon appointments with ease — anywhere, anytime.
        </Text>
        <TextInput
          placeholder="Enter your email"
          placeholderTextColor="#ccc"
          style={authStyles.input}
          keyboardType="email-address"
          onChangeText={setEmail}
        />
        <TextInput
          placeholder="Enter your password"
          placeholderTextColor="#ccc"
          style={authStyles.input}
          secureTextEntry
          onChangeText={setPassword}
        />

        <TouchableOpacity style={authStyles.button} onPress={handleSignIn}>
          <Text style={authStyles.buttonText}>Continue</Text>
        </TouchableOpacity>
        <View>
          <Text
            style={authStyles.navigationLink}
            onPress={() => router.replace("/screens/auth/SignUp")}
          >
            Already have an account? Sign In
          </Text>
        </View>
      </View>
    </ImageBackground>
  );
}
