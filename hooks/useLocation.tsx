import { useQuery } from '@tanstack/react-query';
import * as ExpoLocation from 'expo-location';

async function getLocation() {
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

