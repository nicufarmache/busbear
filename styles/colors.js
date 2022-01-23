import { Appearance, Platform, PlatformColor } from "react-native";

const getColors = () => {

  let theme = {}

  if (Platform.OS === 'ios') {
    theme = {
      background: PlatformColor('systemBackground'),
      text: PlatformColor('label'),
      hint: PlatformColor('placeholderText'),
      accent: PlatformColor('tertiaryLabel'),
      altBackground: PlatformColor('secondarySystemBackground'),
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
        altBackground: '#321',
        altText: '#fda',
        button: '#89F',
        buttonText: '#FFF',
        altButton: '#FFF',
        altButtonText: '#000',
      }
    } else {
      theme = {
        background: '#fff',
        text: '#000',
        hint: '#777',
        accent: '#FF6800',
        altBackground: '#fda',
        altText: '#000',
        button: '#89F',
        buttonText: '#FFF',
        altButton: '#FFF',
        altButtonText: '#000',
      }
    }
  }

  return theme;
}

export default getColors