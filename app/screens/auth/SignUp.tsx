import { router } from "expo-router";
import React, { useState } from "react";
import {
  ImageBackground,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { authStyles } from "../../../constants/AuthStyle";
import { useAuth } from "../../../lib/auth-context";

export default function SignUpScreen() {
  const { signUp } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    console.log("error");
    try {
      const userRole = await signUp(name, email, phone, password);
      if (userRole === "user") {
        router.replace("/screens/users/(tabs)");
      } else {
        router.replace("/screens/staffs/(tabs)");
      }
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Unknown error occurred";
      ToastAndroid.show(`Booking failed: ${message}`, ToastAndroid.LONG);
    }
  };
  return (
    <ImageBackground
      source={require("../../../assets/images/salon.jpg")}
      style={authStyles.background}
      resizeMode="cover"
    >
      <View style={[authStyles.overlay]}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={{ flex: 1 }}>
            <KeyboardAvoidingView
              behavior={Platform.OS === "ios" ? "padding" : "height"}
              style={{ flex: 1 }}
            >
              <ScrollView
                contentContainerStyle={{
                  flexGrow: 1,
                  justifyContent: "center",
                }}
                keyboardShouldPersistTaps="handled"
              >
                <Text style={authStyles.title}>Create an account</Text>
                <Text style={authStyles.subtitle}>
                  Book salon appointments with ease — anywhere, anytime.
                </Text>

                <TextInput
                  placeholder="Enter your name"
                  placeholderTextColor="#ccc"
                  style={authStyles.input}
                  onChangeText={setName}
                />
                <TextInput
                  placeholder="Enter your email"
                  placeholderTextColor="#ccc"
                  style={authStyles.input}
                  keyboardType="email-address"
                  onChangeText={setEmail}
                />
                <TextInput
                  placeholder="Enter your phone"
                  placeholderTextColor="#ccc"
                  style={authStyles.input}
                  keyboardType="phone-pad"
                  onChangeText={setPhone}
                />
                <TextInput
                  placeholder="Enter your password"
                  placeholderTextColor="#ccc"
                  style={authStyles.input}
                  secureTextEntry
                  onChangeText={setPassword}
                />

                <TouchableOpacity
                  style={authStyles.button}
                  onPress={handleSignup}
                >
                  <Text style={authStyles.buttonText}>Continue</Text>
                </TouchableOpacity>

                <Text
                  style={authStyles.navigationLink}
                  onPress={() => router.replace("/screens/auth/SignIn")}
                >
                  Already have an account? Sign In
                </Text>
              </ScrollView>
            </KeyboardAvoidingView>
          </View>
        </TouchableWithoutFeedback>
      </View>
    </ImageBackground>
  );
}
