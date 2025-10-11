import AntDesign from "@expo/vector-icons/AntDesign";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import React, { useState } from "react";
import AppColor from "../../../../constants/Colors";
import { useAuth } from "../../../../lib/auth-context";

import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import GlobalLayout from "../../../../components/GlobalLayout";
import ProfileImagePopup from "../../../../components/ProfileImagePopup";
import { authStyles } from "../../../../constants/AuthStyle";
const ProfileScreen = () => {
  const { logout, user, updateUser } = useAuth();
  const [showTextField, setShowTextField] = useState<boolean>(false);
  const [onNameChange, setOnNameChange] = useState<string | undefined>(
    user?.name
  );
  const [onEmailChange, setOnEmailChange] = useState<string | undefined>(
    user?.email
  );
  const [onPhoneChange, setOnPhoneChange] = useState<string | undefined>(
    user?.phone
  );
  const [visible, setVisible] = useState<boolean>(false);
  const handleLogout = async () => {
    try {
      await logout();
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Unknown error occurred";
      ToastAndroid.show(`Booking failed: ${message}`, ToastAndroid.LONG);
    }
  };
  const handleEdit = async () => {
    try {
      await updateUser(
        onNameChange ?? "",
        onEmailChange ?? "",
        onPhoneChange ?? ""
      );
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Unknown error occurred";
      ToastAndroid.show(`Booking failed: ${message}`, ToastAndroid.LONG);
    }
  };

  // Image Picker
  const pickImageAsync = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      console.log(result.assets[0].uri);
    } else {
      alert("You did not select any image.");
    }
  };
  return (
    <GlobalLayout>
      <SafeAreaView style={styles.container}>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={styles.heading}>Profile</Text>
          <AntDesign
            onPress={handleLogout}
            name="logout"
            size={24}
            color="#fff"
          />
        </View>

        <View style={styles.card}>
          <Pressable onPress={() => setVisible(true)}>
            {visible && (
              <ProfileImagePopup
                camera={() => router.push("../Camera/CameraScreen")}
                gallery={pickImageAsync}
                onClose={() => setVisible(!visible)}
                visible
              />
            )}
            <View style={{ alignItems: "center" }}>
              <Image
                width={80}
                height={80}
                borderRadius={50}
                source={{
                  uri: "https://uxwing.com/wp-content/themes/uxwing/download/peoples-avatars/default-avatar-profile-picture-male-icon.png",
                }}
              />
            </View>
          </Pressable>

          <Pressable
            onPress={() => {
              user?.role === "user" && setShowTextField(!showTextField);
            }}
          >
            <View style={styles.row}>
              <Text style={styles.label}>Name</Text>
              {!showTextField ? (
                <Text style={styles.value}>{user?.name}</Text>
              ) : (
                <TextInput
                  focusable={true}
                  autoFocus={true}
                  value={onNameChange}
                  onChangeText={setOnNameChange}
                  style={styles.inputField}
                />
              )}
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Email</Text>
              {!showTextField ? (
                <Text style={styles.value}>{user?.email}</Text>
              ) : (
                <TextInput
                  focusable={true}
                  value={onEmailChange}
                  onChangeText={setOnEmailChange}
                  style={styles.inputField}
                />
              )}
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Phone</Text>
              {!showTextField ? (
                <Text style={styles.value}>{user?.phone}</Text>
              ) : (
                <TextInput
                  focusable={true}
                  value={onPhoneChange}
                  onChangeText={setOnPhoneChange}
                  style={styles.inputField}
                />
              )}
            </View>
            {showTextField && (
              <View>
                <TouchableOpacity
                  style={authStyles.button}
                  onPress={handleEdit}
                >
                  <Text style={authStyles.buttonText}>Continue</Text>
                </TouchableOpacity>
              </View>
            )}
          </Pressable>
        </View>
      </SafeAreaView>
    </GlobalLayout>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  heading: {
    fontSize: 24,
    color: "#fff",
    fontFamily: "TitanOne",
    marginBottom: 16,
  },
  card: {
    backgroundColor: AppColor.normal,
    borderRadius: 12,
    padding: 16,
    gap: 20,
    fontFamily: "TitanOne",
  },

  row: {
    marginBottom: 10,
  },
  label: {
    color: "#aaa",
    fontSize: 14,
    marginBottom: 4,
    fontFamily: "TitanOne",
  },
  value: {
    color: "#fff",
    fontFamily: "Fredoka",
    fontSize: 16,
  },
  inputField: {
    borderColor: "#fff",
    borderWidth: 0.5,
    borderRadius: 6,
    color: "#fff",
  },
});
