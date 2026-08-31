import { useI18n } from '@/hooks/useI18n';
import React, { createContext, useContext } from 'react';

export type I18nContextType = ReturnType<typeof useI18n>;

export const I18nContext = createContext<I18nContextType>({
  language: 'system',
  activeLanguage: 'en',
  setLanguage: async () => {},
  t: (key: string) => key,
  isHydrated: false,
});

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const i18n = useI18n();
  return <I18nContext.Provider value={i18n}>{children}</I18nContext.Provider>;
}

export function useTranslation() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useTranslation must be used within an I18nProvider');
  }
  return context;
}
