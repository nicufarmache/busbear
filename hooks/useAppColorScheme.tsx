import { useColorScheme as useNativewindColorScheme } from 'nativewind';

export function useAppColorScheme() {
  const { colorScheme, setColorScheme, toggleColorScheme } =
    useNativewindColorScheme();
  console.log('useColorScheme: colorScheme', colorScheme)
  return {
    colorScheme: colorScheme ?? 'dark',
    isDarkColorScheme: (colorScheme ?? 'dark') === 'dark',
    setColorScheme,
    toggleColorScheme,
  };
}