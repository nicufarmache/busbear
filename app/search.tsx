import { useState } from 'react';
import { LayoutChangeEvent, ScrollView, Text, TextInput, View } from 'react-native';
import { Card } from '@/components/basic/Card';
import { Button } from '@/components/basic/Button';
import { useLocation } from '@/hooks/useLocation';
import { useLocations } from '@/hooks/useLocations';
import { useStops } from '@/hooks/useStops';
import { cleanStopName } from '@/lib/api';
import { Link } from 'expo-router';

export default function SearchScreen() {
  const [ query, setQuery ] = useState('');
  return (
    <View className='flex flex-col h-full'>
      <ScrollView
        contentContainerClassName='flex flex-col gap-2 p-4'
      >
        <TextInput
          className={`bg-muted ${query === '' ? 'color-primary/20' : 'color-primary'} placeholder:color-primary/20 text-4xl p-4 rounded-lg mb-10`}
          placeholder='Search for a location'
          value={query}
          onChangeText={setQuery}
        />
        <SearchResults query={query} />
      </ScrollView>
    </View>
  );
}

function SearchResults({ query }: { query: string }) {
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
  } = useLocations({ query: query ?? '', addresses: false, enabled: !!query });
  const location = useLocation();
  const stopsEnabled = !!(
    (location?.isSuccess ?? false) &&
    location?.data?.latitude &&
    location?.data?.longitude
  )
  const stops = useStops({
    latitude: location?.data?.latitude,
    longitude: location?.data?.longitude,
    results: 10,
    enabled: stopsEnabled,
  });

  return (
    <>
        {query !== '' &&
          <>
            {isError &&
              <Card className='bg-muted overflow-hidden relative color-primary p-4 flex-column gap-4 justify-center items-center'>
                <Text className='color-primary/50 text-2xl'>Error fetching departures</Text>
                <Text className='color-primary/50 text-md'>Please try again later</Text>
                <Text className='color-primary/50 text-md'>Details: {error.message}</Text>
              </Card>
            }
            {isPending &&
              <Card className='bg-muted overflow-hidden relative color-primary pr-2 flex-row gap-2 justify-center items-center h-32'>
                <Text className='color-primary/50 text-2xl'>Loading results ...</Text>
              </Card>
            }
            {isSuccess && data?.length > 0 &&
              <View className='flex flex-col gap-2'>
              <Text className='color-primary mb-4 text-2xl font-bold'>Results: {isFetching && '↺'}</Text>
                {data.map((location, index) => makeLink(location.name ?? '?', location?.id ?? ''))}
              </View>
            }
          </>
        }
        {query === '' &&
          <>
            {location.isError &&
              <Card className='bg-muted overflow-hidden relative color-primary p-4 flex-column gap-4 justify-center items-center'>
                <Text className='color-primary/50 text-2xl'>Error fetching location</Text>
                <Text className='color-primary/50 text-md'>Please make sure you have enabled location services</Text>
                <Text className='color-primary/50 text-md'>Details: {location.error.message}</Text>
              </Card>
            }
            {stops.isError &&
              <Card className='bg-muted overflow-hidden relative color-primary p-4 flex-column gap-4 justify-center items-center'>
                <Text className='color-primary/50 text-2xl'>Error fetching nearby stops</Text>
                <Text className='color-primary/50 text-md'>Details: {stops.error.message}</Text>
              </Card>
            }
            {(stops.isPending || location.isPending) &&
              <Card className='bg-muted overflow-hidden relative color-primary pr-2 flex-row gap-2 justify-center items-center h-32'>
                <Text className='color-primary/50 text-2xl'>Loading neaby stops...</Text>
              </Card>
            }
            {stops.isSuccess && stops.data?.length > 0 &&
              <View className='flex flex-col gap-2'>
                <Text className='color-primary mb-4 text-2xl font-bold'>Nearby stops:</Text>
                {stops.data.map((location, index) => makeLink(location.name ?? '?', location?.id ?? ''))}
              </View>
            }
          </>
        }
    </>
  );
}

function makeLink(name: string, stopId: string) {
  return (
    <Link asChild className="color-primary" href={`/stop/${stopId}`} key={stopId}>
      <Button className="bg-muted overflow-hidden relative color-primary p-4 flex-row justify-start items-center">
        <Text className='color-primary text-2xl'>{cleanStopName(name)}</Text>
      </Button>
    </Link>
  )
}