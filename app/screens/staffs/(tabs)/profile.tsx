import AntDesign from "@expo/vector-icons/AntDesign";
import React from "react";
import { StyleSheet, Text, ToastAndroid, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import GlobalLayout from "../../../../components/GlobalLayout";
import AppColor from "../../../../constants/Colors";
import { useAuth } from "../../../../lib/auth-context";
const ProfileScreen = () => {
  const { logout, user } = useAuth();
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
          <View style={styles.row}>
            <Text style={styles.label}>Name</Text>
            <Text style={styles.value}>{user?.name}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>{user?.email}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Phone</Text>
            <Text style={styles.value}>{user?.phone}</Text>
          </View>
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
    marginBottom: 12,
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
});
