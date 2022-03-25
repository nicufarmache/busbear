import 'react-native-url-polyfill/auto';

import React, { useState, useEffect } from 'react';
import { StyleSheet, useColorScheme} from 'react-native';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Vbb from 'hafas-rest-api-client';
import * as Location from 'expo-location';

import Board from './components/board';
import Search from './components/search';
import { StoreProvider } from './utils/store-context';
import getColors from './styles/colors';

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
  const [forceStation, setForceStation] = useState(null);
  const [station, setStation] = useState(null);
  const [location, setLocation] = useState(null);

  const updateBoard = async () => {
    console.log(`updateBoard called`);
    setDepartures({ status: 'loading', message: 'Updating Location...'});
    try {
      let stationId = null;

      if (forceStation == null){
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setDepartures({
            status: 'error',
            message: 'Location Error'
          });
          console.log('Location Error:', e);
          return;
        }
        let deviceLocation = await Location.getCurrentPositionAsync({});
        console.log(`Location Set`);
        setLocation(deviceLocation);
        setDepartures({ status: 'loading', message: 'Finding Stop...'});

        nearby = await vbb.nearby({latitude: deviceLocation.coords.latitude, longitude: deviceLocation.coords.longitude})
        stationId = nearby[0]?.id || defaultStation.id
        setStation(nearby[0] || defaultStation);
      } else {
        stationId = forceStation.id;
        setStation(forceStation);
      }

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

  useEffect(() => {
    setStation(null);
    updateBoard()
  }, [forceStation]);

  const scheme = useColorScheme();

  return (
    <StoreProvider value={{
      locale,
      departures,
      forceStation,
      location,
      actions: {updateBoard, setForceStation},
      vbb
    }}>
    <NavigationContainer theme={scheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack.Navigator>
        <Stack.Screen name="Departures" component={Board} options={{title: station?.name ?? "Departures", headerShown: true, animationEnabled: false}}/>
        <Stack.Screen name="Search" component={Search} options={{headerShown: true, presentation: 'transparentModal'}}/>
      </Stack.Navigator>
    </NavigationContainer>
  </StoreProvider>
  );
}
const colors = getColors();
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
