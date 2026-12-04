import { useAppColorScheme } from '@/hooks/useAppColorScheme';
import { useTranslation } from '@/contexts/I18n';
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { BlurView } from 'expo-blur';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { TabList, Tabs, TabSlot, TabTrigger } from 'expo-router/ui';
import { Pressable, StyleSheet, Text } from 'react-native';

type TabButtonProps = {
  isFocused?: boolean;
  icon: React.ComponentProps<typeof MaterialIcons>['name'];
  label: string;
  isDark?: boolean;
  onPress?: (e?: any) => void;
  onLongPress?: () => void;
  customOnPress?: () => void;
};

function TabButton({ isFocused, icon, label, isDark, onPress, onLongPress, customOnPress }: TabButtonProps) {
  const activeColor = isDark ? '#fafafa' : '#09090b';
  const inactiveColor = isDark ? 'rgba(250, 250, 250, 0.5)' : 'rgba(9, 9, 11, 0.5)';
  const iconColor = isFocused ? activeColor : inactiveColor;

  return (
    <Pressable
      onPress={(e) => {
        onPress?.(e);
        if (customOnPress) {
          customOnPress();
        }
      }}
      onLongPress={onLongPress}
      style={{ borderRadius: 9999 }}
      className={`flex flex-col items-center justify-center gap-1 w-[80px] h-[56px] rounded-full active:opacity-60 ${
        isFocused
          ? 'border-primary/10 border border-solid bg-muted/60'
          : 'border-transparent border border-solid'
      }`}
    >
      <MaterialIcons color={iconColor} name={icon} size={24} />
      <Text className={isFocused ? "text-xs text-center color-primary font-medium" : "text-xs text-center color-primary/50"}>{label}</Text>
    </Pressable>
  );
}

export function TabNavigator() {
  const { isDarkColorScheme } = useAppColorScheme();
  const { t } = useTranslation();
  const router = useRouter();
  const queryClient = useQueryClient();

  const onHomePress = () => {
    queryClient.resetQueries({ queryKey: ['location'] });
    queryClient.resetQueries({ queryKey: ['fast-start'] });
    queryClient.resetQueries({ queryKey: ['stops'] });
    queryClient.resetQueries({ queryKey: ['departures'] });
    router.replace('/find-closest');
  };

  return (
    <Tabs style={{ flex: 1 }}>
      <TabSlot style={{ flex: 1 }} />
      <TabList
        style={{
          position: 'absolute',
          bottom: 40,
          alignSelf: 'center',
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 4,
          padding: 4,
          borderRadius: 9999,
          borderWidth: 1,
          borderColor: isDarkColorScheme ? 'rgba(250, 250, 250, 0.1)' : 'rgba(9, 9, 11, 0.1)',
          overflow: 'hidden',
          backgroundColor: isDarkColorScheme ? 'rgba(20, 20, 24, 0.88)' : 'rgba(255, 255, 255, 0.88)',
        }}
      >
        <BlurView
          intensity={80}
          tint={isDarkColorScheme ? "dark" : "light"}
          pointerEvents="none"
          style={[StyleSheet.absoluteFill, { borderRadius: 9999 }]}
        />
        <TabTrigger name="index" href="/find-closest" asChild>
          <TabButton
            isDark={isDarkColorScheme}
            icon="home"
            label={t('common.tabs.home')}
            customOnPress={onHomePress}
          />
        </TabTrigger>
        <TabTrigger name="favorites" href="/favorites" asChild>
          <TabButton isDark={isDarkColorScheme} icon="star" label={t('common.tabs.favorites')} />
        </TabTrigger>
        <TabTrigger name="settings" href="/settings" asChild>
          <TabButton isDark={isDarkColorScheme} icon="settings" label={t('common.tabs.settings')} />
        </TabTrigger>
        <TabTrigger name="search" href="/search" asChild>
          <TabButton isDark={isDarkColorScheme} icon="search" label={t('common.tabs.search')} />
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}