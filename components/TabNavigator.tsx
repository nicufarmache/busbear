import { useAppColorScheme } from '@/hooks/useAppColorScheme';
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { BlurView } from 'expo-blur';
import { TabList, Tabs, TabSlot, TabTrigger } from 'expo-router/ui';
import { Pressable, StyleSheet, Text } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';

type TabButtonProps = {
  isFocused?: boolean;
  icon: React.ComponentProps<typeof MaterialIcons>['name'];
  label: string;
  onPress?: () => void;
  onLongPress?: () => void;
};

function TabButton({ isFocused, icon, label, onPress, onLongPress }: TabButtonProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    // eslint-disable-next-line react-hooks/immutability
    scale.value = withTiming(0.92, { duration: 60 });
  };

  const handlePressOut = () => {
    // eslint-disable-next-line react-hooks/immutability
    scale.value = withSpring(1, { damping: 14, stiffness: 350 });
  };

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <Animated.View
        style={animatedStyle}
        className={isFocused ? 
            "flex flex-col items-center justify-center gap-1 w-[80px] h-[56px] rounded-full border-primary/5 border border-solid bg-muted/60 backdrop-blur-sm"
          : "flex flex-col items-center justify-center gap-1 w-[80px] h-[56px] rounded-full border-primary/0 border border-solid"}
      >
        <MaterialIcons className={isFocused ? "text-primary" : "text-primary/50"} name={icon} size={24} />
        <Text className={isFocused ? "text-xs text-center text-primary" : "text-xs text-center text-primary/50"}>{label}</Text>
      </Animated.View>
    </Pressable>
  );
}

export function TabNavigator() {
  const { isDarkColorScheme } = useAppColorScheme();
  return (
    <Tabs style={{ flex: 1 }}>
      <TabSlot style={{ flex: 1 }} />
      <TabList
        className="flex flex-row justify-center gap-1 p-1 bg-background/30 border-primary/10 border border-solid rounded-full"
        style={{ position: 'absolute', bottom: 40, alignSelf: 'center', overflow: 'hidden' }}
      >
        <BlurView
          intensity={50}
          tint={isDarkColorScheme ? "dark" : "light"}
          style={StyleSheet.absoluteFill}
        />
        <TabTrigger name="index" href="/" asChild>
          <TabButton icon="home" label="Home" />
        </TabTrigger>
        <TabTrigger name="favorites" href="/favorites" asChild>
          <TabButton icon="star" label="Favorites" />
        </TabTrigger>
        <TabTrigger name="settings" href="/settings" asChild>
          <TabButton icon="settings" label="Settings" />
        </TabTrigger>
        <TabTrigger name="search" href="/search" asChild>
          <TabButton icon="search" label="Search" />
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}