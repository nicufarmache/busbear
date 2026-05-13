import * as Linking from 'expo-linking';
import { Text, View } from 'react-native';

export default function PrivacyPolicy() {

  Linking.openURL('https://btb.nicu.ro/privacy.html')

  return (
    <View>
      <Text>Redirecting to Privacy Policy page...</Text>
    </View>
  )
}