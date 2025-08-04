import AppColor from "@/constants/Colors";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import UpcomingBooking from ".";

const Tab = createMaterialTopTabNavigator();

export default function TopBarLayout() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarShowLabel: true,
          tabBarLabel: ({ focused }) => (
            <View style={[styles.tabLabel, focused && styles.tabLabelFocused]}>
              <Text
                style={[
                  styles.tabLabelText,
                  focused && styles.tabLabelTextFocused,
                ]}
              >
                {route.name}
              </Text>
            </View>
          ),
          tabBarIndicatorStyle: {
            height: 0,
          },
          tabBarStyle: {
            backgroundColor: AppColor.normalActive,
          },
          tabBarPressColor: "transparent",
        })}
      >
        <Tab.Screen name="Confirmed" component={UpcomingBooking} />
        <Tab.Screen name="Completed" component={UpcomingBooking} />
      </Tab.Navigator>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: AppColor.dark,
  },
  tabLabel: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  tabLabelFocused: {
    backgroundColor: AppColor.normal,
    borderRadius: 10,
  },
  tabLabelText: {
    color: "#fff",
    fontFamily: "Fredoka",
    fontSize: 16,
    fontWeight: "bold",
  },
  tabLabelTextFocused: {
    color: "#fff",
  },
});
