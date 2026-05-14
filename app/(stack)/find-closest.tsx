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
import { Redirect, useLocalSearchParams } from "expo-router";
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
  const { nofast = '' } = useLocalSearchParams<{ nofast?: '' | 'true' }>();
  const [position, setPosition] = useState(0);
  const [extraPosition, setExtraPosition] = useState(0);
  const queryClient = useQueryClient();
  const enableFastStart = nofast !== 'true';

  const location = useLocation();
  const fastStartEnabled = enableFastStart && !!(
      (location?.isSuccess ?? false) &&
      location?.data?.latitude &&
      location?.data?.longitude
    )

  const fastStart = useFastStart({
    latitude: location?.data?.latitude,
    longitude: location?.data?.longitude,
    enabled: fastStartEnabled,
  });

  const stopsEnabled = enableFastStart
    ? !!fastStart.data?.stops
    : !!(
        (location?.isSuccess ?? false) &&
        location?.data?.latitude &&
        location?.data?.longitude
      )

  const stops = useStops({
    latitude: location?.data?.latitude,
    longitude: location?.data?.longitude,
    results: 1,
    enabled: stopsEnabled,
  });

  const departuresEnabled = enableFastStart
    ? !!(fastStart.data?.stops?.[0]?.id && fastStart.data?.departures)
    : !!(stopsEnabled && stops.data?.[0]?.id);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const stop = useStop({ id: stops.data?.[0]?.id ?? '', enabled: departuresEnabled });
  const departures = useDepartures({ stopId: stops.data?.[0]?.id, enabled: departuresEnabled })

  const onRestart = () => {
    queryClient.resetQueries();
    queryClient.invalidateQueries();
    queryClient.removeQueries();
    queryClient.clear()
  }

  const newPosition = (() => {
    if (!location.isSuccess) return 1;
    if (enableFastStart) {
      if (!fastStart.isSuccess) return 2;
      return 4;
    } else {
      if (!stops.isSuccess) return 2;
      if (!departures.isSuccess) return 3;
      return 4;
    }
  })();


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

  // console.log('=============================')
  // console.log('location.isSuccess', location.isSuccess)
  // console.log('location?.data?.latitude', location?.data?.latitude)
  // console.log('location?.data?.longitude', location?.data?.longitude)
  // console.log('fastStart.isSuccess', fastStart.isSuccess)
  // console.log('fastStart.data', JSON.stringify(fastStart.data))
  // console.log('stops.isSuccess', stops.isSuccess)
  // console.log('stops.data', JSON.stringify(stops.data))
  // console.log('stops.status', stops.status)
  // console.log('stops.fetchStatus', stops.isSuccess)
  // console.log('departures.isSuccess', departures.isSuccess)
  // console.log('=============================')

  const canContinue = newPosition === 4;
  const noError = !location.isError && !stops.isError && !departures.isError && !fastStart.isError;

  return (
    <AppView>
      <View className="flex-1 flex-column content-start gap-4 m-4">
        <View className='flex flex-col gap-2'>
          <Text className='color-primary text-2xl font-bold mb-4'>Finding closest stop</Text>
          {/* <View>
            <Text className='color-primary text-sm'>fastStart.isSuccess: {`${fastStart.isSuccess}`}</Text>
            <Text className='color-primary text-sm'>stops.isSuccess: {`${stops.isSuccess}`}</Text>
            <Text className='color-primary text-sm'>departures.isSuccess: {`${departures.isSuccess}`}</Text>
          </View> */}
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
        { fastStartEnabled && fastStart.isError &&
          <Redirect href={`/find-closest?nofast=true`} />
        }
        {location.isSuccess && stops.isSuccess && departures.isSuccess && (   
          <Redirect href={`/stop/${stops.data[0].id}`} />
        )}
      </View>
    </AppView>
  );
}
