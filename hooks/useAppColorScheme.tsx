import * as SystemUI from "expo-system-ui";
import { useColorScheme as useNativewindColorScheme } from 'nativewind';
import { Platform, useColorScheme as useSystemColorScheme } from 'react-native';

export function useAppColorScheme() {
  const { colorScheme, setColorScheme, toggleColorScheme } = useNativewindColorScheme();
  const systemColorScheme = useSystemColorScheme();
  console.log('useColorScheme: colorScheme', colorScheme)

  function setStorageTheme(storageTheme: string | null) {

    console.log('Nativewind theme:', colorScheme)
    console.log('AsyncStorage theme:', storageTheme)
    console.log('SystemUI theme:', systemColorScheme)

    const theme = (() => {
      if (storageTheme === 'light') return 'light';
      if (storageTheme === 'dark') return 'dark';
      if (systemColorScheme === 'light') return 'light';
      if (systemColorScheme === 'dark') return 'dark';
      return 'light';
    })();

    SystemUI.setBackgroundColorAsync(theme === "dark" ? "black" : "white");
    if (Platform.OS === "web" && typeof document !== "undefined") {
      // Adds the background color to the html element to prevent white background on overscroll.
      document.documentElement.classList.add("bg-background");
      document.documentElement.classList.toggle("dark", theme === "dark");
      const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
      if (colorSchemeMeta) {
        const metaContent =
          storageTheme === "light" || storageTheme === "dark"
            ? storageTheme
            : "light dark";
        colorSchemeMeta.setAttribute("content", metaContent);
      }
      const themeColorMetaList = document.querySelectorAll('meta[name="theme-color"]');
      themeColorMetaList.forEach((meta) => {
        meta.setAttribute("content", theme === "dark" ? "#000000" : "#ffffff");
      });
    }

    setColorScheme(theme);
  }

  return {
    colorScheme: colorScheme ?? 'dark',
    isDarkColorScheme: (colorScheme ?? 'dark') === 'dark',
    setColorScheme,
    toggleColorScheme,
    setStorageTheme
  };
}