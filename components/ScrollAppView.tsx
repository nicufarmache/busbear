import { LayoutChangeEvent, RefreshControlProps, ScrollView, View, } from 'react-native';
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function ScrollAppView(props: { 
  children: React.ReactNode, 
  header?: React.ReactNode,
  scrolViewRef?: React.RefObject<ScrollView | null>,
  onLayout?: (e: LayoutChangeEvent) => void,
  refreshControl?: React.ReactElement<RefreshControlProps, string | React.JSXElementConstructor<any>> | undefined 
}) {
  const { children, header, onLayout, refreshControl, scrolViewRef } = props;
  const insets = useSafeAreaInsets();
  const sidePadding = 10;
  const topPadding = 12;
  const bottomPadding = 100;

  const hasHeader = !!header;

  return (
    <View className='flex flex-col flex-grow h-full gap-2 bg-background'>
      {hasHeader && 
        <View 
          style={{
            paddingTop: insets.top + topPadding,
            paddingLeft: insets.left + sidePadding,
            paddingRight: insets.right + sidePadding,
          }} 
          className='flex flex-col gap-2'
        >
          {header}
        </View>
      }
      <ScrollView 
        contentContainerStyle={{ 
          paddingTop: hasHeader ? 0 : insets.top + topPadding,
          paddingLeft: insets.left + sidePadding,
          paddingRight: insets.right + sidePadding,
          paddingBottom: insets.bottom + bottomPadding,
        }}
        ref={scrolViewRef}
        refreshControl={refreshControl}
        onLayout={onLayout}
        contentContainerClassName='flex flex-col gap-2' 
      >
        {children}
      </ScrollView>
    </View>
  );
}
