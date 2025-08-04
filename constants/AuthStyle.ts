import { StyleSheet } from "react-native";
import AppColor from "./Colors";

export const authStyles = StyleSheet.create({
  background: {
    flex: 1,
    // opacity:
  },
  overlay: {
    flex: 1,
    backgroundColor: AppColor.normal,
    opacity: 0.8,
    padding: 24,
    justifyContent: "center",
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 8,
    fontFamily: "TitanOne",
  },
  subtitle: {
    color: "#ccc",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 32,
    fontFamily: "Fredoka",
  },
  input: {
    backgroundColor: "rgba(0,0,0,0.5)",
    color: "#fff",
    padding: 14,
    marginBottom: 16,
    borderRadius: 8,
    fontSize: 18,
    fontFamily: "Fredoka",
  },
  button: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 8,
    marginTop: 16,
  },
  buttonText: {
    color: "#000",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
    fontFamily: "Fredoka",
  },
  navigationLink:{
    color: "#fff",
    fontFamily: "Fredoka",

    textAlign:"center",
    marginTop:10,
    fontSize: 16,
  }
});
