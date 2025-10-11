import dayjs from "dayjs";
import { router, useLocalSearchParams } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getAvailableDateTime } from "../../../../api/serviceApi";
import { DateTimeType, TimeSlots } from "../../../../types/date-time-type";

import GridViewExample from "../../../../components/date-list";
import DateRowPicker from "../../../../components/date-picker";
import GlobalLayout from "../../../../components/GlobalLayout";
import Loader from "../../../../components/Loader";

const BookingScreen = () => {
  const { serviceId, bookingId } = useLocalSearchParams();
  const [dateTime, setDateTime] = useState<DateTimeType[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<TimeSlots | null>(
    null
  );

  useEffect(() => {
    const loadDateTime = async () => {
      try {
        const data = await getAvailableDateTime();
        if (data?.date?.length > 0) {
          setSelectedDate(data.date[0].date);
          setDateTime(data.date);
        }
      } catch (error: any) {
        const message =
          error?.response?.data?.message ||
          error?.message ||
          "Unknown error occurred";
        ToastAndroid.show(`Booking failed: ${message}`, ToastAndroid.LONG);
        if (error.message === "Session expired") {
          router.dismissAll();
        } else {
          ToastAndroid.show("Failed to load data", ToastAndroid.SHORT);
        }
      } finally {
        setLoading(false);
      }
    };
    loadDateTime();
  }, []);

  const handleBooking = useCallback(() => {
    if (!selectedDate || !selectedTimeSlot?.time) {
      ToastAndroid.show("Choose Date & Time", ToastAndroid.BOTTOM);
      return;
    }

    const parsedDate = dayjs(selectedDate).format("YYYY-MM-DD");
    const parsedTimeDate = dayjs(selectedTimeSlot.time).format("YYYY-MM-DD");

    if (parsedDate !== parsedTimeDate) {
      ToastAndroid.show("Date & Time do not match", ToastAndroid.BOTTOM);
      return;
    }

    const time = dayjs(selectedTimeSlot.time).format("hh:mm A");

    router.push({
      pathname: "./StaffScreen",
      params: {
        service: serviceId,
        timeId: selectedTimeSlot._id,
        date: parsedDate,
        time,
        bookingId,
      },
    });
  }, [selectedDate, selectedTimeSlot, serviceId, bookingId]);

  return (
    <GlobalLayout>
      <SafeAreaView style={{ flex: 1 }}>
        {loading ? (
          <Loader />
        ) : (
          <>
            <View style={{ padding: 10 }}>
              <Text style={styles.header}>{serviceId}</Text>

              <Text style={styles.titleStyle}>Select Date</Text>
              <DateRowPicker
                selectedDate={selectedDate}
                onSelect={setSelectedDate}
                dateTime={dateTime}
              />

              <Text style={styles.titleStyle}>Select Time</Text>
              <GridViewExample
                selectedDate={selectedDate}
                dateTime={dateTime}
                onSelect={setSelectedTimeSlot}
              />
            </View>
            <TouchableOpacity
              style={styles.bottomButton}
              onPress={handleBooking}
            >
              <Text style={styles.bottomButtonText}>Book now</Text>
            </TouchableOpacity>
          </>
        )}
      </SafeAreaView>
    </GlobalLayout>
  );
};

export default BookingScreen;

const styles = StyleSheet.create({
  header: {
    color: "#fff",
    fontFamily: "TitanOne",
    fontSize: 28,
  },
  titleStyle: {
    color: "#fff",
    fontFamily: "Fredoka",
    fontSize: 20,
    marginTop: 20,
    marginLeft: 18,
    marginBottom: 10,
    fontWeight: "600",
  },
  bottomButton: {
    backgroundColor: "#333",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 30,
    position: "absolute",
    bottom: 50,
    left: 20,
    right: 20,
  },
  bottomButtonText: {
    color: "#fff",
    fontFamily: "Fredoka",
    fontWeight: "bold",
    fontSize: 20,
    padding: 15,
  },
});
