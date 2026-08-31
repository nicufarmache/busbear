import { de } from './locales/de';
import { en } from './locales/en';
import { es } from './locales/es';
import { fr } from './locales/fr';
import { it } from './locales/it';
import { pl } from './locales/pl';
import { ro } from './locales/ro';
import { tr } from './locales/tr';
import { LanguageOption, SupportedLanguage, TranslationSchema } from './types';

export * from './types';

export const LOCALES: Record<SupportedLanguage, TranslationSchema> = {
  en,
  de,
  it,
  fr,
  es,
  pl,
  ro,
  tr,
};

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'system', name: 'System Default', nativeName: 'System' },
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski' },
  { code: 'ro', name: 'Romanian', nativeName: 'Română' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe' },
];

export function getDeviceLanguage(): SupportedLanguage {
  try {
    const locale = typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().locale : 'en';
    const langCode = locale.split(/[-_]/)[0]?.toLowerCase() as SupportedLanguage;
    if (langCode in LOCALES) {
      return langCode;
    }
  } catch {
    // Fallback to English
  }
  return 'en';
}

export function translate(
  lang: SupportedLanguage,
  key: string,
  params?: Record<string, string | number>
): string {
  const dictionary = LOCALES[lang] ?? LOCALES.en;
  const parts = key.split('.');
  let current: any = dictionary;

  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = current[part];
    } else {
      // Fallback to English
      current = undefined;
      break;
    }
  }

  if (typeof current !== 'string') {
    let fallback: any = LOCALES.en;
    for (const part of parts) {
      if (fallback && typeof fallback === 'object' && part in fallback) {
        fallback = fallback[part];
      } else {
        return key;
      }
    }
    current = fallback;
  }

  if (typeof current !== 'string') {
    return key;
  }

  if (!params) return current;

  return current.replace(/\{\{(\w+)\}\}/g, (_, varName) => {
    return varName in params ? String(params[varName]) : `{{${varName}}}`;
  });
}
