import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import AppColor from "../constants/Colors";
import Loader from "./Loader";

interface Props {
  visible: boolean;
  loading: boolean;
  onClose: () => void;
  onConfirm: () => void;
  bookingDate: string;
  bookingTime: string;
  staffName?: string;
}

const BookingConfirmModal = ({
  visible,
  onClose,
  onConfirm,
  bookingDate,
  bookingTime,
  staffName,
  loading,
}: Props) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Confirm Booking</Text>
          <Text style={styles.info}>📅 Date: {bookingDate}</Text>
          <Text style={styles.info}>⏰ Time: {bookingTime}</Text>
          <Text style={styles.info}>👤 Staff: {staffName}</Text>

          <View style={styles.buttons}>
            <Pressable style={styles.cancelBtn} onPress={onClose}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
            {loading ? (
              <Loader />
            ) : (
              <Pressable style={styles.confirmBtn} onPress={onConfirm}>
                <Text style={styles.confirmText}>Confirm</Text>
              </Pressable>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    backgroundColor: AppColor.normal,
    padding: 24,
    borderRadius: 10,
    width: "80%",
    elevation: 2,
  },
  title: {
    fontSize: 20,
    marginBottom: 12,
    textAlign: "center",
    color: "#fff",
    fontFamily: "Fredoka",
  },
  info: {
    fontSize: 16,
    marginBottom: 8,
    color: "#fff",
    fontFamily: "Fredoka",
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 16,
    fontFamily: "Fredoka",
  },
  cancelBtn: {
    marginRight: 10,
    paddingVertical: 8,
    paddingHorizontal: 16,
    fontFamily: "Fredoka",
  },
  confirmBtn: {
    backgroundColor: AppColor.normalActive,
    borderRadius: 5,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  cancelText: {
    color: "#666",
    fontFamily: "Fredoka",
  },
  confirmText: {
    color: "#fff",
    fontFamily: "Fredoka",
    fontWeight: "bold",
  },
});

export default BookingConfirmModal;
