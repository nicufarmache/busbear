import { Card } from '@/components/basic/Card';
import { ScrollAppView } from '@/components/ScrollAppView';
import { StopRow } from '@/components/StopRow';
import { useTranslation } from '@/contexts/I18n';
import { useLocation } from '@/hooks/useLocation';
import { useLocations } from '@/hooks/useLocations';
import { useStops } from '@/hooks/useStops';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Text, TextInput, View } from 'react-native';

import Animated, { FadeInDown, FadeOut, LinearTransition } from 'react-native-reanimated';

export default function SearchScreen() {
  const [ query, setQuery ] = useState('');
  const [ debouncedQuery, setDebouncedQuery ] = useState('');
  const { type = 'default' } = useLocalSearchParams<{ type?: 'default' | 'favorites' }>();
  const { t } = useTranslation();

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 250);
    return () => clearTimeout(handler);
  }, [query]);

  return (
    <ScrollAppView>
      <Text className='color-primary text-2xl font-bold mb-4'>{t('search.title')}</Text>
      <TextInput
        className={`bg-muted ${query === '' ? 'color-primary/20' : 'color-primary'} placeholder:color-primary/20 text-4xl p-4 rounded-lg mb-10`}
        placeholder={t('search.placeholder')}
        value={query}
        autoFocus={true}
        onChangeText={setQuery}
      />
      <SearchResults query={debouncedQuery} isTyping={query.trim() !== debouncedQuery} type={type} />
    </ScrollAppView>
  );
}

function SearchResults({ query, isTyping = false, type = 'default' }: { query: string, isTyping?: boolean, type?: string }) {
  const { t } = useTranslation();
  const {
    isPending,
    isFetching,
    isError,
    isSuccess,
    error,
    data,
  } = useLocations({ 
    query: query ?? '',
    addresses: false,
    results: 20,
    enabled: !!query 
  });
  const location = useLocation();
  const stopsEnabled = !!(
    (location?.isSuccess ?? false) &&
    location?.data?.latitude &&
    location?.data?.longitude
  )
  const stops = useStops({
    latitude: location?.data?.latitude,
    longitude: location?.data?.longitude,
    results: 20,
    enabled: stopsEnabled,
  });

  return (
    <>
        {query !== '' &&
          <>
            {isError &&
              <Card className='bg-muted overflow-hidden relative color-primary p-4 flex-column gap-4 justify-center items-center'>
                <Text className='color-primary/50 text-2xl'>{t('search.errors.departuresTitle')}</Text>
                <Text className='color-primary/50 text-md'>{t('search.errors.tryAgainLater')}</Text>
                <Text className='color-primary/50 text-md'>{t('search.errors.details', { details: error.message })}</Text>
              </Card>
            }
            {isPending &&
              <Card className='bg-muted overflow-hidden relative color-primary pr-2 flex-row gap-2 justify-center items-center h-32'>
                <Text className='color-primary/50 text-2xl'>{t('search.loadingResults')}</Text>
              </Card>
            }
            {isSuccess && data?.length > 0 &&
              <View className='flex flex-col gap-2'>
              <Text className='color-primary mb-4 text-2xl font-bold'>{t('search.results', { icon: isFetching ? '↺' : '' })}</Text>
                {data.map((result, index) => (
                  <Animated.View
                    key={result?.id ?? `result-${index}`}
                    layout={LinearTransition.duration(150)}
                    entering={FadeInDown.duration(160).delay(Math.min(index * 20, 160))}
                    exiting={FadeOut.duration(120)}
                    className="w-full"
                  >
                    <StopRow name={result.name ?? '?'} stopId={result?.id ?? ''} shouldNavigate={type === 'default'} />
                  </Animated.View>
                ))}
              </View>
            }
          </>
        }
        {query === '' &&
          <>
            {location.isError &&
              <Card className='bg-muted overflow-hidden relative color-primary p-4 flex-column gap-4 justify-center items-center'>
                <Text className='color-primary/50 text-2xl'>{t('search.errors.locationTitle')}</Text>
                <Text className='color-primary/50 text-md'>{t('search.errors.locationMessage')}</Text>
                <Text className='color-primary/50 text-md'>{t('search.errors.details', { details: location.error.message })}</Text>
              </Card>
            }
            {stops.isError &&
              <Card className='bg-muted overflow-hidden relative color-primary p-4 flex-column gap-4 justify-center items-center'>
                <Text className='color-primary/50 text-2xl'>{t('search.errors.stopsTitle')}</Text>
                <Text className='color-primary/50 text-md'>{t('search.errors.details', { details: stops.error.message })}</Text>
              </Card>
            }
            {(stops.isPending || location.isPending) &&
              <Card className='bg-muted overflow-hidden relative color-primary pr-2 flex-row gap-2 justify-center items-center h-32'>
                <Text className='color-primary/50 text-2xl'>{t('search.loadingNearby')}</Text>
              </Card>
            }
            {stops.isSuccess && stops.data?.length > 0 &&
              <View className='flex flex-col gap-2'>
                <Text className='color-primary mb-4 text-2xl font-bold'>{t('search.nearbyStops')}</Text>
                {stops.data.map((result, index) => (
                  <Animated.View
                    key={result?.id ?? `nearby-${index}`}
                    layout={LinearTransition.duration(150)}
                    entering={FadeInDown.duration(160).delay(Math.min(index * 20, 160))}
                    exiting={FadeOut.duration(120)}
                    className="w-full"
                  >
                    <StopRow name={result.name ?? '?'} stopId={result?.id ?? ''} shouldNavigate={type === 'default'} />
                  </Animated.View>
                ))}
              </View>
            }
          </>
        }
    </>
  );
}
