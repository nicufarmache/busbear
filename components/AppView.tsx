import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function AppView(props: { children: React.ReactNode }) {
  const insets = useSafeAreaInsets();

  return (
    <View className='flex flex-col flex-grow h-full m-4' style={{ 
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
    }}>
      {props.children}
    </View>
  );
}
