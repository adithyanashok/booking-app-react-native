import GlobalLayout from "@/components/GlobalLayout";
import { AuthProvider } from "@/lib/auth-context";
import { registerForPushNotificationsAsync } from "@/util/registerPushNotifications";
import { useFonts } from "expo-font";
import { Slot, SplashScreen } from "expo-router";
import { useEffect } from "react";
import * as Notifications from "expo-notifications";
// Prevent splash screen from auto-hiding before app is ready
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  // Load custom fonts
  const [fontsLoaded, fontError] = useFonts({
    Italiana: require("../assets/fonts/ItalianaRegular.ttf"),
    TitanOne: require("../assets/fonts/TitanOne.ttf"),
    Fredoka: require("../assets/fonts/Fredoka.ttf"),
    PoppinsLight: require("../assets/fonts/PoppinsExtraLight.ttf"),
  });

  useEffect(() => {
    if (fontError) throw fontError;
  }, [fontError]);

  useEffect(() => {
    const prepare = async () => {
      // Wait for fonts to load first
      if (!fontsLoaded) return;

      // Hide splash screen once everything is ready
      await SplashScreen.hideAsync();
      await registerForPushNotificationsAsync();
      Notifications.setNotificationHandler({
        handleNotification: async () => ({
          shouldShowAlert: true, // Show the notification
          shouldPlaySound: true, // Play notification sound
          shouldSetBadge: false, // Don't update app badge
          shouldShowBanner: true, // Show banner (required by NotificationBehavior)
          shouldShowList: true, // Show in notification list (required by NotificationBehavior)
        }),
      });
      // Listener for when notification is received while app is running
      const notificationListener =
        Notifications.addNotificationReceivedListener((notification) => {
          console.log("Notification received:", notification);
          // Handle the notification (update UI, etc.)
        });

      // Listener for when user taps on notification
      const responseListener =
        Notifications.addNotificationResponseReceivedListener((response) => {
          console.log("Notification tapped:", response);
          // Navigate to specific screen, update state, etc.
          const data = response.notification.request.content.data;
          // Handle navigation based on notification data
        });
    };

    prepare();
  }, [fontsLoaded]);

  // Don't render anything until fonts are loaded
  if (!fontsLoaded) return null;

  return (
    <AuthProvider>
      <GlobalLayout>
        <Slot />
      </GlobalLayout>
    </AuthProvider>
  );
}
