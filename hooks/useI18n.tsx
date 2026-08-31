import { AppLanguage, getDeviceLanguage, SupportedLanguage, translate } from '@/lib/i18n';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'app_language';

export function useI18n() {
  const [language, setLanguageState] = useState<AppLanguage>('system');
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored && (['en', 'de', 'it', 'fr', 'es', 'pl', 'ro', 'tr', 'system'] as string[]).includes(stored)) {
          setLanguageState(stored as AppLanguage);
        }
      } catch {
        // Fallback to system default
      } finally {
        setIsHydrated(true);
      }
    })();
  }, []);

  const activeLanguage: SupportedLanguage = useMemo(() => {
    if (language === 'system') {
      return getDeviceLanguage();
    }
    return language;
  }, [language]);

  const setLanguage = useCallback(async (newLanguage: AppLanguage) => {
    setLanguageState(newLanguage);
    try {
      if (newLanguage === 'system') {
        await AsyncStorage.removeItem(STORAGE_KEY);
      } else {
        await AsyncStorage.setItem(STORAGE_KEY, newLanguage);
      }
    } catch {
      // Storage error ignored
    }
  }, []);

  const t = useCallback(
    (key: string, params?: Record<string, string | number>) => {
      return translate(activeLanguage, key, params);
    },
    [activeLanguage]
  );

  return {
    language,
    activeLanguage,
    setLanguage,
    t,
    isHydrated,
  };
}
