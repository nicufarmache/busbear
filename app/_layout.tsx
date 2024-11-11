import "@/global.css";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { Theme, ThemeProvider } from "@react-navigation/native";
import { SplashScreen, Stack, Link } from "expo-router";
import { useState, useEffect } from "react";
import { Platform, View } from "react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { DevToolsBubble } from "react-native-react-query-devtools";
import { NAV_THEME } from "@/constants/colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { StatusIndicator } from "@/components/StatusIndicator";

const LIGHT_THEME: Theme = {
  dark: false,
  colors: NAV_THEME.light,
};
const DARK_THEME: Theme = {
  dark: true,
  colors: NAV_THEME.dark,
};

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from "expo-router";

// Prevent the splash screen from auto-hiding before getting the color scheme.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { colorScheme, setColorScheme, isDarkColorScheme } = useColorScheme();
  const [isColorSchemeLoaded, setIsColorSchemeLoaded] = useState(false);
  const queryClient = new QueryClient();

  useEffect(() => {
    (async () => {
      const theme = await AsyncStorage.getItem("theme");
      if (Platform.OS === "web") {
        // Adds the background color to the html element to prevent white background on overscroll.
        document.documentElement.classList.add("bg-background");
      }
      if (!theme) {
        AsyncStorage.setItem("theme", colorScheme);
        setIsColorSchemeLoaded(true);
        return;
      }
      const colorTheme = theme === "dark" ? "dark" : "light";
      if (colorTheme !== colorScheme) {
        setColorScheme(colorTheme);

        setIsColorSchemeLoaded(true);
        return;
      }
      setIsColorSchemeLoaded(true);
    })().finally(() => {
      SplashScreen.hideAsync();
    });
  }, []);

  if (!isColorSchemeLoaded) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider value={isDarkColorScheme ? DARK_THEME : LIGHT_THEME}>
        <Stack
          screenOptions={{
            headerRight: () => (
              <View className="flex flex-row gap-4 items-center justify-center web:mr-4">
                <StatusIndicator />
                <Link
                  className="color-primary flex flex-row gap-4 items-center justify-center mt-0.5"
                  href="/menu"
                >
                  <MaterialIcons name="menu" size={24} />
                </Link>
              </View>
            ),
            animation: "none",
          }}
        >
          <Stack.Screen name="index" options={{ title: "Start" }} />
          <Stack.Screen name="menu" options={{ title: "Menu" }} />
          <Stack.Screen name="find-closest" options={{ title: "Searching" }} />
          <Stack.Screen name="stop/[stopId]" options={{ title: "Stop" }} />
          <Stack.Screen name="trip/[tripId]" options={{ title: "Trip" }} />
          <Stack.Screen name="+not-found" options={{ title: "Not Found" }} />
        </Stack>
        {/* <DevToolsBubble /> */}
      </ThemeProvider>
    </QueryClientProvider>
  );
}
