import { AppView } from "@/components/AppView";
import { Button } from "@/components/basic/Button";
import { useColorScheme } from "@/hooks/useColorScheme";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Application from 'expo-application';
import * as Updates from 'expo-updates';
import { Alert, Platform, ScrollView, Text, View } from "react-native";

export default function SettingsScreen() {
  const { setColorScheme } = useColorScheme();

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

  async function updateColorScheme(theme: "light" | "dark") {
    AsyncStorage.setItem("theme", theme);
    setColorScheme(theme)
  }

  return (
    <AppView>
      <ScrollView contentContainerClassName='flex flex-col gap-16 p-4'>
        <View className="flex flex-row justify-between gap-4">
          <Button
            onPress={() => updateColorScheme("light")}
            className="bg-green-100 flex-1"
          >
            <Text className="color-green-800 text-center">Light mode</Text>
          </Button>
          <Button
            onPress={() => updateColorScheme("dark")}
            className="bg-green-800 flex-1"
          >
            <Text className="color-green-100 text-center">Dark mode</Text>
          </Button>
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
