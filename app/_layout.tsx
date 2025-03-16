import "@/global.css";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { Theme, ThemeProvider, DefaultTheme } from "@react-navigation/native";
import { Stack, Link, router } from "expo-router";
import * as SplashScreen from 'expo-splash-screen';
import { useState, useEffect } from "react";
import { Platform, View, Text, Button, Pressable } from "react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NAV_THEME } from "@/constants/colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { StatusIndicator } from "@/components/StatusIndicator";
import { StatusBar } from 'expo-status-bar';
import { FavoritesContext } from '@/contexts/Favorites';
import { useFavorites } from '@/hooks/useFavorites';

// Prevent the splash screen from auto-hiding before getting the color scheme.
SplashScreen.preventAutoHideAsync();
// SplashScreen.setOptions({
//   duration: 1000,
//   fade: true,
// });

const LIGHT_THEME: Theme = {
  ...DefaultTheme,
  dark: false,
  colors: NAV_THEME.light,
};
const DARK_THEME: Theme = {
  ...DefaultTheme,
  dark: true,
  colors: NAV_THEME.dark,
};

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from "expo-router";

export const unstable_settings = {
  initialRouteName: 'index',
};

const headerRight = () => (
  <View className="flex flex-row gap-4 items-center justify-center web:mr-4">
    <StatusIndicator />
      <Pressable
        className="flex flex-row gap-4 items-center justify-center mt-0.5"
        onPressIn={() => router.navigate("/menu")}
      >
      <MaterialIcons className="color-primary" name="menu" size={24} />
      </Pressable>
  </View>
);


export default function RootLayout() {
  const { colorScheme, setColorScheme, isDarkColorScheme } = useColorScheme();
  const [isColorSchemeLoaded, setIsColorSchemeLoaded] = useState(false);
  const queryClient = new QueryClient();
  const favoritesHookValue = useFavorites();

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
      SplashScreen.hide();
    });
  }, []);

  if (!isColorSchemeLoaded) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider value={isDarkColorScheme ? DARK_THEME : LIGHT_THEME}>
        <FavoritesContext.Provider value={favoritesHookValue}>
          <Stack>
            <Stack.Screen name="index" options={{ title: "Start", headerRight, animation: 'none' }} />
            <Stack.Screen name="menu" options={{ title: "Menu", presentation: 'modal', animation: 'fade' }} />
            <Stack.Screen name="find-closest" options={{ title: "Searching", headerRight, animation: 'fade' }} />
            <Stack.Screen name="stop/[stopId]" options={{ title: "Stop", headerRight, animation: 'fade' }} />
            <Stack.Screen name="trip/[tripId]" options={{ title: "Trip", headerRight, animation: 'fade' }} />
            <Stack.Screen name="+not-found" options={{ title: "Not Found", headerRight, }} />
          </Stack>
          <StatusBar style="auto" />
        </FavoritesContext.Provider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
