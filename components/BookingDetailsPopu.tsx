import AppColor from "@/constants/Colors";
import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

interface Props {
  visible: boolean;
  onClose: () => void;
  onComplete: () => void;
  bookingDate: string;
  bookingTime: string;
  username?: string;
  userphone?: string;
  useremail?: string;
  service?: string;
}

const BookingDetailsModal = ({
  visible,
  onClose,
  onComplete,
  bookingDate,
  bookingTime,
  useremail,
  username,
  userphone,
  service,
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
          <Text style={styles.title}>{service}</Text>
          <Text style={styles.info}>📅 Date: {bookingDate}</Text>
          <Text style={styles.info}>⏰ Time: {bookingTime}</Text>
          <Text style={styles.info}>👤 Name: {username}</Text>
          <Text style={styles.info}>📧 Email: {useremail}</Text>
          <Text style={styles.info}>📱 Phone: {userphone}</Text>

          <View style={styles.buttons}>
            <Pressable style={styles.cancelBtn} onPress={onClose}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
            <Pressable style={styles.confirmBtn} onPress={onComplete}>
              <Text style={styles.confirmText}>Complete</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    // backgroundColor: "rgba(0,0,0,0.4)",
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
  },
});

export default BookingDetailsModal;
