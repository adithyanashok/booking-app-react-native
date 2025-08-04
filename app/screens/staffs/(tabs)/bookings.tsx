import { completeAppointment, getAppointmentByStaff } from "@/api/bookingApi";
import BookingCard from "@/components/BookingCard";
import GlobalLayout from "@/components/GlobalLayout";
import { BookingType } from "@/types/BookingType";
import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, ToastAndroid, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Bookings = () => {
  const [appointments, setAppointments] = useState<BookingType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        setLoading(true);
        const res = await getAppointmentByStaff("completed");
        setAppointments(res.data.appointments);
      } catch (error: any) {
        const message =
          error?.response?.data?.message ||
          error?.message ||
          "Unknown error occurred";
        ToastAndroid.show(`Booking failed: ${message}`, ToastAndroid.LONG);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  return (
    <GlobalLayout>
      <SafeAreaView style={{ flex: 1 }}>
        <View>
          <View style={styles.header}>
            <Text style={styles.welcomeText}>Completed</Text>
          </View>
          <FlatList
            data={appointments}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => <BookingCard booking={item} />}
            contentContainerStyle={{ paddingBottom: 100 }}
          />
        </View>
      </SafeAreaView>
    </GlobalLayout>
  );
};

export default Bookings;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    padding: 10,
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 10,
  },
  welcomeText: {
    color: "#fff",
    fontSize: 20,
    fontFamily: "Fredoka",
  },
  notification: {
    width: 50,
    height: 50,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  serviceTitle: {
    color: "#fff",
    fontSize: 26,
    fontFamily: "TitanOne",
  },
});
