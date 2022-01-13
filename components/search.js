import { StatusBar } from 'expo-status-bar';
import React, { useContext } from 'react';
import { StyleSheet, View } from 'react-native';

import StoreContext from '../utils/store-context';
import Button from '../components/button';
import colors from '../styles/colors';

export default function Search({navigation}) {
  const store = useContext(StoreContext);

  const onBack = async () => {
    navigation.goBack();
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });

  return (
    <View style={styles.container}>
      <Button title={'Back'} onPress={onBack} />
      <StatusBar style="auto" />
    </View>
  );
}