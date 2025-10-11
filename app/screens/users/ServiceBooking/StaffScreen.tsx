import { router, useNavigation } from "expo-router";
import { useSearchParams } from "expo-router/build/hooks";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  StyleSheet,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { bookAppointment } from "../../../../api/bookingApi";
import { getStaff } from "../../../../api/staffApi";
import BookingConfirmModal from "../../../../components/BookingConfirmPopup";
import GlobalLayout from "../../../../components/GlobalLayout";
import Loader from "../../../../components/Loader";
import StaffList from "../../../../components/staff-list";
import AppColor from "../../../../constants/Colors";
import { StaffType } from "../../../../types/StaffType";

const StaffScreen = () => {
  const params = useSearchParams();
  const navigation = useNavigation();
  const service = params.get("service");
  const timeId = params.get("timeId");
  const date = params.get("date");
  const time = params.get("time");
  const bookingId = params.get("bookingId");

  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [staffList, setStaffList] = useState<StaffType[]>([]);
  const [selectedStaff, setSelectedStaff] = useState<StaffType | null>(null);

  useEffect(() => {
    if (!service) return;

    const fetchStaff = async () => {
      try {
        const res = await getStaff(service);
        setStaffList(res["staff"]);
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

    fetchStaff();
  }, [service]);

  const handleBooking = useCallback(() => {
    if (!selectedStaff) {
      ToastAndroid.show("Select a staff", ToastAndroid.BOTTOM);
      return;
    }
    setShowModal(true);
  }, [selectedStaff]);

  const handleConfirm = useCallback(async () => {
    if (!selectedStaff?._id || !service || !time || !timeId) {
      ToastAndroid.show("Something went wrong...", ToastAndroid.BOTTOM);
      return;
    }
    setLoading(true);
    try {
      const res = await bookAppointment(
        selectedStaff._id,
        [service],
        timeId,
        bookingId
      );
      setShowModal(false);
      if (res["success"] === true) {
        ToastAndroid.show("Booked Successfully!", ToastAndroid.BOTTOM);
        router.replace("/screens/users/(tabs)/(topbar)");
      }
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Unknown error occurred";
      ToastAndroid.show(`Booking failed: ${message}`, ToastAndroid.LONG);
    } finally {
      setLoading(false);
    }
  }, [selectedStaff, service, time, timeId, bookingId]);

  const selectedStaffName = useMemo(
    () => selectedStaff?.username || "",
    [selectedStaff]
  );

  return (
    <GlobalLayout>
      <SafeAreaView style={styles.container}>
        <View style={styles.innerContainer}>
          <Text style={styles.title}>Select Staff</Text>

          {loading ? (
            <Loader />
          ) : (
            <>
              <BookingConfirmModal
                loading={loading}
                visible={showModal}
                onClose={() => setShowModal(false)}
                onConfirm={handleConfirm}
                bookingDate={date || ""}
                bookingTime={time || ""}
                staffName={selectedStaffName}
              />

              <StaffList staffs={staffList} onSelect={setSelectedStaff} />

              <TouchableOpacity
                style={styles.bottomButton}
                onPress={handleBooking}
              >
                <Text style={styles.bottomButtonText}>
                  {bookingId ? "Reschedule" : "Book now"}
                </Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </SafeAreaView>
    </GlobalLayout>
  );
};

export default StaffScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  innerContainer: {
    flex: 1,
    padding: 12,
  },
  title: {
    color: "#fff",
    fontSize: 26,
    fontFamily: "TitanOne",
  },
  bottomButton: {
    backgroundColor: AppColor.normal,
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
    fontSize: 20,
    padding: 15,
    fontWeight: "bold",
  },
});
