import { Pressable, Text, View, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Link } from "expo-router";
import * as Updates from 'expo-updates';
import { useColorScheme } from "@/hooks/useColorScheme";
import { Button } from "@/components/basic/Button";

export default function MenuScreen() {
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
    <View className="shadow-2xl flex-1 flex-column content-start items-start gap-4 m-4">
      <Link asChild replace className="color-primary" href="/find-closest">
        <Button className="bg-green-400"><Text>Find closest Stop</Text></Button>
      </Link>
      <Link asChild replace className="color-primary mb-16" href="/search">
        <Button className="bg-green-400"><Text>Search</Text></Button>
      </Link>
      <Link asChild replace className="color-primary" href="/stop/900100003">
        <Button className="bg-teal-400"><Text>Alexanderplatz</Text></Button>
      </Link>
      <Link asChild replace className="color-primary" href="/stop/900017101">
        <Button className="bg-teal-400"><Text>Mehringdamm</Text></Button>
      </Link>
      <Link asChild replace className="color-primary" href="/stop/900013102">
        <Button className="bg-teal-400"><Text>Kotti</Text></Button>
      </Link>
      <Link asChild replace className="color-primary" href="/stop/900120005">
        <Button className="bg-teal-400"><Text>Ostbahnhof</Text></Button>
      </Link>
      <Link asChild replace className="color-primary" href="/stop/900120003">
        <Button className="bg-teal-400"><Text>Ostkreutz</Text></Button>
      </Link>
      <Link asChild replace className="color-primary mb-16" href="/stop/900014106">
        <Button className="bg-teal-400"><Text>Lausitzer Platz</Text></Button>
      </Link>
      <View className="flex flex-column gap-4">
        <Button
          onPress={() => updateColorScheme("light")}
          className="bg-green-100 mr-auto"
        >
          <Text className="color-green-800">Light mode</Text>
        </Button>
        <Button
          onPress={() => updateColorScheme("dark")}
          className="bg-green-800 mr-auto"
        >
          <Text className="color-green-100">Dark mode</Text>
        </Button>
      </View>
      <Button onPress={onFetchUpdateAsync} className="color-primary mb-16 bg-green-400"><Text>Check for updates</Text></Button>
    </View>
  );
}
