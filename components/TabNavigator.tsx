import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { TabList, Tabs, TabSlot, TabTrigger } from 'expo-router/ui';
import { Pressable, Text } from 'react-native';

type TabButtonProps = {
  isFocused?: boolean;
  icon: React.ComponentProps<typeof MaterialIcons>['name'];
  label: string;
  onPress?: () => void;
  onLongPress?: () => void;
};

function TabButton({ isFocused, icon, label, onPress, onLongPress }: TabButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      className={isFocused ? 
          "flex flex-col items-center justify-center gap-1 w-[80px] h-[56px] rounded-full border-primary/5 border border-solid bg-muted/60 backdrop-blur-sm"
        : "flex flex-col items-center justify-center gap-1 w-[80px] h-[56px] rounded-full border-primary/0 border border-solid"}
    >
      <MaterialIcons className={isFocused ? "text-primary" : "text-primary/50"} name={icon} size={24} />
      <Text className={isFocused ? "text-xs text-center text-primary" : "text-xs text-center text-primary/50"}>{label}</Text>
    </Pressable>
  );
}

export function TabNavigator() {
  return (
    <Tabs style={{ flex: 1 }}>
      <TabSlot style={{ flex: 1 }} />
      <TabList className="flex flex-row justify-center gap-1 p-1 left-1/2 -translate-x-1/2 bg-background/50 backdrop-blur-md border-primary/10 border border-solid rounded-full"
        style={{ position: 'absolute', bottom: 40}}
      >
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