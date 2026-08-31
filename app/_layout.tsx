import "@/global.css";

import { MigrationSplash } from "@/components/MigrationSplash";
import { TabNavigator } from '@/components/TabNavigator';
import { NAV_THEME } from "@/constants/colors";
import { FavoritesContext } from '@/contexts/Favorites';
import { I18nProvider } from '@/contexts/I18n';
import { useAppColorScheme } from '@/hooks/useAppColorScheme';
import { useFavorites } from '@/hooks/useFavorites';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { DefaultTheme, Theme, ThemeProvider } from "expo-router";
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from "react";
import { Platform } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

// Prevent the splash screen from auto-hiding before getting the color scheme.
SplashScreen.preventAutoHideAsync();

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

const queryClient = new QueryClient();

export default function RootLayout() {
  const { isDarkColorScheme, setStorageTheme } = useAppColorScheme();
  const [isColorSchemeLoaded, setIsColorSchemeLoaded] = useState(false);
  const [migrationState, setMigrationState] = useState<{
    visible: boolean;
    favoritesCount: number;
  }>({
    visible: false,
    favoritesCount: 0,
  });

  const favoritesHookValue = useFavorites();

  useEffect(() => {
    (async () => {
      let storageTheme = await AsyncStorage.getItem("theme");

      // Check for incoming migration from legacy domain (btb.nicu.ro)
      if (Platform.OS === 'web' && typeof window !== 'undefined') {
        try {
          const hash = window.location.hash || '';
          const search = window.location.search || '';
          let migrationData: any = null;
          let isMigrated = false;

          if (hash.startsWith('#migration=')) {
            const raw = decodeURIComponent(hash.replace('#migration=', ''));
            migrationData = JSON.parse(raw);
            isMigrated = true;
          } else if (hash.includes('migrated=true') || search.includes('migrated=1')) {
            isMigrated = true;
          }

          if (migrationData || isMigrated) {
            let importedFavoritesCount = 0;

            if (migrationData?.favorites && Array.isArray(migrationData.favorites)) {
              importedFavoritesCount = await favoritesHookValue.importFavorites(migrationData.favorites);
            }

            if (migrationData?.theme && ['light', 'dark', 'system'].includes(migrationData.theme)) {
              storageTheme = migrationData.theme;
              await AsyncStorage.setItem("theme", migrationData.theme);
            }

            const pathname = window.location.pathname || '';
            const isPrivacyRoute = pathname.includes('privacy');

            setMigrationState({
              visible: !isPrivacyRoute,
              favoritesCount: importedFavoritesCount || (migrationData?.favorites?.length ?? 0),
            });

            // Clean up the URL hash & search without refreshing the page
            if (window.history?.replaceState) {
              const cleanUrl = pathname || '/';
              window.history.replaceState(null, '', cleanUrl);
            }
          }
        } catch (err) {
          console.error("Failed to parse migration payload:", err);
        }
      }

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
          <I18nProvider>
            <FavoritesContext.Provider value={favoritesHookValue}>
              <TabNavigator />
              <MigrationSplash
                visible={migrationState.visible}
                favoritesCount={migrationState.favoritesCount}
                onClose={() => setMigrationState((prev) => ({ ...prev, visible: false }))}
              />
            </FavoritesContext.Provider>
          </I18nProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}

