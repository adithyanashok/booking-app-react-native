import AppColor from "@/constants/Colors";
import { DateTimeType, TimeSlots } from "@/types/date-time-type";
import dayjs from "dayjs";
import React, { useEffect, useState } from "react";
import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";

const numColumns = 2;
const screenWidth = Dimensions.get("window").width;
const itemSize = screenWidth / numColumns - 20;
interface DateTimeList {
  onSelect: (timeSlot: TimeSlots) => void;
  dateTime: DateTimeType[];
  selectedDate: string;
}
export default function GridViewExample({
  dateTime,
  selectedDate,
  onSelect,
}: DateTimeList) {
  const [onSelectDate, setOnSelectDate] = useState("");
  const [onFilterDate, setOnFilterDate] = useState<TimeSlots[]>([]);
  useEffect(() => {
    const filteredTimeSlots = dateTime
      .filter((item) => {
        const slotDate = dayjs(item.date).format("YYYY-MM-DD");
        const selectedDated = dayjs(selectedDate).format("YYYY-MM-DD");
        return slotDate === selectedDated;
      })
      .flatMap((item) =>
        item.timeSlots.map((slot) => ({
          _id: slot._id,
          time: slot.time,
          isAvailable: slot.isAvailable,
          date: item.date,
        }))
      );
    setOnFilterDate(filteredTimeSlots);
    setOnSelectDate("");
  }, [dateTime, selectedDate]);

  return (
    <FlatList
      data={onFilterDate}
      numColumns={2}
      keyExtractor={(item) => item._id}
      renderItem={({ item }) => {
        const time = dayjs(item.time).format("hh:mm A");
        return (
          <TouchableOpacity
            onPress={() => {
              setOnSelectDate(time);
              return onSelect({
                _id: item._id,
                time: item.time,
                isAvailable: item.isAvailable,
              });
            }}
            style={[
              time === onSelectDate ? styles.selectedGridItem : styles.gridItem,
              { width: itemSize },
            ]}
          >
            <Text
              style={
                time === onSelectDate
                  ? styles.selectedGridText
                  : styles.gridText
              }
            >
              {time}
            </Text>
          </TouchableOpacity>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  gridItem: {
    margin: 5,
    aspectRatio: 3.5,
    backgroundColor: "#333",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  gridText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
    fontFamily: "TitanOne",
  },
  selectedGridItem: {
    margin: 5,
    aspectRatio: 3.5,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  selectedGridText: {
    color: AppColor.normal,
    fontSize: 16,
    textAlign: "center",
    fontFamily: "TitanOne",
  },
});
