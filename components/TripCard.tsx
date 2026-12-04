import { useTranslation } from "@/contexts/I18n";
import { cleanStopName } from "@/lib/api";
import { formatTime, formatTimeAbsolute, formatTransferWait, getMinutesDiff } from "@/lib/time";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Text, View } from "react-native";
import { Card } from "./basic/Card";

type CardProps = {
  type: 'large' | 'small',
  hasMargin?: boolean,
  name: string,
  direction?: string,
  directionFlag?: string,
  platform?: string,
  product?: string,
  color?: string,
  cancelled?: boolean,
  prognosis?: string | null,
  time?: string[],
  referenceTime?: string,
  onPress?: () => void
}

const TIGHT_TRANSFER_MINUTES = 3;

export function TripCard ({
  type = 'small',
  hasMargin = false,
  name = '?',
  color = '#777777',
  direction = '',
  directionFlag = '',
  platform = '',
  prognosis = null,
  cancelled = false,
  time = ['?'],
  referenceTime,
  onPress
}: CardProps) {
  const { t } = useTranslation();
  const ifLarge = (large: string, small?:string) => (type === 'large' ? large: small ?? '');
  const ifLongName = (large: string, small?:string) => (name.length > 3 ? large: small ?? '');

  const isTransferMode = !!referenceTime && time[0] !== '?';
  const transferDiff = isTransferMode ? getMinutesDiff(time[0], referenceTime!) : null;
  const showTransferClockSubtext = isTransferMode && transferDiff !== null && transferDiff < 60;
  const isTightTransfer = isTransferMode && transferDiff !== null && transferDiff >= 0 && transferDiff <= TIGHT_TRANSFER_MINUTES;
  const primaryTimeText = isTransferMode
    ? formatTransferWait(time[0], referenceTime!, true)
    : formatTime(time[0], true, t('time.now'));

  function onPressHandler() {
    if (onPress) onPress();
  }

  return (
    <Card onPress={onPressHandler} className={`bg-muted overflow-hidden relative color-primary pr-2 flex-row gap-2 justify-center items-center ${ifLarge('h-20', 'h-10')} ${hasMargin ? 'mt-8' : ''}`}>
      <View 
        style={{ backgroundColor: color }} 
        className={`h-full ${ifLarge('w-28', 'w-16')} max-w-40 shrink-0 flex justify-center items-center`}
      >
        <Text className={`text-white ${ifLarge(ifLongName('text-4xl','text-5xl android:pt-2'), 'text-2xl')} font-bold text-center`}>{name}</Text>
      </View>
      <View className={`flex-grow ${ifLarge('px-1')} flex justify-center basis-0 shrink-1 min-w-0 overflow-hidden`}>
        <Text className={`color-primary ${ifLarge('text-2xl line-clamp-2', 'text-lg line-clamp-1')} font-normal`}>{cleanStopName(direction)}</Text>
      </View>
      <View className={`shrink-0 flex flex-row items-center pl-2 gap-0 ${ifLarge('pb-4')}`}>
        { !prognosis && <MaterialCommunityIcons className="color-primary opacity-20" name="signal-off" size={16} /> }
        {!(type === 'large') && !!platform && <Text className={`color-primary text-lg opacity-40`}>{t('time.track')} </Text>}
        {!(type === 'large') && !!platform && <Text className={`color-track-foreground text-lg bg-track font-bold rounded-full mr-2`}> {platform} </Text>}
        {!(type === 'large') && showTransferClockSubtext && (
          <Text className="color-primary text-xs opacity-40 mr-2 tabular-nums">
            {formatTimeAbsolute(time[0])}
          </Text>
        )}
        <Text className={`${isTightTransfer ? 'text-amber-500' : 'color-primary'} ${ifLarge('text-3xl', 'text-2xl')} font-bold tabular-nums ${cancelled ? 'line-through' : ''}`}>{primaryTimeText}</Text>
      </View>      
      <View className="absolute bottom-1 right-1 flex-row gap-0 p-1 items-center">
        {(type === 'large') && showTransferClockSubtext && (
          <Text className="color-primary text-xs font-semibold opacity-50 tabular-nums">
            {formatTimeAbsolute(time[0])}
          </Text>
        )}
        {(type === 'large') && time
          .slice(1, 4)
          .map((extra) => isTransferMode ? formatTransferWait(extra, referenceTime!, false) : formatTime(extra, false, t('time.now')))
          .filter(formatted => formatted)
          .map((formatted, index) => <Text key={index} className={`color-primary text-xs font-bold opacity-20 pl-2 tabular-nums`}>{formatted}</Text>)}
        {(type === 'large') && !!platform && <Text className={`color-primary text-xs ml-2 opacity-60`}> {t('time.track')} </Text>}
        {(type === 'large') && !!platform && <Text className={`color-track-foreground text-xs bg-track font-bold rounded-full`}> {platform} </Text>}
      </View>
      <View className={`absolute ${ifLarge('bottom-1 left-12', '-bottom-0.5 left-6')} flex-row gap-2`}>
        <Text className={`color-primary ${ifLarge('text-xs', 'text-xs')} font-bold opacity-40`}>{directionFlag === '1' ? '←' : (directionFlag === '2' ? '→' : '')}</Text>
      </View>
    </Card>
  )
}