import { View } from "react-native";

export function AppView(props: { children: React.ReactNode }) {
  return (
    <View className="flex-1 flex-column content-start gap-4 m-4">
      {props.children}
    </View>
  );
}
