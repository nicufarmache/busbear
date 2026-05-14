import { Stack } from "expo-router";

export default function TabLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ title: "Start", animation: 'none' }} />
      <Stack.Screen name="settings" options={{ title: "Settings" }} />
      <Stack.Screen name="favorites" options={{ title: "Favorites" }} />
      <Stack.Screen name="search" options={{ title: "Search" }} />
      <Stack.Screen name="find-closest" options={{ title: "Searching", animation: 'none'  }} />
      <Stack.Screen name="stop/[stopId]" options={{ title: "Stop", animation: 'none' }} />
      <Stack.Screen name="trip/[tripId]" options={{ title: "Trip", animation: 'none' }} />
    </Stack>
  );
}
