import { View, Text, ActivityIndicator } from "react-native";
import React from "react";

const Loader = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        height: "auto",
        alignItems: "center",
      }}
    >
      <ActivityIndicator color="#fff" size="large" />
    </View>
  );
};

export default Loader;
