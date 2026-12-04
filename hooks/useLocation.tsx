import { useQuery } from '@tanstack/react-query';
import * as ExpoLocation from 'expo-location';
import { Platform } from 'react-native';

async function getWebLocation() {
  if (typeof navigator === 'undefined' || !navigator.geolocation) {
    throw new Error('Geolocation is not supported by this browser');
  }

  const position = await new Promise<GeolocationPosition>((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: false,
      timeout: 10_000,
      maximumAge: 30_000,
    });
  });

  return {
    latitude: position.coords.latitude.toString(),
    longitude: position.coords.longitude.toString(),
  };
}

async function getLocation() {
  if (Platform.OS === 'web') {
    return getWebLocation();
  }

  let { status } = await ExpoLocation.requestForegroundPermissionsAsync();
  if (status !== 'granted') {
    throw new Error('Permission to access location was denied');
  }

  // await new Promise(res => setTimeout(res, 1_000));

  const location = await ExpoLocation.getCurrentPositionAsync({ accuracy: ExpoLocation.Accuracy.BestForNavigation });
  return {
    latitude: location.coords.latitude.toString(),
    longitude: location.coords.longitude.toString(),
  }
}

export const useLocation = () => useQuery({
  queryKey: ['location'],
  queryFn: getLocation,
  networkMode: 'always',
  staleTime: 1_000,
})

