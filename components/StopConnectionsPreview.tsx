import { useTranslation } from '@/contexts/I18n';
import { useAppColorScheme } from '@/hooks/useAppColorScheme';
import { useDepartures } from '@/hooks/useDepartures';
import { Departure } from '@/lib/api';
import { getColor } from '@/lib/colors';
import { formatTimeAbsolute, formatTransferWait, getMinutesDiff } from '@/lib/time';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

type StopConnectionsPreviewProps = {
  stopId: string;
  arriveAt: string;
  currentTripId: string;
  fromLine?: string;
  fromColor?: string;
  fromPlatform?: string;
};

const MAX_PREVIEW_ITEMS = 8;
const TIGHT_TRANSFER_MINUTES = 3;

export function StopConnectionsPreview({
  stopId,
  arriveAt,
  currentTripId,
  fromLine,
  fromColor,
  fromPlatform,
}: StopConnectionsPreviewProps) {
  const { t } = useTranslation();
  const { isDarkColorScheme } = useAppColorScheme();
  const router = useRouter();
  const [initialWhen] = useState(arriveAt);
  const iconColor = isDarkColorScheme ? '#fafafa' : '#09090b';

  const { isPending, isError, data } = useDepartures({
    stopId,
    when: initialWhen,
    results: 200,
    duration: 180,
    enabled: !!stopId,
  });

  const connections = useMemo(() => {
    const raw = (data?.departures ?? []) as Departure[];
    const seen = new Set<string>();
    const list: { departure: Departure; diffMins: number }[] = [];

    for (const dep of raw) {
      if (!dep.when || dep.cancelled === true) continue;
      if (dep.tripId && dep.tripId === currentTripId) continue;

      const diffMins = getMinutesDiff(dep.when, arriveAt);
      if (diffMins < 0) continue;

      const key = `${dep.line?.name ?? ''}|${dep.directionFlag ?? dep.direction ?? ''}`;
      if (seen.has(key)) continue;
      seen.add(key);

      list.push({ departure: dep, diffMins });
      if (list.length >= MAX_PREVIEW_ITEMS) break;
    }

    return list;
  }, [data, arriveAt, currentTripId]);

  function openStop(filterLine?: string) {
    const params: Record<string, string> = {
      arriveAt,
      initialWhen,
      fromTripId: currentTripId,
    };
    if (fromLine) params.fromLine = fromLine;
    if (fromColor) params.fromColor = fromColor;
    if (fromPlatform) params.fromPlatform = fromPlatform;
    if (filterLine) params.filterLine = filterLine;

    router.push({
      pathname: '/stop/[stopId]',
      params: { stopId, ...params },
    });
  }

  return (
    <View className="bg-muted border border-border/40 rounded-xl p-3.5 gap-3">
      {isPending && (
        <View className="flex-row items-center gap-2 py-1">
          <ActivityIndicator size="small" color={iconColor} />
          <Text className="color-primary/60 text-sm">{t('trip.connections.loading')}</Text>
        </View>
      )}

      {isError && (
        <Text className="color-primary/50 text-sm">{t('stop.errors.title')}</Text>
      )}

      {!isPending && !isError && connections.length === 0 && (
        <Text className="color-primary/50 text-sm">{t('trip.connections.none')}</Text>
      )}

      {!isPending && !isError && connections.length > 0 && (
        <View className="flex-row flex-wrap gap-2">
          {connections.map(({ departure, diffMins }, idx) => {
            const lineName = departure.line?.name ?? '?';
            const lineColor = getColor(departure.line);
            const isTight = diffMins <= TIGHT_TRANSFER_MINUTES;
            const waitText = formatTransferWait(departure.when!, arriveAt);

            return (
              <Pressable
                key={`${departure.tripId ?? lineName}-${idx}`}
                onPress={() => openStop(lineName)}
                className="flex-row items-center rounded-lg overflow-hidden bg-background border border-border/50 active:opacity-70"
              >
                <View style={{ backgroundColor: lineColor }} className="px-2 py-1">
                  <Text className="text-white text-xs font-bold">{lineName}</Text>
                </View>
                <Text
                  className={`px-2 py-1 text-xs font-bold tabular-nums ${
                    isTight ? 'text-amber-500' : 'color-primary'
                  }`}
                >
                  {waitText}
                </Text>
              </Pressable>
            );
          })}
        </View>
      )}

      <Pressable
        onPress={() => openStop()}
        className="flex-row items-center justify-between pt-2.5 border-t border-border/40 active:opacity-60"
      >
        <Text className="color-primary text-sm font-semibold">
          {t('trip.connections.allAt', { time: formatTimeAbsolute(arriveAt) })}
        </Text>
        <MaterialIcons name="chevron-right" size={18} color={iconColor} />
      </Pressable>
    </View>
  );
}
