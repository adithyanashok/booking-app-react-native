import {
  cancelAppointment,
  completeAppointment,
  getAppointment,
} from "@/api/bookingApi";
import BookingCard from "@/components/BookingCard";
import AppColor from "@/constants/Colors";
import { BookingType } from "@/types/BookingType";
import { useNavigationState } from "@react-navigation/native";
import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  ToastAndroid,
  View,
} from "react-native";

const UpcomingBooking = () => {
  const tabName = useNavigationState((state) => {
    const currentIndex = state.index;
    return state.routeNames[currentIndex];
  });

  const fetchedTabRef = useRef<string | null>(null);
  const [appointments, setAppointments] = useState<BookingType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        setLoading(true);
        const res = await getAppointment(tabName.toLowerCase());
        setAppointments(res.data.appointments);
        fetchedTabRef.current = tabName;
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
  }, [tabName]);

  const handleReschedule = (bookingId: string, service: string) => {
    router.push({
      pathname: `/screens/users/ServiceBooking/[serviceId]`,
      params: { serviceId: service, bookingId: bookingId },
    });
  };

  const handleCancel = async (bookingId: string) => {
    try {
      setLoading(true);
      await cancelAppointment(bookingId);
      const updatedItems = appointments.filter(
        (item) => item._id !== bookingId
      );
      setAppointments(updatedItems);

      ToastAndroid.show(`Cancelled`, ToastAndroid.LONG);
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

  return (
    <View style={styles.safeArea}>
      {loading ? (
        <ActivityIndicator
          color="#fff"
          size="large"
          style={{ marginTop: 20 }}
        />
      ) : appointments.length === 0 ? (
        <Text style={styles.emptyText}>No bookings available</Text>
      ) : (
        <FlatList
          data={appointments}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <BookingCard
              onReschedule={(bookingId, service) =>
                handleReschedule(bookingId, service)
              }
              onCancel={(id) => handleCancel(id)}
              booking={item}
            />
          )}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      )}
    </View>
  );
};

export default UpcomingBooking;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: AppColor.dark,
  },
  emptyText: {
    color: "#aaa",
    fontSize: 16,
    textAlign: "center",
    marginTop: 20,
    fontFamily: "TitanOne",
  },
});
