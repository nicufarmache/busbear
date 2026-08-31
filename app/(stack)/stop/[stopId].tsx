import { Card } from '@/components/basic/Card';
import { FilterBar } from '@/components/FilterBar';
import { ScrollAppView } from '@/components/ScrollAppView';
import { TripCard } from '@/components/TripCard';
import { useDepartures } from '@/hooks/useDepartures';
import { useStop } from '@/hooks/useStop';
import { getColor } from '@/lib/colors';
import { sortBy } from '@/lib/sort';
import { unique } from '@/lib/unique';
import { useQueryClient } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Text } from 'react-native';
import { RefreshControl } from 'react-native-web-refresh-control';

import Animated, { FadeInDown, FadeOut, LinearTransition } from 'react-native-reanimated';

export default function StopScreen() {
  const [selected, setSelected] = useState<string[]>([]);
  const queryClient = useQueryClient();
  const router = useRouter();
  const { stopId } = useLocalSearchParams<{ stopId: string }>();
  const stop = useStop({ id: stopId ?? '', enabled: !!stopId });
  // const {
  //   isPending,
  //   isFetching,
  //   isError,
  //   isSuccess,
  //   isStale,
  //   failureCount,
  //   isRefetchError,
  //   fetchStatus,
  //   status,
  //   error,
  //   data,
  //   refetch
  // }
  const { 
    isPending,
    isError,
    isSuccess,
    error,
    data,
  } = useDepartures({ stopId, enabled: !!stopId })

  function onTripPress(tripId: string) {
    router.push(`/trip/${tripId}`);
  }

  function onRefetchPress() {
    queryClient.resetQueries();
    queryClient.invalidateQueries();
    queryClient.removeQueries();
    queryClient.clear()
    router.replace('/find-closest');
  }

  const processedDepartures = useMemo(() => {
    return data?.departures
    ?.filter(trip => !!trip.when)
    ?.reduce((acc, newTrip) => {
      const firstIndex = acc.findIndex(trip => (trip.line.name === newTrip.line?.name && trip.directionFlag === newTrip.directionFlag))
      const isFirst = firstIndex === -1;
      const isCanceled = newTrip.cancelled === true;
      if (!isFirst && !isCanceled) {
        acc[firstIndex].extraTimes ??= [];
        acc[firstIndex].extraTimes.push(newTrip.when);
      }
      acc.push({... newTrip, isFirst});
      return acc;
    },[] as any[])
    ?.sort((a: any, b: any) => (b.isFirst ? 1 : 0) - (a.isFirst ? 1 : 0));
  }, [data]);

  const lineList = useMemo(() => {

    const groupedByName = unique(processedDepartures ?? [], trip => trip.line.name);
    groupedByName.sort(sortBy([trip => trip.line.name, trip => trip.line.product]));
    return groupedByName.map(trip => ({
      name: trip.line.name,
      label: trip.line.name,
      color: getColor(trip.line),
      hidden: /(IC|ICE|EC)\.*/.test(trip.line.name),
      type: trip.line.product,
    }));
  },[processedDepartures]);

  const filteredDepartures = useMemo(() => 
    processedDepartures
      ?.filter(trip => selected.length === 0 || selected.includes(trip.line.name))
  , [processedDepartures, selected])

  const firstSmallCardIndex = useMemo(() => filteredDepartures?.findIndex(trip => !trip.isFirst), [filteredDepartures])
  const showMaxItems = useMemo(() => Math.max((firstSmallCardIndex ?? 0) + 10, 40), [firstSmallCardIndex])

  return (
    <ScrollAppView 
      refreshControl={<RefreshControl refreshing={false} onRefresh={onRefetchPress} />}
    >
      <Text className='color-primary mb-4 text-2xl font-bold'>{stop.isSuccess ? stop.data?.name ?? '???' : '...'}</Text>
      { lineList.length > 1 &&  
        <FilterBar elements={lineList} onChange={(selected) => setSelected(selected)} /> }
      { isError && 
        <Card className='bg-muted overflow-hidden relative color-primary p-4 flex-column gap-4 justify-center items-center'>
          <Text className='color-primary/50 text-2xl'>Error fetching departures</Text>
          <Text className='color-primary/50 text-md'>Please try again later</Text>
          <Text className='color-primary/50 text-md'>Details: {error.message}</Text>
        </Card>
      }
      { isSuccess && filteredDepartures
          ?.slice(0, showMaxItems)
          ?.map((trip, index) => 
          <Animated.View
            key={`${trip.tripId || trip.line?.name || 'trip'}-${trip.direction || ''}-${index}`}
            layout={LinearTransition.duration(150)}
            entering={FadeInDown.duration(160).delay(Math.min(index * 20, 160))}
            exiting={FadeOut.duration(120)}
          >
            <TripCard
              type={trip.isFirst ? 'large' : 'small'}
              hasMargin={index === firstSmallCardIndex}
              name={trip.line.name}
              direction={trip.direction}
              directionFlag={trip.directionFlag}
              platform={!(['subway','tram','bus'].includes(trip.line.product)) && trip.platform}
              product={trip.line.product}
              color={getColor(trip.line).toUpperCase()}
              cancelled={trip.cancelled === true}
              prognosis={trip.prognosisType ?? null}
              time={[trip.when, ...trip.extraTimes ?? []]}
              onPress={() => onTripPress(trip.tripId)}
            />
          </Animated.View>)
      }
      { isSuccess && filteredDepartures?.length === 0 && 
        <Card className='bg-muted overflow-hidden relative color-primary pr-2 flex-row gap-2 justify-center items-center h-32'>
          <Text className='color-primary/50 text-2xl'>No departures found</Text>
        </Card>
      }
      { isPending &&
        <Card className='bg-muted overflow-hidden relative color-primary pr-2 flex-row gap-2 justify-center items-center h-32'>
          <Text className='color-primary/50 text-2xl'>Loading...</Text>
        </Card>
      }
    </ScrollAppView>
  );
}