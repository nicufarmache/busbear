import { Pressable, Text, View } from "react-native";
import { Link } from "expo-router";
import { useColorScheme } from "@/hooks/useColorScheme";
import { AppView } from "@/components/AppView";
import { Button } from "@/components/basic/Button";

export default function MenuScreen() {
  const { setColorScheme } = useColorScheme();
  return (
    <AppView>
      <Link asChild className="color-primary mr-auto mb-16" href="/find-closest">
        <Button className="bg-green-400"><Text>Find closest Stop</Text></Button>
      </Link>
      <Link asChild className="color-primary mr-auto" href="/stop/900100003">
        <Button className="bg-teal-400"><Text>Alexanderplatz</Text></Button>
      </Link>
      <Link asChild className="color-primary mr-auto" href="/stop/900017101">
        <Button className="bg-teal-400"><Text>Mehringdamm</Text></Button>
      </Link>
      <Link asChild className="color-primary mr-auto" href="/stop/900013102">
        <Button className="bg-teal-400"><Text>Kotti</Text></Button>
      </Link>
      <Link asChild className="color-primary mr-auto" href="/stop/900120005">
        <Button className="bg-teal-400"><Text>Ostbahnhof</Text></Button>
      </Link>
      <Link asChild className="color-primary mr-auto mb-16" href="/stop/900120003">
        <Button className="bg-teal-400"><Text>Ostkreutz</Text></Button>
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
