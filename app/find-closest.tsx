import { AppView } from "@/components/AppView";
import { Button } from "@/components/basic/Button";
import { Card } from "@/components/basic/Card";
import { Timeline } from "@/components/Timeline";
import { useDepartures } from "@/hooks/useDepartures";
import { useFastStart } from "@/hooks/useFastStart";
import { useLocation } from "@/hooks/useLocation";
import { useStop } from "@/hooks/useStop";
import { useStops } from "@/hooks/useStops";
import { useQueryClient } from "@tanstack/react-query";
import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";

let interval: number | undefined;

const PROGRESS_STEP = 0.03;
const PROGRESS_MAX = 0.9;

const STATUSES = [
  { label: 'Getting Location' },
  { label: 'Finding Stop' },
  { label: 'Getting Departures' },
  { label: 'Done' },
];

export default function FindClosestScreen() {
  const [position, setPosition] = useState(0);
  const [extraPosition, setExtraPosition] = useState(0);
  const queryClient = useQueryClient();
  const location = useLocation();
  const fastStartEnabled = !!(
    (location?.isSuccess ?? false) &&
    location?.data?.latitude &&
    location?.data?.longitude
  )
  // const fastStartEnabled = false

  const fastStart = useFastStart({
    latitude: location?.data?.latitude,
    longitude: location?.data?.longitude,
    results: 1,
    enabled: fastStartEnabled,
  });

  // const stopsEnabled = !!(
  //   (location?.isSuccess ?? false) &&
  //   location?.data?.latitude &&
  //   location?.data?.longitude
  // )
  const stopsEnabled = false
  
  const stops = useStops({
    latitude: location?.data?.latitude,
    longitude: location?.data?.longitude,
    results: 1,
    enabled: stopsEnabled,
  });
  // const departuresEnabled = !!(stopsEnabled && stops.data?.[0]?.id);
  const departuresEnabled = false
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const stop = useStop({ id: stops.data?.[0]?.id ?? '', enabled: departuresEnabled });
  const departures = useDepartures({ stopId: stops.data?.[0]?.id, enabled: departuresEnabled })

  const onRestart = () => {
    queryClient.resetQueries();
    queryClient.invalidateQueries();
    queryClient.removeQueries();
    queryClient.clear()
  }

  let newPosition = 1;
  if (location.isSuccess) newPosition = 2;
  if (location.isSuccess && stops.isSuccess) newPosition = 3;
  if (location.isSuccess && stops.isSuccess && departures.isSuccess) newPosition = 4;
  if (newPosition !== position) {
    setExtraPosition(0);
    setPosition(newPosition);
  }

  useEffect(() => {
    if (interval) clearInterval(interval);
    let internalExtraPosition = 0;
    setExtraPosition(0);
    if (position < STATUSES.length) {
      interval = setInterval(() => {
        internalExtraPosition = internalExtraPosition + PROGRESS_STEP
        if (internalExtraPosition > PROGRESS_MAX) { 
          internalExtraPosition = PROGRESS_MAX;
          clearInterval(interval);
          interval = undefined;
        }
        setExtraPosition(internalExtraPosition);
      }, 50);
    }

    return () => clearInterval(interval);
  }, [position]);

  const noError = !location.isError && !stops.isError && !departures.isError && !fastStart.isError;

  return (
    <AppView>
      <View className="flex-1 flex-column content-start gap-4 m-4">
        <View className='flex flex-col gap-2'>
          <Text className='color-primary text-2xl font-bold mb-4'>Finding closest stop</Text>
          { noError && <Timeline big={true} statuses={STATUSES} position={position + extraPosition} /> }
          { location.isError && 
            <Card className='bg-muted overflow-hidden relative color-primary p-4 flex-column gap-4 justify-center items-center'>
              <Text className='color-primary/50 text-2xl'>Error getting location</Text>
              <Text className='color-primary/50 text-md'>Please make sure you have enabled location services</Text>
              <Text className='color-primary/50 text-md'>Details: {location.error.message}</Text>
              <Button onPress={onRestart} className="bg-muted shadow-2xl m-4 p-4 mr-auto">
                <Text className='color-primary self-start'>Retry</Text>
              </Button>
            </Card>
          }
          { fastStart.isError && 
            <Card className='bg-muted overflow-hidden relative color-primary p-4 flex-column gap-4 justify-center items-center'>
              <Text className='color-primary/50 text-2xl'>Error fetching stops</Text>
              <Text className='color-primary/50 text-md'>Please try again later</Text>
              <Text className='color-primary/50 text-md'>Details: {fastStart.error.message}</Text>
              <Button onPress={onRestart} className="bg-muted shadow-2xl m-4 p-4 mr-auto">
                <Text className='color-primary self-start'>Retry</Text>
              </Button>
            </Card>
          }
          { stops.isError && 
            <Card className='bg-muted overflow-hidden relative color-primary p-4 flex-column gap-4 justify-center items-center'>
              <Text className='color-primary/50 text-2xl'>Error fetching stops</Text>
              <Text className='color-primary/50 text-md'>Please try again later</Text>
              <Text className='color-primary/50 text-md'>Details: {stops.error.message}</Text>
              <Button onPress={onRestart} className="bg-muted shadow-2xl m-4 p-4 mr-auto">
                <Text className='color-primary self-start'>Retry</Text>
              </Button>
            </Card>
          }
          { departures.isError && 
            <Card className='bg-muted overflow-hidden relative color-primary p-4 flex-column gap-4 justify-center items-center'>
              <Text className='color-primary/50 text-2xl'>Error fetching departures</Text>
              <Text className='color-primary/50 text-md'>Please try again later</Text>
              <Text className='color-primary/50 text-md'>Details: {departures.error.message}</Text>
              <Button onPress={onRestart} className="bg-muted shadow-2xl m-4 p-4 mr-auto">
                <Text className='color-primary self-start'>Retry</Text>
              </Button>
            </Card>
          }
        </View>
        {location.isSuccess && stops.isSuccess && departures.isSuccess && (   
          <Redirect href={`/stop/${stops.data[0].id}`} />
        )}
      </View>
    </AppView>
  );
}
