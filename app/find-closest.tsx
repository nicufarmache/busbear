import { Text, View } from "react-native";
import { useLocation } from "@/hooks/useLocation";
import { useStops } from "@/hooks/useStops";
import { Redirect, Link } from "expo-router";
import { AppView } from "@/components/AppView";
import { Card } from "@/components/basic/Card";

export default function FindClosestScreen() {
  const location = useLocation();
  const stops = useStops({
    location: location?.data,
    results: 1,
    enabled: !!(
      (location?.isSuccess ?? false) &&
      location?.data?.latitude &&
      location?.data?.longitude
    ),
  });

  return (
    <AppView>
      <Card className="flex-column gap-4">
        <Text className="color-primary text-xl">Location</Text>
        {location.isPending && (
          <Text className="color-primary">Loading...</Text>
        )}
        {location.error && (
          <Text className="color-primary">Error: {location.error.message}</Text>
        )}
        {location.isSuccess && (
          <Text className="color-primary">
            Location: {location.data.longitude} {location.data.latitude}
          </Text>
        )}
      </Card>
      <Card className="flex-column gap-4">
        <Text className="color-primary text-xl">Stop</Text>
        {stops.isPending && <Text className="color-primary">Loading...</Text>}
        {stops.error && (
          <Text className="color-primary">Error: {stops.error.message}</Text>
        )}
        {stops.isSuccess && (
          <Text className="color-primary">Stop: {stops.data?.[0]?.name}</Text>
        )}
      </Card>
      {location.isSuccess && stops.isSuccess && stops.data?.[0] && (   
        <Redirect href={`/stop/${stops.data[0].id}`} />
        // <Redirect href={`/stop/900100003`} />
      )}
      {/* { location.isSuccess && stops.isSuccess && stops.data?.[0] && <Link className='color-primary' href={`/stop/${stops.data[0].id}`}>Show departures</Link> } */}
    </AppView>
  );
}
