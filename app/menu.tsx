import { AppView } from "@/components/AppView";
import { Button } from "@/components/basic/Button";
import { SearchRestult } from '@/components/SearchResult';
import { FavoritesContext } from '@/contexts/Favorites';
import { useColorScheme } from "@/hooks/useColorScheme";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Application from 'expo-application';
import { Link } from "expo-router";
import * as Updates from 'expo-updates';
import { useContext } from "react";
import { Alert, Platform, ScrollView, Text, View } from "react-native";

export default function MenuScreen() {
  const { setColorScheme } = useColorScheme();
  const { favorites } = useContext(FavoritesContext);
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

  console.log("favorites:", favorites);

  return (
    <AppView>
      <ScrollView contentContainerClassName='flex flex-col gap-16 p-4'>
        <View className='flex flex-col gap-2 min-h-96'>
          {favorites?.map(({ name, stopId }: { name: string, stopId: string }) =>
            <SearchRestult key={stopId} name={name} stopId={stopId} replaceRoute={true} />
          )}
          <View className="flex flex-row justify-end gap-4 mt-2">
            <Link asChild href="/search">
              <Button className="bg-muted overflow-hidden relative color-primary p-3 gap-3 flex-row justify-center items-center">
                <Text className='color-primary text-xl'>{favorites?.length ? 'Add more favorites' : 'Add favorites'}</Text>
                <Text className='color-primary text-xl'><MaterialIcons name="add" size={24} /></Text>
              </Button>
            </Link>
          </View>
        </View>
        <View className="flex flex-row justify-end gap-4">

        </View>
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
