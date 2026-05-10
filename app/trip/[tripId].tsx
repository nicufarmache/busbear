import { AppView } from '@/components/AppView';
import { Button } from '@/components/basic/Button';
import { Card } from '@/components/basic/Card';
import { RenderItem, Timeline } from '@/components/Timeline';
import { useTrip } from '@/hooks/useTrip';
import { cleanStopName } from '@/lib/api';
import { formatTimeAbsolute, isInInterval } from '@/lib/time';
import { useQueryClient } from '@tanstack/react-query';
import { Link, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { LayoutChangeEvent, ScrollView, Text, View } from 'react-native';
import { RefreshControl } from 'react-native-web-refresh-control';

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
  const [ timeoutId, setTimeoutId ] = useState<number | undefined>(undefined);
  const scrolViewRef = useRef<ScrollView>(null);
  const { tripId } = useLocalSearchParams<{ tripId: string }>();
  const { 
    isPending,
    isError,
    isSuccess,
    error,
    data,
  } = useTrip({ id: tripId ?? '', enabled: !!tripId });

  const position = useMemo(() => {
    if (!data?.trip?.stopovers) return 0;
    const stopovers = data.trip.stopovers;
    if ((stopovers?.length ?? 0) === 0) return 0;
    
    const result = data.trip.stopovers.findIndex((stopover: any, index: number) => {
      return isInInterval(getStopoverTime(stopover), getStopoverTime(stopovers[index + 1]));
    });

    if (result === -1) return 0;
    return (result + 1.5);
  }, [data]);

  function onRefetchPress() {
    queryClient.invalidateQueries();
  }

  function onScrollViewLayout(e: LayoutChangeEvent) {
    setHeight(e.nativeEvent.layout.height);
  }

  function onScrollInsideViewLayout(e: LayoutChangeEvent) {
    setInsideHeight(e.nativeEvent.layout.height);
  }

  useEffect(() => {
    if (timeoutId) clearTimeout(timeoutId);
    setTimeoutId(setTimeout(() => {
      const halfScreen = height / 2;
      const count = (data?.trip?.stopovers?.length ?? 0) + 1;
      const newHeight = clamp(0, insideHeight, Math.round(insideHeight * position / count) - halfScreen);
      scrolViewRef.current?.scrollTo({ y: newHeight, animated: true });
    }, 100));
    return () => clearTimeout(timeoutId);
  }, [height, insideHeight, position]);

  const renderItem: RenderItem<any> = (item, index, here, big) => {
    return (
      <View className={`flex flex-row gap-2 justify-start items-center pr-8`}>
        <Link asChild className="color-primary" href={`/stop/${item.stop?.id}`}>
          <Button 
            className='flex flex-row gap-2 justify-between items-center flex-grow flex-shrink p-2 max-h-14'           
            onPress={() => {
              console.log('press', item.stop?.id);
            }
          }>
            <Text className={`flex-shrink scroll ${here ? 'color-primary' : 'color-primary/50'}  ${big ? 'text-4xl' : 'text-xl'}`}>{cleanStopName(item.stop?.name ?? '')}</Text>
            <Text className={`${here ? 'color-primary' : 'color-primary/50'}  text-lg font-bold`}>{formatTimeAbsolute(getStopoverTime(item))}</Text>
          </Button>
        </Link>
      </View>

    );
  }

  return (
    <AppView>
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
            <Timeline
              statuses={data.trip.stopovers}
              position={position}
              renderItem={renderItem}
            />
          </View>
        }
      </ScrollView>
    </AppView>
  );
}