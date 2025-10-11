import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity } from "react-native";
import AppColor from "../constants/Colors";
import { DateTimeType } from "../types/date-time-type";

interface DateRowPickerProps {
  onSelect: (dateTime: string) => void;
  dateTime: DateTimeType[];
  selectedDate: string;
}

export default function DateRowPicker({
  onSelect,
  dateTime,
  selectedDate,
}: DateRowPickerProps) {
  const formattedDates = dateTime.map((item) => ({
    id: item._id,
    label: dayjs(item.date).format("ddd\nDD"),
    fullDate: item.date,
  }));
  const [onSelectDate, setOnSelectDate] = useState(selectedDate);
  useEffect(() => {
    setOnSelectDate(selectedDate);
  }, [selectedDate]);

  return (
    <FlatList
      horizontal
      data={formattedDates}
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => {
        return (
          <TouchableOpacity
            onPress={() => {
              setOnSelectDate(item.fullDate);
              return onSelect(item.fullDate);
            }}
            style={
              item.fullDate !== onSelectDate
                ? styles.dateCard
                : styles.selectedDateCard
            }
          >
            <Text
              style={
                item.fullDate !== onSelectDate
                  ? styles.dateItem
                  : styles.selectedDateItem
              }
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  dateCard: {
    backgroundColor: "#222",
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 26,
    margin: 5,
  },
  dateItem: {
    color: "#fff",
    textAlign: "center",
    fontFamily: "TitanOne",
    fontSize: 22,
  },
  selectedDateCard: {
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 26,
    margin: 5,
  },
  selectedDateItem: {
    color: AppColor.normal,
    textAlign: "center",
    fontFamily: "TitanOne",
    fontSize: 22,
  },
});
