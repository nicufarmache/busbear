import { useEffect, useMemo, useState, useRef } from 'react';
import { LayoutChangeEvent, ScrollView, Text, View } from 'react-native';
import { RefreshControl } from 'react-native-web-refresh-control'
import { useDepartures } from '@/hooks/useDepartures';
import { useTrip } from '@/hooks/useTrip';
import { useRouter, useLocalSearchParams, Link } from 'expo-router';
import { Card } from '@/components/basic/Card';
import { Button } from '@/components/basic/Button';
import { StartLoader } from '@/components/StartLoader';
import { cleanStopName } from '@/lib/api';
import { useQueryClient } from '@tanstack/react-query';
import { set } from 'date-fns';
import { isInInterval } from '@/lib/time';

function clamp(min: number, max: number, value: number) {
  return Math.min(Math.max(min, value), max);
}

function getStopoverTime (stopover: any): string  {
  return stopover?.departure ?? stopover?.arrival ?? '2099-01-01T00:00:00.000Z';
}

export default function TripScreen() {
  const queryClient = useQueryClient();
  const [ height, setHeight ] = useState(0);
  const [ insideHeight, setInsideHeight ] = useState(0);
  const [ timeoutId, setTimeoutId ] = useState<NodeJS.Timeout | undefined>(undefined);
  const scrolViewRef = useRef<ScrollView>(null);
  const router = useRouter();
  const { tripId } = useLocalSearchParams<{ tripId: string }>();
  const { 
    isPending,
    isFetching,
    isError,
    isSuccess,
    isStale,
    failureCount,
    isRefetchError,
    fetchStatus,
    status,
    error,
    data,
    refetch 
  } = useTrip({ id: tripId ?? '', enabled: !!tripId });

  const position = useMemo(() => {
    if (!data?.trip?.stopovers) return 0;
    const stopovers = data.trip.stopovers;
    if ((stopovers?.length ?? 0) === 0) return 0;
    
    const result = data.trip.stopovers.findIndex((stopover, index) => {
      console.log('checking the interval', getStopoverTime(stopover), getStopoverTime(stopovers[index + 1]));
      return isInInterval(getStopoverTime(stopover), getStopoverTime(stopovers[index + 1]));
    });

    if (result === -1) return 0;
    return (result + 1.5);
  }, [data]);

  function onRefetchPress() {
    queryClient.invalidateQueries();
  }

  function onScrollViewLayout(e: LayoutChangeEvent) {
    console.log('onScrollViewLayout', e.nativeEvent.layout.height);
    setHeight(e.nativeEvent.layout.height);
  }

  function onScrollInsideViewLayout(e: LayoutChangeEvent) {
    console.log('onScrollInsideViewLayout', e.nativeEvent.layout.height);
    setInsideHeight(e.nativeEvent.layout.height);
  }

  useEffect(() => {
    if (timeoutId) clearTimeout(timeoutId);
    setTimeoutId(setTimeout(() => {
      const halfScreen = height / 2;
      const count = (data?.trip?.stopovers?.length ?? 0) + 1;
      const newHeight = clamp(0, insideHeight, Math.round(insideHeight * position / count) - halfScreen);
      console.log('Scrolling to', newHeight, 'of', height);
      scrolViewRef.current?.scrollTo({ y: newHeight, animated: true });
    }, 100));
    return () => clearTimeout(timeoutId);
  }, [height, insideHeight, position]);

  return (
    <View className='flex flex-col h-full'>
      <View className='flex flex-col gap-2 p-4'>
      { isError && 
          <Card className='bg-muted overflow-hidden relative color-primary p-4 flex-column gap-4 justify-center items-center'>
            <Text className='color-primary/50 text-2xl'>Error fetching departures</Text>
            <Text className='color-primary/50 text-md'>Please try again later</Text>
            <Text className='color-primary/50 text-md'>Details: {error.message}</Text>
          </Card>
        }
        { isPending &&
          <Card className='bg-muted overflow-hidden relative color-primary pr-2 flex-row gap-2 justify-center items-center h-32'>
            <Text className='color-primary/50 text-2xl'>Loading...</Text>
          </Card>
        }
        { isSuccess && data.trip?.stopovers && (data.trip.stopovers?.length ?? 0) > 0 &&
          <>
            <Text className='sticky top-0 color-primary mb-4 text-2xl font-bold'>{data.trip.line?.name} {data.trip.direction}</Text>
          </>
        }
      </View>
      <ScrollView 
        ref={scrolViewRef}
        onLayout={onScrollViewLayout}
        contentContainerClassName='flex flex-col gap-2 p-4' 
        refreshControl={<RefreshControl refreshing={false} onRefresh={onRefetchPress} />}
      >
        { isSuccess && data.trip?.stopovers && (data.trip.stopovers?.length ?? 0) > 0 &&
          <View onLayout={onScrollInsideViewLayout}>
            <StartLoader
              statuses={data.trip.stopovers.map(stopover => ({ label: cleanStopName(stopover.stop?.name ?? '') }))}
              position={position}
            />
          </View>
        }
      </ScrollView>
    </View>
  );
}