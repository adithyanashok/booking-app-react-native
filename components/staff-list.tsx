import React, { useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AppColor from "../constants/Colors";
import { StaffType } from "../types/StaffType";
interface ParamsType {
  staffs: StaffType[];
  onSelect: (selectedStaff: StaffType) => void;
}
const StaffList = ({ staffs, onSelect }: ParamsType) => {
  const [selectedId, setSelectedId] = useState("");
  return (
    <FlatList
      numColumns={3}
      data={staffs}
      keyExtractor={(item) => item._id}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() => {
            setSelectedId(item._id);
            return onSelect(item);
          }}
        >
          <View
            style={[
              styles.card,
              selectedId === item._id && styles.selectedCard,
            ]}
          >
            <Image
              source={{ uri: item.image }}
              width={200}
              height={200}
              style={styles.image}
            />
            <Text
              style={[
                styles.name,
                selectedId === item._id && styles.selectedName,
              ]}
            >
              {item.username}
            </Text>
          </View>
        </TouchableOpacity>
      )}
    />
  );
};

export default StaffList;

const styles = StyleSheet.create({
  card: {
    height: "auto",
    backgroundColor: AppColor.normal,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
    marginHorizontal: 5,
    marginVertical: 10,
  },
  selectedCard: {
    backgroundColor: AppColor.light,
  },
  image: {
    width: 100,
    height: 150,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
  name: {
    color: "#fff",
    fontSize: 20,
    textAlign: "center",
    fontFamily: "TitanOne",
    marginVertical: 5,
  },
  selectedName: {
    color: AppColor.normal,
  },
});
