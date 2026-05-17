import { LayoutChangeEvent, RefreshControlProps, ScrollView, View, } from 'react-native';
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function ScrollAppView(props: { 
  children: React.ReactNode, 
  header?: React.ReactNode,
  scrolViewRef?: React.RefObject<ScrollView | null>,
  onLayout?: (e: LayoutChangeEvent) => void,
  refreshControl?: React.ReactElement<RefreshControlProps, string | React.JSXElementConstructor<any>> | undefined 
}) {
  const insets = useSafeAreaInsets();
  const sidePadding = 10;
  const bottomPadding = 100;

  const hasHeader = !!props.header;

  return (
    <View className='flex flex-col flex-grow h-full gap-2'>
      {hasHeader && 
        <View 
          style={{
            paddingTop: insets.top,
            paddingLeft: insets.left + sidePadding,
            paddingRight: insets.right + sidePadding,
          }} 
          className='flex flex-col gap-2'
        >
          {props.header}
        </View>
      }
      <ScrollView 
        contentContainerStyle={{ 
          paddingTop: hasHeader ? 0 : insets.top,
          paddingLeft: insets.left + sidePadding,
          paddingRight: insets.right + sidePadding,
          paddingBottom: insets.bottom + bottomPadding,
        }}
        ref={props.scrolViewRef}
        refreshControl={props.refreshControl}
        onLayout={props.onLayout}
        contentContainerClassName='flex flex-col gap-2' 
      >
        {props.children}
      </ScrollView>
    </View>
  );
}
