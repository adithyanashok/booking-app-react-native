import AppColor from "@/constants/Colors";
import dayjs from "dayjs";
import React, { useEffect, useState } from "react";
import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  ToastAndroid,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getNotification } from "../../../api/notificationService";
import GlobalLayout from "../../../components/GlobalLayout";
import { NotificationType } from "../../../types/NotificationType";
const NotificationScreen = () => {
  const [notifications, setNotifications] = useState<NotificationType[]>([]);
  const screenWidth = Dimensions.get("window").width;
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await getNotification();
        setNotifications(res);
      } catch (error: any) {
        const message =
          error?.response?.data?.message ||
          error?.message ||
          "Unknown error occurred";
        ToastAndroid.show(`Booking failed: ${message}`, ToastAndroid.LONG);
      }
    };
    fetchNotifications();
  }, []);

  return (
    <GlobalLayout>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ padding: 15 }}>
          <Text style={styles.notificationTitle}>Notifications</Text>
        </View>
        <FlatList
          showsVerticalScrollIndicator={false}
          data={notifications}
          renderItem={({ item }) => {
            const dateTime = new Date(item.createdAt);
            const date = dayjs(item.createdAt).format("DD/MM/YYYY");
            const time = dateTime.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            });
            return (
              <View style={styles.card}>
                <Text
                  style={[
                    styles.notificationText,
                    { width: screenWidth * 0.7 },
                  ]}
                >
                  {item.notification}
                </Text>
                <View>
                  <Text style={styles.timeText}>{time}</Text>
                  <Text style={styles.dateText}>{date}</Text>
                </View>
              </View>
            );
          }}
        />
      </SafeAreaView>
    </GlobalLayout>
  );
};

export default NotificationScreen;

const styles = StyleSheet.create({
  notificationTitle: {
    color: "#fff",
    fontSize: 26,
    fontFamily: "TitanOne",
  },
  card: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: AppColor.normal,
    borderRadius: 10,
    padding: 15,
    marginVertical: 5,
    marginHorizontal: 12,
  },
  notificationText: {
    color: "#fff",
    fontSize: 14,
    fontFamily: "Fredoka",
  },
  timeText: {
    color: "#fff",
    textAlign: "center",
  },
  dateText: {
    fontSize: 12,
    color: "#fff",
    textAlign: "center",
  },
});
