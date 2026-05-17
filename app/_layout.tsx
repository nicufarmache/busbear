import "@/global.css";

import { StatusIndicator } from "@/components/StatusIndicator";
import { TabNavigator } from '@/components/TabNavigator';
import { NAV_THEME } from "@/constants/colors";
import { FavoritesContext } from '@/contexts/Favorites';
import { useAppColorScheme } from '@/hooks/useAppColorScheme';
import { useFavorites } from '@/hooks/useFavorites';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { DefaultTheme, Theme, ThemeProvider } from "@react-navigation/native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from "react";
// import { SafeAreaView } from "react-native-safe-area-context";
import { SafeAreaProvider } from "react-native-safe-area-context";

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
  initialRouteName: '(stack)',
};

const headerRight = () => {
  return (
    <StatusIndicator />
  )
};


export default function RootLayout() {
  const { isDarkColorScheme, setStorageTheme } = useAppColorScheme();
  const [isColorSchemeLoaded, setIsColorSchemeLoaded] = useState(false);
  const queryClient = new QueryClient();
  const favoritesHookValue = useFavorites();

  useEffect(() => {
    (async () => {
      const storageTheme = await AsyncStorage.getItem("theme");
      setStorageTheme(storageTheme);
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
          <TabNavigator />
          </FavoritesContext.Provider>
        </ThemeProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
