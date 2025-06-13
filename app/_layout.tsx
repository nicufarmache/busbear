import "@/global.css";

import { StatusIndicator } from "@/components/StatusIndicator";
import { NAV_THEME } from "@/constants/colors";
import { FavoritesContext } from '@/contexts/Favorites';
import { useColorScheme } from "@/hooks/useColorScheme";
import { useFavorites } from '@/hooks/useFavorites';
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { DefaultTheme, Theme, ThemeProvider } from "@react-navigation/native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack, router } from "expo-router";
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from "react";
import { Platform, Pressable, View } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
import * as SystemUI from "expo-system-ui";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";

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
  ErrorBoundary
} from "expo-router";

export const unstable_settings = {
  initialRouteName: 'index',
};

const headerRight = () => {
  return (
    <View className="flex flex-row gap-4 items-center justify-center web:mr-4" style={{ marginTop: 0 }}>
      <StatusIndicator />
        <Pressable
          className="flex flex-row gap-4 items-center justify-center mt-0.5"
          onPressIn={() => router.navigate("/menu")}
        >
        <MaterialIcons className="color-primary" name="menu" size={24} />
        </Pressable>
    </View>
  )
};


export default function RootLayout() {
  const { colorScheme, setColorScheme, isDarkColorScheme } = useColorScheme();
  const [isColorSchemeLoaded, setIsColorSchemeLoaded] = useState(false);
  const queryClient = new QueryClient();
  const favoritesHookValue = useFavorites();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    (async () => {
      const theme = await AsyncStorage.getItem("theme");
      SystemUI.setBackgroundColorAsync(theme === "dark" ? "black" : "white");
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
    <SafeAreaProvider>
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
            <StatusBar style="auto"/>
          </FavoritesContext.Provider>
        </ThemeProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
