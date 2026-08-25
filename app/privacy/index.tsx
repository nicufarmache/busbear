import * as Linking from 'expo-linking';
import { Text, View } from 'react-native';

export default function PrivacyPolicy() {
  Linking.openURL('https://busbear.app/privacy.html');

  return (
    <View className="flex-1 items-center justify-center p-4">
      <Text className="text-foreground">Redirecting to Privacy Policy page...</Text>
    </View>
  );
}