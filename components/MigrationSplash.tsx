import { Button } from '@/components/basic/Button';
import { useAppColorScheme } from '@/hooks/useAppColorScheme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Image } from 'expo-image';
import React from 'react';
import { Modal, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface MigrationSplashProps {
  visible: boolean;
  onClose: () => void;
  favoritesCount?: number;
}

export function MigrationSplash({ visible, onClose, favoritesCount = 0 }: MigrationSplashProps) {
  const insets = useSafeAreaInsets();
  const { isDarkColorScheme } = useAppColorScheme();

  if (!visible) return null;

  return (
    <Modal
      animationType="fade"
      visible={visible}
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View
        className="flex-1 bg-background justify-between"
        style={{
          paddingTop: insets.top + 24,
          paddingBottom: Math.max(insets.bottom, 24) + 16,
          paddingLeft: insets.left + 20,
          paddingRight: insets.right + 20,
        }}
      >
        <ScrollView
          contentContainerClassName="flex-grow flex flex-col justify-center items-center py-6 gap-6"
          showsVerticalScrollIndicator={false}
        >
          {/* Official BusBear Logo */}
          <View className="w-28 h-28 rounded-3xl overflow-hidden shadow-md items-center justify-center">
            <Image
              source={isDarkColorScheme ? require('@/assets/images/icon-dark.png') : require('@/assets/images/icon.png')}
              style={{ width: 112, height: 112 }}
              contentFit="cover"
              accessibilityLabel="BusBear Logo"
            />
          </View>

          {/* Friendly Title & Subtitle */}
          <View className="items-center gap-2">
            <Text className="color-primary text-3xl font-bold text-center">
              Welcome to BusBear
            </Text>
            <Text className="color-primary opacity-70 text-base text-center max-w-xs">
              Berlin Transit Board has a fresh new look and a friendly new name.
            </Text>
          </View>

          {/* Favorites Status Card */}
          <View className="bg-muted w-full max-w-md rounded-xl p-4 flex flex-row items-center gap-3">
            <MaterialIcons
              name="check-circle"
              size={24}
              color={isDarkColorScheme ? '#34d399' : '#059669'}
            />
            <View className="flex-1">
              <Text className="color-primary font-bold text-base">
                Your favorites are right here
              </Text>
              <Text className="color-primary opacity-70 text-sm mt-0.5">
                {favoritesCount > 0
                  ? `We brought along ${favoritesCount} of your saved ${favoritesCount === 1 ? 'stop' : 'stops'}.`
                  : 'All your saved stops and preferences are ready.'}
              </Text>
            </View>
          </View>

          {/* Home Screen Tip Card */}
          <View className="bg-muted w-full max-w-md rounded-xl p-4 flex flex-col gap-2">
            <View className="flex flex-row items-center gap-2">
              <MaterialIcons
                name="phone-iphone"
                size={20}
                color={isDarkColorScheme ? '#f8fafc' : '#0f172a'}
              />
              <Text className="color-primary font-bold text-base">
                Saved on your phone?
              </Text>
            </View>
            <Text className="color-primary opacity-70 text-sm leading-relaxed">
              If you had the old app on your home screen, you can add this new version anytime to get the new app icon.
            </Text>
          </View>
        </ScrollView>

        {/* Action Button */}
        <View className="w-full max-w-md mx-auto pt-2">
          <Button
            onPress={onClose}
            className="bg-amber-400 active:bg-amber-500 p-4 rounded-xl flex-row justify-center items-center"
          >
            <Text className="text-gray-900 font-bold text-lg text-center">
              Start Exploring
            </Text>
          </Button>
        </View>
      </View>
    </Modal>
  );
}
