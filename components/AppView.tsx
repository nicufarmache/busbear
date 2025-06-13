import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function AppView(props: { children: React.ReactNode }) {
  const insets = useSafeAreaInsets();

  return (
    <View className='flex flex-col h-full' style={{ paddingBottom: insets.bottom }}>
      {props.children}
    </View>
  );
}
