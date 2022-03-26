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

const tickInteval = 60000;

export default function App() {
  const [locale, setLocale] = useState('en');
  const [timestamp, setTimestamp] = useState(Date.now());
  const [forceStation, setForceStation] = useState(null);
  const [station, setStation] = useState(null);
  const [location, setLocation] = useState(null);
  const [appStatus, setAppStatus] = useState({status: 'start', mesaage: 'Loading...'});

  const updateBoard = () => {
    console.log('updateBoard');

    if (forceStation !== null){
      setStation(forceStation);
    } else {
      updateLocation();
    }
  }

  const updateLocation = async () => {
    console.log('updateLocation');
    setAppStatus({ status: 'loading', message: 'Updating Location...'});

    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== 'granted') {
      setLocation(null);
      setAppStatus({
        status: 'error',
        message: 'Please allow location permision to see nearby stations'
      });
      console.log('Location Error:', e);
      return;
    }

    let deviceLocation = null
    try {
      deviceLocation = await Location.getCurrentPositionAsync({});
    } catch (e) {
      setLocation(null);
      setAppStatus({
        status: 'error',
        message: 'Error getting location'
      });
      console.log('Location Error:', e);
    }

    setLocation(deviceLocation);
  }

  const updateStation = async () => {
    console.log('updateStation');

    if (forceStation !== null){
      console.log('updateStation aborted');
      return;
    }

    setAppStatus({ status: 'loading', message: 'Finding Stop...'});

    try {
      nearby = await vbb.nearby({latitude: location.coords.latitude, longitude: location.coords.longitude})
      stationId = nearby[0]?.id || defaultStation.id
      setStation(nearby[0] || defaultStation);
    } catch(e) {
      setStation(null);
      setAppStatus({
        status: 'error',
        message: 'Error getting station'
      });
      console.log('Station Error:', e);
    }
  }

  useEffect(() => {
    setStation(null);
    updateBoard()
  }, [forceStation]);

  useEffect(() => {
    if (location){
      updateStation()
    }
  }, [location]);

  useEffect(() => {
    let timoutId = 0;

    const tick = () => {
      const milsToNextTik = tickInteval - (Date.now() % tickInteval);
      console.log('tick milsToNextTik:', milsToNextTik);
      timoutId = setTimeout(tick, milsToNextTik + 1000);
      setTimestamp(Date.now());
    }
    tick();

    return () => clearTimeout(timoutId)
  }, []);

  const scheme = useColorScheme();

  return (
    <StoreProvider value={{
      locale,
      timestamp,
      appStatus,
      forceStation,
      location,
      station,
      actions: {updateBoard, setForceStation, setAppStatus},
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
