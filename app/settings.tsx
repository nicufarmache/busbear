import { AppView } from "@/components/AppView";
import { Button } from "@/components/basic/Button";
import { useAppColorScheme } from "@/hooks/useAppColorScheme";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Application from 'expo-application';
import * as Updates from 'expo-updates';
import { Alert, Platform, ScrollView, Text, View, useColorScheme } from "react-native";

export default function SettingsScreen() {
  const { setColorScheme } = useAppColorScheme();
  const systemColorScheme = useColorScheme();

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
    if (theme === "system") {
      AsyncStorage.removeItem("theme");
      console.log('updateColorScheme: system:', systemColorScheme)
      setColorScheme(systemColorScheme ?? 'light');
      return;
    } else {
      AsyncStorage.setItem("theme", theme);
      setColorScheme(theme)
    }
  }

  return (
    <AppView>
      <ScrollView contentContainerClassName='flex flex-col gap-8'>
        <Text className='color-primary text-2xl font-bold mb-4'>Settings</Text>
        <View className="flex flex-col justify-between gap-4">
          <Text className="color-primary">Color theme</Text>
          <View className="flex flex-row gap-4">
            <Button
              onPress={() => updateColorScheme("light")}
              className="bg-gray-100 flex-1"
            >
              <Text className="color-gray-800 text-center">Light</Text>
            </Button>
            <Button
              onPress={() => updateColorScheme("dark")}
              className="bg-gray-800 flex-1"
            >
              <Text className="color-gray-100 text-center">Dark</Text>
            </Button>
            <Button
              onPress={() => updateColorScheme("system")}
              className="bg-gray-500 flex-1"
            >
              <Text className="color-gray-100 text-center">System</Text>
            </Button>
          </View>
          
        </View>
        { Platform.OS !== 'web' &&
          <View className="flex flex-row gap-4 align-center justify-between">
            <View className="flex flex-column gap-0">
              <Text className="color-primary">App Version: {Application.nativeApplicationVersion}</Text>
              <Text className="color-primary">Build: {Application.nativeBuildVersion}</Text>
            </View>
            <Button onPress={onFetchUpdateAsync} className="color-primary  bg-green-400"><Text>Check for updates</Text></Button>
          </View>
        }
      </ScrollView>
    </AppView>
  );
}
