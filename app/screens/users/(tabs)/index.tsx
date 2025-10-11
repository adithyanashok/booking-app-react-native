import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getServices } from "../../../../api/serviceApi";
import GlobalLayout from "../../../../components/GlobalLayout";
import Loader from "../../../../components/Loader";
import ServiceCard from "../../../../components/service-card";
import { useAuth } from "../../../../lib/auth-context";
type Service = {
  _id: string;
  amount: number;
  description: string;
  duration: string;
  image: string;
  name: string;
};
export default function Index() {
  const router = useRouter();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const { user } = useAuth();

  useEffect(() => {
    const loadServices = async () => {
      try {
        const data = await getServices();
        setServices(data["services"]);
      } catch (error: any) {
        const message =
          error?.response?.data?.message ||
          error?.message ||
          "Unknown error occurred";
        ToastAndroid.show(`Booking failed: ${message}`, ToastAndroid.LONG);
        if (error.message === "Session expired") {
          router.dismissAll();
        }
      } finally {
        setLoading(false);
      }
    };
    loadServices();
  }, [router]);
  return (
    <GlobalLayout>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View>
            <View style={styles.header}>
              <Text style={styles.welcomeText}>Welcome Back, {user?.name}</Text>
              <TouchableOpacity
                onPress={() =>
                  router.push("/screens/common/NotificationScreen")
                }
              >
                <View style={styles.notification}>
                  <Ionicons
                    name="notifications-outline"
                    size={24}
                    color="#fff"
                  />
                </View>
              </TouchableOpacity>
            </View>
            {loading ? (
              <Loader />
            ) : (
              <>
                <View style={{ padding: 15 }}>
                  <Text style={styles.serviceTitle}>Services</Text>
                </View>
                {services.map((service, index) => {
                  return (
                    <TouchableOpacity
                      onPress={() =>
                        router.push({
                          pathname: "./ServiceBooking/[serviceId]",
                          params: { serviceId: service.name },
                        })
                      }
                      key={index}
                    >
                      <ServiceCard
                        serviceName={service.name}
                        duration={service.duration}
                        amount={service.amount}
                        image={{ uri: service.image }}
                        desc={service.description}
                      />
                    </TouchableOpacity>
                  );
                })}
              </>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </GlobalLayout>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    padding: 10,
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 10,
  },
  welcomeText: {
    color: "#fff",
    fontSize: 20,
    fontFamily: "Fredoka",
  },
  notification: {
    width: 50,
    height: 50,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  serviceTitle: {
    color: "#fff",
    fontSize: 26,
    fontFamily: "TitanOne",
  },
});
