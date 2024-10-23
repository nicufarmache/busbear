import { Pressable, Text, View } from "react-native";
import { Link } from "expo-router";
import { useColorScheme } from "@/hooks/useColorScheme";
import { AppView } from "@/components/AppView";
import { Button } from "@/components/basic/Button";

export default function MenuScreen() {
  const { setColorScheme } = useColorScheme();
  return (
    <AppView>
      <Link asChild className="color-primary mr-auto" href="/find-closest">
        <Button>
          <Text>Find closest Stop</Text>
        </Button>
      </Link>
      <View className="flex flex-column gap-4">
        <Button
          onPress={() => setColorScheme("light")}
          className="bg-green-100 mr-auto"
        >
          <Text className="color-green-800">Light mode</Text>
        </Button>
        <Button
          onPress={() => setColorScheme("dark")}
          className="bg-green-800 mr-auto"
        >
          <Text className="color-green-100">Dark mode</Text>
        </Button>
      </View>
    </AppView>
  );
}
