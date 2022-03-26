import { Appearance, Platform, PlatformColor } from "react-native";

const getColors = () => {

  let theme = {}

  if (Platform.OS === 'ios') {
    theme = {
      background: PlatformColor('systemBackground'),
      text: PlatformColor('label'),
      hint: PlatformColor('placeholderText'),
      accent: PlatformColor('tertiaryLabel'),
      cardBackground: PlatformColor('secondarySystemBackground'),
      cardBackgroundHint: PlatformColor('secondarySystemBackground'),
      altText: PlatformColor('secondaryLabel'),
      altText: PlatformColor('secondaryLabel'),
      button: PlatformColor('systemBlue'),
      buttonText: PlatformColor('lightText'),
      altButton: PlatformColor('systemYellow'),
      altButtonText: PlatformColor('darkText'),
    }
  } else if (Platform.OS === 'android') {

    const colorScheme = Appearance.getColorScheme();

    if (colorScheme === 'dark') {
      theme = {
        background: '#000',
        text: '#fff',
        hint: '#777',
        accent: '#FF6800',
        cardBackground: '#232020',
        cardBackgroundHint: '#4d4646',
        altText: '#a99',
        button: '#f90',
        buttonText: '#000',
        altButton: '#FFF',
        altButtonText: '#000',
      }
    } else {
      theme = {
        background: '#fff',
        text: '#000',
        hint: '#777',
        accent: '#FF6800',
        cardBackground: '#ddd',
        cardBackgroundHint: '#e3cec3',
        altText: '#555',
        button: '#f90',
        buttonText: '#FFF',
        altButton: '#FFF',
        altButtonText: '#000',
      }
    }
  }

  return theme;
}

export default getColors