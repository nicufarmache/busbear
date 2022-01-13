import 'react-native-url-polyfill/auto';

import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Vbb from 'hafas-rest-api-client';
import * as Location from 'expo-location';

import Board from './components/board';
import Search from './components/search';
import { StoreProvider } from './utils/store-context';

const Stack = createNativeStackNavigator();

const apiEndpoint = 'https://v5-vbb.nicu.ro';

const vbb = Vbb(apiEndpoint, {
  userAgent: 'berlin-bus-display-dev',
})

const defaultStation = {
  id: '900000014104',
  name: 'Manteuffelstr./Köpenicker Str. (Location Error)'
};

export default function App() {
  const [locale, setLocale] = useState('en');
  const [departures, setDepartures] = useState({status: 'start', mesaage: 'Loading...'});


  const updateBoard = async () => {
    setDepartures({ status: 'loading', message: 'Updating Location...'});
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setDepartures({
          status: 'error',
          message: 'Location Error'
        });
        console.log('Location Error:', e);
        return;
      }
      let location = await Location.getCurrentPositionAsync({});
      setDepartures({ status: 'loading', message: 'Finding Stop...'});

      nearby = await vbb.nearby({latitude: location.coords.latitude, longitude: location.coords.longitude})
      const stationId = nearby[0]?.id || defaultStation.id

      setDepartures({ status: 'loading', message: 'Finding Trips...'});
      data = await vbb.departures(stationId, {duration: 180, linesOfStops: false, remarks: false})

      setDepartures({ status: 'done', data });
    } catch (e) {
      setDepartures({
        status: 'error',
      });
      console.log('Departures Error:', e);
    }
  }

  if (departures.status == 'start') {
    updateBoard();
  }

  return (
    <StoreProvider value={{ locale, departures, actions: {updateBoard} }}>
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Departures" component={Board} options={{headerShown: true}}/>
        <Stack.Screen name="Search" component={Search} options={{headerShown: true}}/>
      </Stack.Navigator>
    </NavigationContainer>
  </StoreProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
