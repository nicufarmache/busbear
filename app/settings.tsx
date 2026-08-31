import { AppView } from "@/components/AppView";
import { Button } from "@/components/basic/Button";
import { useAppColorScheme } from "@/hooks/useAppColorScheme";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Application from 'expo-application';
import * as Updates from 'expo-updates';
import { useEffect, useState } from "react";
import { Alert, Platform, ScrollView, Text, View } from "react-native";

export default function SettingsScreen() {
  const { setStorageTheme } = useAppColorScheme();
  const [activeTheme, setActiveTheme] = useState<"light" | "dark" | "system">("system");

  useEffect(() => {
    (async () => {
      const stored = await AsyncStorage.getItem("theme");
      if (stored === "light" || stored === "dark") {
        setActiveTheme(stored);
      } else {
        setActiveTheme("system");
      }
    })();
  }, []);

  async function onFetchUpdateAsync() {
    try {
      const update = await Updates.checkForUpdateAsync();
      if (update.isAvailable) {
        await Updates.fetchUpdateAsync();
        await Updates.reloadAsync();
      } else {
        Alert.alert('Updates', 'No updates available', [{ text: 'Close', style: 'cancel' }]);
      }
    } catch (error) {
      Alert.alert('Updates', `Error fetching latest Expo update: ${error}`, [{ text: 'Close', style: 'cancel' }]);
    }
  }

  async function updateColorScheme(theme: "light" | "dark" | "system") {
    setActiveTheme(theme);
    if (theme === "system") {
      await AsyncStorage.removeItem("theme");
      setStorageTheme(null);
    } else {
      await AsyncStorage.setItem("theme", theme);
      setStorageTheme(theme);
    }
  }

  return (
    <AppView>
      <ScrollView contentContainerClassName='flex flex-col gap-8'>
        <Text className='color-primary text-2xl font-bold mb-4'>Settings</Text>
        <View className="flex flex-col justify-between gap-4">
          <Text className="color-primary text-base font-semibold">Color theme</Text>
          <View className="flex flex-row gap-3">
            <Button
              onPress={() => updateColorScheme("light")}
              className={`flex-1 py-3 border ${activeTheme === 'light' ? 'bg-muted border-primary border-2' : 'bg-muted/50 border-border opacity-70'}`}
            >
              <Text className="color-primary text-center font-medium">Light</Text>
            </Button>
            <Button
              onPress={() => updateColorScheme("dark")}
              className={`flex-1 py-3 border ${activeTheme === 'dark' ? 'bg-muted border-primary border-2' : 'bg-muted/50 border-border opacity-70'}`}
            >
              <Text className="color-primary text-center font-medium">Dark</Text>
            </Button>
            <Button
              onPress={() => updateColorScheme("system")}
              className={`flex-1 py-3 border ${activeTheme === 'system' ? 'bg-muted border-primary border-2' : 'bg-muted/50 border-border opacity-70'}`}
            >
              <Text className="color-primary text-center font-medium">System</Text>
            </Button>
          </View>
        </View>
        { Platform.OS !== 'web' &&
          <View className="flex flex-row gap-4 align-center justify-between mt-4">
            <View className="flex flex-column gap-1">
              <Text className="color-primary font-medium">App Version: {Application.nativeApplicationVersion}</Text>
              <Text className="color-primary/60 text-sm">Build: {Application.nativeBuildVersion}</Text>
            </View>
            <Button onPress={onFetchUpdateAsync} className="bg-muted border border-border px-4 py-2 flex-row items-center justify-center">
              <Text className="color-primary font-medium">Check for updates</Text>
            </Button>
          </View>
        }
      </ScrollView>
    </AppView>
  );
}
