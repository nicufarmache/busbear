import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { TabList, Tabs, TabSlot, TabTrigger } from 'expo-router/ui';
import { Pressable, StyleSheet, Text } from 'react-native';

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
    <Tabs>
      <TabSlot />
      <TabList className="flex flex-row justify-center gap-1 p-1 fixed bottom-8 left-1/2 -translate-x-1/2 bg-background/50 backdrop-blur-md border-primary/10 border border-solid rounded-full">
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

const styles = StyleSheet.create({
  tabList: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    padding: 4,
    position: 'fixed',
    bottom: 20,
    left: '50%',
    backgroundColor: 'hsl(var(--background) / 40%)',
    backdropFilter: 'blur(4px)',
    borderColor: 'hsl(var(--background))',
    borderWidth: 2,
    borderRadius: 100,
    transform: 'translate(-50%, 0)',
  },
  tab: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    gap: 2,
    height: 50,
    width: 70,
    borderRadius: 100,
    borderColor: 'rgba(255, 255, 255, 0)',
    borderWidth: 1,
  },
  tabActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderColor: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(2px)',
  },
  icon: {
    color: 'hsl(var(--primary) / 50%)',
  },
  iconActive: {
    color: 'hsl(var(--primary))',
  },
});
