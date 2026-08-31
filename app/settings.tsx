import { AppView } from "@/components/AppView";
import { Button } from "@/components/basic/Button";
import { useTranslation } from "@/contexts/I18n";
import { useAppColorScheme } from "@/hooks/useAppColorScheme";
import { AppLanguage, LANGUAGE_OPTIONS } from "@/lib/i18n";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Application from 'expo-application';
import * as Updates from 'expo-updates';
import { useEffect, useState } from "react";
import { Alert, Platform, ScrollView, Text, View } from "react-native";

export default function SettingsScreen() {
  const { setStorageTheme } = useAppColorScheme();
  const { language, setLanguage, t } = useTranslation();
  const [activeTheme, setActiveTheme] = useState<"light" | "dark" | "system">("system");

  useEffect(() => {
    (async () => {
      const stored = await AsyncStorage.getItem("theme");
      if (stored === "light" || stored === "dark") {
        setActiveTheme(stored);
      } else {
        setActiveTheme("system");
      }
    })();
  }, []);

  async function onFetchUpdateAsync() {
    try {
      const update = await Updates.checkForUpdateAsync();
      if (update.isAvailable) {
        await Updates.fetchUpdateAsync();
        await Updates.reloadAsync();
      } else {
        Alert.alert(t('settings.updates.title'), t('settings.updates.noUpdates'), [{ text: t('settings.updates.close'), style: 'cancel' }]);
      }
    } catch (error) {
      Alert.alert(t('settings.updates.title'), t('settings.updates.error', { error: String(error) }), [{ text: t('settings.updates.close'), style: 'cancel' }]);
    }
  }

  async function updateColorScheme(theme: "light" | "dark" | "system") {
    setActiveTheme(theme);
    if (theme === "system") {
      await AsyncStorage.removeItem("theme");
      setStorageTheme(null);
    } else {
      await AsyncStorage.setItem("theme", theme);
      setStorageTheme(theme);
    }
  }

  return (
    <AppView>
      <ScrollView contentContainerClassName='flex flex-col gap-8 pb-32'>
        <Text className='color-primary text-2xl font-bold mb-4'>{t('settings.title')}</Text>
        
        {/* Language Selection */}
        <View className="flex flex-col justify-between gap-4">
          <Text className="color-primary text-base font-semibold">{t('settings.language.title')}</Text>
          <View className="flex flex-row flex-wrap gap-2.5">
            {LANGUAGE_OPTIONS.map((opt) => {
              const isSelected = language === opt.code;
              return (
                <Button
                  key={opt.code}
                  onPress={() => setLanguage(opt.code)}
                  className={`px-4 py-3 border rounded-xl ${
                    isSelected
                      ? 'bg-muted border-primary border-2'
                      : 'bg-muted/50 border-border opacity-75'
                  }`}
                >
                  <Text className={`color-primary text-center font-medium ${isSelected ? 'font-bold' : ''}`}>
                    {opt.code === 'system' ? t('settings.language.system') : opt.nativeName}
                  </Text>
                </Button>
              );
            })}
          </View>
        </View>

        {/* Color Theme */}
        <View className="flex flex-col justify-between gap-4">
          <Text className="color-primary text-base font-semibold">{t('settings.theme.title')}</Text>
          <View className="flex flex-row gap-3">
            <Button
              onPress={() => updateColorScheme("light")}
              className={`flex-1 py-3 border ${activeTheme === 'light' ? 'bg-muted border-primary border-2' : 'bg-muted/50 border-border opacity-70'}`}
            >
              <Text className="color-primary text-center font-medium">{t('settings.theme.light')}</Text>
            </Button>
            <Button
              onPress={() => updateColorScheme("dark")}
              className={`flex-1 py-3 border ${activeTheme === 'dark' ? 'bg-muted border-primary border-2' : 'bg-muted/50 border-border opacity-70'}`}
            >
              <Text className="color-primary text-center font-medium">{t('settings.theme.dark')}</Text>
            </Button>
            <Button
              onPress={() => updateColorScheme("system")}
              className={`flex-1 py-3 border ${activeTheme === 'system' ? 'bg-muted border-primary border-2' : 'bg-muted/50 border-border opacity-70'}`}
            >
              <Text className="color-primary text-center font-medium">{t('settings.theme.system')}</Text>
            </Button>
          </View>
        </View>

        { Platform.OS !== 'web' &&
          <View className="flex flex-row gap-4 align-center justify-between mt-4">
            <View className="flex flex-column gap-1">
              <Text className="color-primary font-medium">{t('settings.about.version', { version: Application.nativeApplicationVersion ?? '' })}</Text>
              <Text className="color-primary/60 text-sm">{t('settings.about.build', { build: Application.nativeBuildVersion ?? '' })}</Text>
            </View>
            <Button onPress={onFetchUpdateAsync} className="bg-muted border border-border px-4 py-2 flex-row items-center justify-center">
              <Text className="color-primary font-medium">{t('settings.updates.check')}</Text>
            </Button>
          </View>
        }
      </ScrollView>
    </AppView>
  );
}
