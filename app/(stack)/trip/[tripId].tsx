import { Card } from '@/components/basic/Card';
import { ScrollAppView } from '@/components/ScrollAppView';
import { StopConnectionsPreview } from '@/components/StopConnectionsPreview';
import { Timeline } from '@/components/Timeline';
import { useTranslation } from '@/contexts/I18n';
import { useAppColorScheme } from '@/hooks/useAppColorScheme';
import { useTrip } from '@/hooks/useTrip';
import { cleanStopName } from '@/lib/api';
import { getColor } from '@/lib/colors';
import { formatTimeAbsolute, isInInterval } from '@/lib/time';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useQueryClient } from '@tanstack/react-query';
import { Link, useLocalSearchParams, useNavigation, useRouter } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { LayoutChangeEvent, Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';

function clamp(min: number, max: number, value: number) {
  return Math.min(Math.max(min, value), max);
}

function getStopoverTime (stopover: any): string  {
  return stopover?.departure ?? stopover?.arrival ?? '2099-01-01T00:00:00.000Z';
}

function getStopoverArrivalTime (stopover: any): string {
  return stopover?.arrival ?? stopover?.departure ?? '2099-01-01T00:00:00.000Z';
}

export default function TripScreen() {
  const { isDarkColorScheme } = useAppColorScheme();
  const iconColor = isDarkColorScheme ? '#fafafa' : '#09090b';
  const queryClient = useQueryClient();
  const router = useRouter();
  const navigation = useNavigation();
  const { t } = useTranslation();
  const [ height, setHeight ] = useState(0);
  const [ insideHeight, setInsideHeight ] = useState(0);
  const [ expandedStopIds, setExpandedStopIds ] = useState<string[]>([]);
  const hasAutoScrolledRef = useRef(false);
  const timeoutIdRef = useRef<ReturnType<typeof setTimeout> | null>(null);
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
    if (tripId) {
      queryClient.invalidateQueries({ queryKey: ['trip', tripId] });
    }
  }

  function onBackPress() {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      router.replace('/');
    }
  }

  function onLocatePress() {
    queryClient.resetQueries({ queryKey: ['location'] });
    queryClient.resetQueries({ queryKey: ['fast-start'] });
    queryClient.resetQueries({ queryKey: ['stops'] });
    queryClient.resetQueries({ queryKey: ['departures'] });
    router.replace('/find-closest');
  }

  function onScrollViewLayout(e: LayoutChangeEvent) {
    setHeight(e.nativeEvent.layout.height);
  }

  function onScrollInsideViewLayout(e: LayoutChangeEvent) {
    setInsideHeight(e.nativeEvent.layout.height);
  }

  useEffect(() => {
    if (!hasAutoScrolledRef.current && scrolViewRef.current && height && insideHeight && position > 0) {
      if (timeoutIdRef.current) {
        clearTimeout(timeoutIdRef.current);
      }
      timeoutIdRef.current = setTimeout(() => {
        const itemHeight = 64;
        const targetOffset = (position - 1) * itemHeight - (height / 2) + (itemHeight / 2);
        const maxScroll = Math.max(0, insideHeight - height);
        const clampedOffset = clamp(0, maxScroll, targetOffset);

        scrolViewRef.current?.scrollTo({
          y: clampedOffset,
          animated: true,
        });
        hasAutoScrolledRef.current = true;
      }, 500);
    }
    return () => {
      if (timeoutIdRef.current) {
        clearTimeout(timeoutIdRef.current);
      }
    };
  }, [position, height, insideHeight]);

  function toggleStopExpanded(stopKey: string) {
    setExpandedStopIds((prev) =>
      prev.includes(stopKey) ? prev.filter((id) => id !== stopKey) : [...prev, stopKey]
    );
  }

  function renderItem(stopover: any, index: number, here?: boolean) {
    const isPast = position > index + 1;
    const time = getStopoverArrivalTime(stopover);
    const stopKey = `${stopover.stop.id}-${index}`;
    const isExpanded = expandedStopIds.includes(stopKey);

    if (isPast) {
      return (
        <Link asChild href={`/stop/${stopover.stop.id}`} key={stopKey} className='flex-1'>
          <Pressable className='flex-1 flex-row justify-between h-full items-center pl-3 pr-1'>
            <Text
              className='color-primary/30 text-xl flex-1 mr-3'
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {cleanStopName(stopover.stop.name)}
            </Text>
            <Text className='color-primary/30 text-xl shrink-0 tabular-nums'>
              {formatTimeAbsolute(time)}
            </Text>
          </Pressable>
        </Link>
      );
    }

    return (
      <Pressable
        key={stopKey}
        onPress={() => toggleStopExpanded(stopKey)}
        className='flex-1 flex-row justify-between h-full items-center pl-3 pr-1 active:opacity-60'
      >
        <Text
          className={`${here || isExpanded ? 'color-primary font-semibold' : 'color-primary/65'} text-xl flex-1 mr-3`}
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {cleanStopName(stopover.stop.name)}
        </Text>
        <View className='flex-row items-center gap-2.5 shrink-0'>
          <MaterialIcons
            name="swap-horiz"
            size={18}
            color={iconColor}
            style={{ opacity: isExpanded ? 0.9 : 0.35 }}
          />
          <Text className={`${here || isExpanded ? 'color-primary font-semibold' : 'color-primary/65'} text-xl tabular-nums`}>
            {formatTimeAbsolute(time)}
          </Text>
        </View>
      </Pressable>
    );
  }

  function renderExpanded(stopover: any, index: number) {
    const isPast = position > index + 1;
    if (isPast) return null;
    const stopKey = `${stopover.stop.id}-${index}`;
    if (!expandedStopIds.includes(stopKey)) return null;

    const line = data?.trip?.line;
    const platform = stopover?.arrivalPlatform ?? stopover?.platform ?? undefined;

    return (
      <StopConnectionsPreview
        stopId={stopover.stop.id}
        arriveAt={getStopoverArrivalTime(stopover)}
        currentTripId={tripId ?? ''}
        fromLine={line?.name}
        fromColor={line ? getColor(line) : undefined}
        fromPlatform={platform}
      />
    );
  }

  return (
    <ScrollAppView
      header={
        <View className='flex flex-col gap-2'>
          { isError && 
            <Card className='bg-muted overflow-hidden relative color-primary p-4 flex-column gap-4 justify-center items-center'>
              <Text className='color-primary/50 text-2xl'>{t('trip.errors.title')}</Text>
              <Text className='color-primary/50 text-md'>{t('trip.errors.tryAgainLater')}</Text>
              <Text className='color-primary/50 text-md'>{t('trip.errors.details', { details: error.message })}</Text>
            </Card>
          }
          { isPending &&
            <Card className='bg-muted overflow-hidden relative color-primary pr-2 flex-row gap-2 justify-center items-center h-32'>
              <Text className='color-primary/50 text-2xl'>Loading...</Text>
            </Card>
          }
          { isSuccess && data.trip?.stopovers && (data.trip.stopovers?.length ?? 0) > 0 &&
            <View className="flex flex-row items-center gap-2 mb-2">
              <Pressable
                onPress={onBackPress}
                className="p-2 -ml-1 rounded-full active:opacity-60 items-center justify-center"
                accessibilityLabel={t('trip.actions.goBack')}
              >
                <MaterialIcons name="arrow-back" size={24} color={iconColor} />
              </Pressable>
              <Text className='color-primary text-2xl font-bold flex-1' numberOfLines={1}>
                {data.trip.line?.name} {cleanStopName(data.trip.direction)}
              </Text>
              <Pressable
                onPress={onLocatePress}
                className="p-2.5 rounded-full bg-muted border border-border/40 active:opacity-60 items-center justify-center"
                accessibilityLabel={t('trip.actions.findNearest')}
              >
                <MaterialIcons name="my-location" size={20} color={iconColor} />
              </Pressable>
            </View>
          }
        </View>
      }
      scrolViewRef={scrolViewRef}
      onLayout={onScrollViewLayout}
      refreshControl={<RefreshControl refreshing={false} onRefresh={onRefetchPress} />}
    >
      { isSuccess && data.trip?.stopovers && (data.trip.stopovers?.length ?? 0) > 0 &&
        <View onLayout={onScrollInsideViewLayout} className="px-1 pt-1">
          <Timeline
            statuses={data.trip.stopovers}
            position={position}
            renderItem={renderItem}
            renderExpanded={renderExpanded}
          />
        </View>
      }
    </ScrollAppView>
  );
}