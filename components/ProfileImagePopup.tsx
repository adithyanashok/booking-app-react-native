import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import React from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import AppColor from "../constants/Colors";
interface Props {
  visible: boolean;
  camera: () => void;
  gallery: () => void;
  onClose: () => void;
}
const ProfileImagePopup = ({ visible, camera, gallery, onClose }: Props) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      onDismiss={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Pressable style={styles.confirmBtn} onPress={camera}>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <Entypo name="camera" size={20} color="#fff" />
                <Text style={styles.confirmText}>Take photo</Text>
              </View>
            </Pressable>

            <Pressable style={styles.confirmBtn} onPress={gallery}>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <FontAwesome name="image" size={20} color="#fff" />
                <Text style={styles.confirmText}>Choose from gallery</Text>
              </View>
            </Pressable>
          </View>
        </View>
      </TouchableWithoutFeedback>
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
    elevation: 5,
  },

  confirmBtn: {
    backgroundColor: AppColor.normalActive,
    borderRadius: 5,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginTop: 10,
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
export default ProfileImagePopup;
