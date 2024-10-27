import { Text, View } from "react-native";
import { useLocation } from "@/hooks/useLocation";
import { useStop } from "@/hooks/useStop";
import { useStops } from "@/hooks/useStops";
import { useDepartures } from "@/hooks/useDepartures";
import { Redirect, Link } from "expo-router";
import { AppView } from "@/components/AppView";
import { Card } from "@/components/basic/Card";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/basic/Button";
import { StartLoader } from "@/components/StartLoader";

export default function FindClosestScreen() {
  const queryClient = useQueryClient();
  const location = useLocation();
  const stopsEnabled = !!(
    (location?.isSuccess ?? false) &&
    location?.data?.latitude &&
    location?.data?.longitude
  )
  const stops = useStops({
    location: location?.data,
    results: 1,
    enabled: stopsEnabled,
  });
  const departuresEnabled = !!(stopsEnabled && stops.data?.[0]?.id);
  const stop = useStop({ id: stops.data?.[0]?.id ?? '', enabled: departuresEnabled });
  const departures = useDepartures({ stopId: stops.data?.[0]?.id, enabled: departuresEnabled })

  const onRestart = () => {
    queryClient.resetQueries();
    queryClient.invalidateQueries();
    queryClient.removeQueries();
    queryClient.clear()
  }

  const statuses = [
    { label: 'Location', loaded: location.isSuccess ? 1 : location.isPending ? 0.75 : 0 },
    { label: 'Stop', loaded: stops.isSuccess ? 1 : stops.isPending ? 0.75 : 0 },
    { label: 'Departures', loaded: departures.isSuccess ? 1 : departures.isPending ? 0.5 : 0 },
  ]

  return (
    <AppView>
      <View className='flex flex-col gap-2'>
      <Text className='color-primary text-2xl font-bold mb-4'>Finding closest stop</Text>
      <StartLoader statuses={statuses} />
      <Button onPress={onRestart} className="bg-muted p-4 mr-auto">
        <Text className='color-primary'>Retry</Text>
      </Button>
      </View>
{/* 
      <Card className="bg-muted p-4 flex-column gap-4">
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
      <Card className="bg-muted p-4 flex-column gap-4">
        <Text className="color-primary text-xl">Stop</Text>
        {stops.isPending && <Text className="color-primary">Loading...</Text>}
        {stops.error && (
          <Text className="color-primary">Error: {stops.error.message}</Text>
        )}
        {stops.isSuccess && (
          <Text className="color-primary">Stop: {stop.data?.name ? stop.data?.name : stops.data?.[0]?.name}</Text>
        )}
      </Card>
      <Card className="bg-muted p-4 flex-column gap-4">
        <Text className="color-primary text-xl">Departures</Text>
        {departures.isPending && <Text className="color-primary">Loading...</Text>}
        {departures.error && (
          <Text className="color-primary">Error: {departures.error.message}</Text>
        )}
        {departures.isSuccess && (
          <Text className="color-primary">Departures: {departures.data?.departures?.length}</Text>
        )}
      </Card> */}
      {location.isSuccess && stops.isSuccess && departures.isSuccess && (   
        <Redirect href={`/stop/${stops.data[0].id}`} />
      )}
      {/* { location.isSuccess && stops.isSuccess && stops.data?.[0] && <Link className='color-primary' href={`/stop/${stops.data[0].id}`}>Show departures</Link> } */}
    </AppView>
  );
}
