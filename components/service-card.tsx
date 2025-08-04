import React from "react";
import { ImageBackground, StyleSheet, Text, View } from "react-native";
import AppColor from "../constants/Colors";
import { ServiceCardType } from "../types/service-card-type";

const ServiceCard = ({
  serviceName,
  amount,
  duration,
  image,
  desc,
}: ServiceCardType) => {
  return (
    <ImageBackground
      source={image}
      style={styles.serviceCard}
      imageStyle={styles.image}
    >
      <View style={styles.overlay}>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={styles.serviceTitle}>{serviceName}</Text>
          <Text style={styles.amountText}>${amount}</Text>
        </View>
        <Text style={styles.durationText}>{duration}</Text>
        <Text style={styles.desc}>{desc}</Text>
      </View>
    </ImageBackground>
  );
};

export default ServiceCard;

const styles = StyleSheet.create({
  serviceCard: {
    flex: 1,
    height: 120,
    borderRadius: 15,
    marginHorizontal: 20,
    marginVertical: 8,
    overflow: "hidden",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: AppColor.dark,
    opacity: 0.8,
    padding: 20,
  },
  image: {
    borderRadius: 15,
    resizeMode: "cover",
  },
  serviceTitle: {
    color: "#fff",
    fontSize: 28,
    fontFamily: "TitanOne",
  },
  durationText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "Fredoka",
    fontWeight: "bold",
  },
  amountText: {
    color: "#fff",
    fontSize: 25,
    fontFamily: "Fredoka",
    fontWeight: "bold",
  },
  desc: {
    color: "#fff",
    fontSize: 14,
    fontFamily: "Fredoka",
    fontWeight: "500",
  },
});
