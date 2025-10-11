import dayjs from "dayjs";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AppColor from "../constants/Colors";
import { useAuth } from "../lib/auth-context";
import { BookingType } from "../types/BookingType";
interface Props {
  booking: BookingType;
  onReschedule?: (bookingId: string, service: string) => void;
  onComplete?: (bookingId: string) => void;
  onCancel?: (id: string) => void;
}
export default function BookingCard({
  booking,
  onCancel,
  onReschedule,
  onComplete,
}: Props) {
  const { user } = useAuth();
  const day = dayjs(booking.time).format("DD");
  const date = dayjs(booking.time).format("DD-MM-YYYY");
  const time = dayjs(booking.time).format("hh:mm A");

  return (
    <View style={styles.card}>
      <View
        style={{
          backgroundColor: AppColor.light,
          borderRadius: 10,
          padding: 15,
        }}
      >
        <Text style={styles.date}>{day}</Text>
      </View>

      <View>
        <Text style={styles.service}>{booking.service[0]}</Text>
        <Text style={styles.time}>{time}</Text>
        <Text style={styles.time}>{date}</Text>
        {booking.name && user?.role === "staff" && (
          <Text style={styles.time}>{booking.name}</Text>
        )}
        {booking.email && booking.phone && user?.role === "staff" && (
          <View style={{ marginBottom: 10 }}>
            <Text style={{ color: "#fff" }}>{booking.email}</Text>
            <Text style={{ color: "#fff" }}>{booking.phone}</Text>
          </View>
        )}
        {booking.status === "confirmed" && user?.role === "staff" && (
          <TouchableOpacity
            style={styles.subButtons}
            onPress={() => onComplete?.(booking._id)}
          >
            <Text style={styles.subButtonText}>Complete</Text>
          </TouchableOpacity>
        )}
        {booking.status === "confirmed" && user?.role === "user" && (
          <View style={styles.subButtonsView}>
            <TouchableOpacity
              style={styles.subButtons}
              onPress={() => onReschedule?.(booking._id, booking.service[0])}
            >
              <Text style={styles.subButtonText}>Reschedule</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.subButtons}
              onPress={() => onCancel?.(booking._id)}
            >
              <Text style={styles.subButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: AppColor.normal,
    padding: 16,
    borderRadius: 12,
    marginVertical: 8,
    marginHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  time: {
    fontSize: 15,
    color: "#fff",
    fontFamily: "PoppinsLight",
    fontWeight: "500",
  },
  date: {
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    fontFamily: "TitanOne",
    fontSize: 30,
    color: AppColor.darkActive,
  },
  service: {
    fontSize: 18,
    color: "#fff",
    fontFamily: "TitanOne",
    marginBottom: 4,
  },
  duration: {
    fontSize: 18,
    color: "#ccc",
    fontFamily: "Fredoka",
  },
  subButtonsView: {
    flexDirection: "row",
    justifyContent: "space-around",
    gap: 14,
  },
  subButtons: {
    backgroundColor: AppColor.light,
    padding: 6,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginTop: 10,
  },
  subButtonText: {
    color: AppColor.dark,
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});
