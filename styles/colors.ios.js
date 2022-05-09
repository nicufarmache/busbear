import { PlatformColor } from "react-native";

const getColors = () => {
  return {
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
}

export default getColors