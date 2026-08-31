import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function AppView(props: { children: React.ReactNode }) {
  const insets = useSafeAreaInsets();
  const sidePadding = 10;
  const topPadding = 12;

  return (
    <View 
      className='bg-background flex flex-col flex-grow h-full gap-2'
      style={{ 
        paddingLeft: insets.left + sidePadding,
        paddingRight: insets.right + sidePadding,
        paddingTop: insets.top + topPadding,
        paddingBottom: 300,
      }}
    >
      {props.children}
    </View>
  );
}
