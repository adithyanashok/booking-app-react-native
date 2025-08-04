import { useAuth } from "@/lib/auth-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  ToastAndroid,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import GlobalLayout from "../../../../components/GlobalLayout";
import {
  completeAppointment,
  getAppointmentByStaff,
  updateAppointmentStatus,
} from "@/api/bookingApi";
import { BookingType } from "@/types/BookingType";
import BookingCard from "@/components/BookingCard";
import BookingConfirmModal from "@/components/BookingConfirmPopup";
import BookingDetailsModal from "@/components/BookingDetailsPopu";
import Loader from "@/components/Loader";
type Service = {
  _id: string;
  amount: number;
  description: string;
  duration: string;
  image: string;
  name: string;
};
export default function Index() {
  const { user } = useAuth();

  const [appointments, setAppointments] = useState<BookingType[]>([]);

  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        setLoading(true);
        const res = await getAppointmentByStaff();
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

  const handleComplete = async (bookingId: string) => {
    try {
      setLoading(true);
      await completeAppointment(bookingId);
      const updatedItems = appointments.filter(
        (item) => item._id !== bookingId
      );
      setAppointments(updatedItems);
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
    <GlobalLayout>
      <SafeAreaView style={{ flex: 1 }}>
        {loading ? (
          <Loader />
        ) : (
          <>
            <View>
              <View style={styles.header}>
                <Text style={styles.welcomeText}>
                  Welcome Back, {user?.name}
                </Text>
                <View style={styles.notification}>
                  <Ionicons
                    name="notifications-outline"
                    size={24}
                    color="#fff"
                  />
                </View>
              </View>
            </View>
            {appointments.length === 0 ? (
              <Text style={styles.emptyText}>No bookings available</Text>
            ) : (
              <FlatList
                data={appointments}
                keyExtractor={(item) => item._id}
                renderItem={({ item }) => (
                  <BookingCard
                    onComplete={(bookingId) => handleComplete(bookingId)}
                    booking={item}
                  />
                )}
                contentContainerStyle={{ paddingBottom: 100 }}
              />
            )}
          </>
        )}
      </SafeAreaView>
    </GlobalLayout>
  );
}

const styles = StyleSheet.create({
  emptyTextView: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    color: "#fff",
    textAlign: "center",
  },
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
