import { Card } from '@/components/basic/Card';
import { FilterBar } from '@/components/FilterBar';
import { ScrollAppView } from '@/components/ScrollAppView';
import { TripCard } from '@/components/TripCard';
import { FavoritesContext } from '@/contexts/Favorites';
import { useTranslation } from '@/contexts/I18n';
import { useAppColorScheme } from '@/hooks/useAppColorScheme';
import { useDepartures } from '@/hooks/useDepartures';
import { Favorite } from '@/hooks/useFavorites';
import { useStop } from '@/hooks/useStop';
import { useTrip } from '@/hooks/useTrip';
import { cleanStopName } from '@/lib/api';
import { getColor } from '@/lib/colors';
import { sortBy } from '@/lib/sort';
import { formatTimeAbsolute, getMinutesDiff } from '@/lib/time';
import { unique } from '@/lib/unique';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useQueryClient } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { useLocalSearchParams, useNavigation, useRouter } from 'expo-router';
import { useContext, useMemo, useState } from 'react';
import { Pressable, RefreshControl, Text, View } from 'react-native';

import Animated, { FadeInDown, FadeOut, LinearTransition } from 'react-native-reanimated';

export default function StopScreen() {
  const {
    stopId,
    arriveAt,
    initialWhen,
    fromLine,
    fromColor,
    fromPlatform,
    fromTripId,
    filterLine,
  } = useLocalSearchParams<{
    stopId: string;
    arriveAt?: string;
    initialWhen?: string;
    fromLine?: string;
    fromColor?: string;
    fromPlatform?: string;
    fromTripId?: string;
    filterLine?: string;
  }>();

  const [selected, setSelected] = useState<string[]>(() => (filterLine ? [filterLine] : []));
  const [arrivalDismissed, setArrivalDismissed] = useState(false);
  const { favorites, addFavorite, removeFavorite } = useContext(FavoritesContext);
  const queryClient = useQueryClient();
  const router = useRouter();
  const navigation = useNavigation();
  const { t } = useTranslation();
  const stop = useStop({ id: stopId ?? '', enabled: !!stopId });

  const isArrivalMode = !!arriveAt && !arrivalDismissed;

  const originTrip = useTrip({
    id: fromTripId ?? '',
    enabled: isArrivalMode && !!fromTripId,
  });

  const liveArrival = useMemo(() => {
    if (!isArrivalMode || !arriveAt) return null;
    const stopovers = originTrip.data?.trip?.stopovers as any[] | undefined;
    const match = stopovers?.find((s: any) => s?.stop?.id === stopId);
    const liveTime: string = match?.arrival ?? match?.departure ?? arriveAt;
    const delaySeconds = typeof match?.arrivalDelay === 'number'
      ? match.arrivalDelay
      : (typeof match?.departureDelay === 'number' ? match.departureDelay : 0);
    const delayMinutes = Math.round(delaySeconds / 60);
    const platform: string | undefined = match?.arrivalPlatform ?? match?.platform ?? fromPlatform;
    return {
      time: liveTime,
      delayMinutes,
      platform,
    };
  }, [isArrivalMode, arriveAt, originTrip.data, stopId, fromPlatform]);

  const starred = favorites?.find((favorite: Favorite) => favorite.stopId === stopId) !== undefined;

  const { 
    isPending,
    isError,
    isSuccess,
    error,
    data,
  } = useDepartures({
    stopId,
    when: isArrivalMode ? (initialWhen ?? arriveAt) : undefined,
    enabled: !!stopId,
  });

  const onFavoritePress = () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {}
    if (!stopId) return;
    if (starred) {
      removeFavorite(stopId);
    } else {
      const stopName = stop.data?.name || (data as any)?.departures?.[0]?.stop?.name || 'Stop';
      addFavorite({ name: cleanStopName(stopName), stopId });
    }
  };

  function onTripPress(tripId: string) {
    router.push(`/trip/${tripId}`);
  }

  function onBackPress() {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      router.replace('/');
    }
  }

  function onLocatePress() {
    console.log('>>> ON_LOCATE_PRESS triggered in stop screen');
    queryClient.resetQueries({ queryKey: ['location'] });
    queryClient.resetQueries({ queryKey: ['fast-start'] });
    queryClient.resetQueries({ queryKey: ['stops'] });
    queryClient.resetQueries({ queryKey: ['departures'] });
    router.replace('/find-closest');
  }

  function onRefetchPress() {
    if (stopId) {
      queryClient.invalidateQueries({ queryKey: ['departures', stopId] });
      queryClient.invalidateQueries({ queryKey: ['stop', stopId] });
    }
    if (isArrivalMode && fromTripId) {
      queryClient.invalidateQueries({ queryKey: ['trip', fromTripId] });
    }
  }

  const processedDepartures = useMemo(() => {
    const liveArriveAt = liveArrival?.time;
    return (data?.departures as any[])
    ?.filter((trip: any) => !!trip.when)
    ?.filter((trip: any) => {
      if (!isArrivalMode || !liveArriveAt) return true;
      if (fromTripId && trip.tripId === fromTripId) return false;
      return getMinutesDiff(trip.when, liveArriveAt) >= 0;
    })
    ?.reduce((acc: any[], newTrip: any) => {
      const firstIndex = acc.findIndex((trip: any) => (trip.line?.name === newTrip.line?.name && trip.directionFlag === newTrip.directionFlag))
      const isFirst = firstIndex === -1;
      const isCanceled = newTrip.cancelled === true;
      if (!isFirst && !isCanceled) {
        acc[firstIndex].extraTimes ??= [];
        acc[firstIndex].extraTimes.push(newTrip.when);
      }
      acc.push({... newTrip, isFirst});
      return acc;
    }, [] as any[])
    ?.sort((a: any, b: any) => (b.isFirst ? 1 : 0) - (a.isFirst ? 1 : 0));
  }, [data, isArrivalMode, liveArrival, fromTripId]);

  const lineList = useMemo(() => {
    const groupedByName = unique(processedDepartures ?? [], (trip: any) => trip.line?.name);
    groupedByName.sort(sortBy([(trip: any) => trip.line?.name, (trip: any) => trip.line?.product]));
    return groupedByName.map((trip: any) => ({
      name: trip.line?.name,
      label: trip.line?.name,
      color: getColor(trip.line),
      hidden: /(IC|ICE|EC)\.*/.test(trip.line?.name),
      type: trip.line?.product,
    }));
  }, [processedDepartures]);

  const filteredDepartures = useMemo(() => 
    processedDepartures
      ?.filter((trip: any) => selected.length === 0 || selected.includes(trip.line.name))
  , [processedDepartures, selected]);

  const firstSmallCardIndex = useMemo(() => filteredDepartures?.findIndex((trip: any) => !trip.isFirst), [filteredDepartures]);
  const showMaxItems = useMemo(() => Math.max((firstSmallCardIndex ?? 0) + 10, 40), [firstSmallCardIndex])

  const { isDarkColorScheme } = useAppColorScheme();
  const iconColor = isDarkColorScheme ? '#fafafa' : '#09090b';

  return (
    <ScrollAppView 
      header={
        <View className="flex flex-row items-center gap-2">
          {navigation.canGoBack() && (
            <Pressable
              onPress={onBackPress}
              className="p-2 -ml-1 rounded-full active:opacity-60 items-center justify-center"
              accessibilityLabel={t('stop.actions.goBack')}
            >
              <MaterialIcons name="arrow-back" size={24} color={iconColor} />
            </Pressable>
          )}
          <Text className='color-primary text-2xl font-bold flex-1' numberOfLines={1}>
            {stop.isSuccess ? cleanStopName(stop.data?.name ?? '???') : '...'}
          </Text>
          <Pressable
            onPress={onFavoritePress}
            className="p-2.5 rounded-full bg-muted border border-border/40 active:opacity-60 items-center justify-center"
            accessibilityLabel={t('stop.actions.toggleFavorite')}
          >
            <MaterialIcons
              name={starred ? 'star' : 'star-border'}
              size={20}
              color={starred ? '#eab308' : iconColor}
            />
          </Pressable>
          <Pressable
            onPress={onLocatePress}
            className="p-2.5 rounded-full bg-muted border border-border/40 active:opacity-60 items-center justify-center"
            accessibilityLabel={t('stop.actions.findNearest')}
          >
            <MaterialIcons name="my-location" size={20} color={iconColor} />
          </Pressable>
        </View>
      }
      refreshControl={<RefreshControl refreshing={false} onRefresh={onRefetchPress} />}
    >
      { isArrivalMode && liveArrival && (
        <View className="flex-row items-center justify-between bg-muted border border-border/40 rounded-xl px-3 py-2 mb-3 gap-2">
          <View className="flex-row items-center gap-2 flex-1 min-w-0">
            {!!fromLine && (
              <View
                style={{ backgroundColor: fromColor ?? '#333333' }}
                className="px-2 py-0.5 rounded shrink-0"
              >
                <Text className="text-white text-xs font-bold">{fromLine}</Text>
              </View>
            )}
            <Text className="color-primary text-sm font-medium tabular-nums flex-shrink" numberOfLines={1}>
              {t('stop.arrival.arrivingAt', { time: formatTimeAbsolute(liveArrival.time) })}
              {liveArrival.delayMinutes > 0 ? ` (+${liveArrival.delayMinutes})` : ''}
              {liveArrival.platform ? ` · ${t('time.track')} ${liveArrival.platform}` : ''}
            </Text>
          </View>
          <Pressable
            onPress={() => setArrivalDismissed(true)}
            className="p-1 rounded-full bg-background border border-border/40 active:opacity-60 items-center justify-center shrink-0"
            accessibilityLabel={t('stop.arrival.clear')}
          >
            <MaterialIcons name="close" size={16} color={iconColor} />
          </Pressable>
        </View>
      )}
      { lineList.length > 1 &&  
        <FilterBar
          elements={lineList}
          initialSelected={filterLine ? [filterLine] : undefined}
          onChange={(selected) => setSelected(selected)}
        /> }
      { isError && 
        <Card className='bg-muted overflow-hidden relative color-primary p-4 flex-column gap-4 justify-center items-center'>
          <Text className='color-primary/50 text-2xl'>{t('stop.errors.title')}</Text>
          <Text className='color-primary/50 text-md'>{t('stop.errors.tryAgainLater')}</Text>
          <Text className='color-primary/50 text-md'>{t('stop.errors.details', { details: error.message })}</Text>
        </Card>
      }
      { isSuccess && filteredDepartures
          ?.slice(0, showMaxItems)
          ?.map((trip: any, index: number) => 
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
              platform={!(['subway','tram','bus'].includes(trip.line.product)) ? (trip.platform || undefined) : undefined}
              product={trip.line.product}
              color={getColor(trip.line).toUpperCase()}
              cancelled={trip.cancelled === true}
              prognosis={trip.prognosisType ?? null}
              time={[trip.when, ...trip.extraTimes ?? []]}
              referenceTime={isArrivalMode ? liveArrival?.time : undefined}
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