import { formatTime } from "@/lib/time";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { vars } from 'nativewind';
import { useState } from "react";
import { Text, View } from "react-native";
import { Card } from "./basic/Card";

type CardProps = {
  type?: 'small' | 'large',
  hasMargin?: boolean,
  color?: string,
  product?: string,
  name?: string,
  direction?: string,
  directionFlag?: string,
  platform?: string,
  prognosis?: string | null,
  cancelled: boolean,
  time?: string[],
  debug?: string[],
  onPress?: () => void,
}

export function TripCard ({
  type = 'small',
  hasMargin = false,
  color = '#770000',
  product = 'bus',
  name = '',
  direction = '',
  directionFlag = '',
  platform = '',
  prognosis = null,
  cancelled = false,
  time = ['?'],
  onPress
}: CardProps) {
  const [ showDebug ] = useState(true);

  const ifLarge = (large: string, small?:string) => (type === 'large' ? large: small ?? '');
  const ifLongName = (large: string, small?:string) => (name.length > 3 ? large: small ?? '');

  function onPressHandler() {
    if (onPress) onPress();
  }

  return (
    <View style={vars({ 
      '--trip-card-color': color,
    })} >
      <Card onPress={onPressHandler} className={`bg-muted overflow-hidden relative color-primary pr-2 flex-row gap-2 justify-center items-center ${ifLarge('h-20', 'h-10')} ${hasMargin ? 'mt-8' : ''}`}>
        <View className={`h-full ${ifLarge('w-28', 'w-16')} max-w-40 shrink-0 flex justify-center items-center bg-[--trip-card-color]`}>
          <Text className={`text-white ${ifLarge(ifLongName('text-4xl','text-5xl android:pt-2'), 'text-2xl')} font-bold text-center`}>{name}</Text>
        </View>
        <View className={`flex-grow ${ifLarge('px-1')} flex justify-center basis-0 shrink-1 min-w-0 overflow-hidden`}>
          <Text className={`color-primary ${ifLarge('text-2xl line-clamp-2', 'text-lg line-clamp-1')} font-normal`}>{direction}</Text>
        </View>
        <View className={`shrink-0 flex flex-row items-center pl-2 gap-0 ${ifLarge('pb-4')}`}>
          { !prognosis && <MaterialCommunityIcons className="color-primary opacity-20" name="signal-off" size={16} /> }
          {!(type === 'large') && platform && <Text className={`color-primary text-lg opacity-40`}>tr.</Text>}
          {!(type === 'large') && platform && <Text className={`color-track-foreground text-lg bg-track font-bold rounded-full mr-2`}> {platform} </Text>}
          <Text className={`color-primary ${ifLarge('text-3xl', 'text-2xl')} font-bold ${cancelled ? 'line-through' : ''}`}>{formatTime(time[0])}</Text>
        </View>      
        <View className="absolute bottom-1 right-1 flex-row gap-0 p-1">
          {(type === 'large') && time
            .slice(1, 4)
            .map((time) => formatTime(time, false))
            .filter(time => time)
            .map((time, index) => <Text key={index} className={`color-primary text-s font-bold opacity-20 pl-2`}>{time}</Text>)}
          {(type === 'large') && platform && <Text className={`color-primary text-s ml-2 opacity-60`}> tr.</Text>}
          {(type === 'large') && platform && <Text className={`color-track-foreground text-s bg-track font-bold rounded-full`}> {platform} </Text>}
        </View>
        <View className={`absolute ${ifLarge('bottom-1 left-12', '-bottom-0.5 left-6')} flex-row gap-2`}>
          <Text className={`color-primary ${ifLarge('text-s', 'text-xs')} font-bold opacity-40`}>{directionFlag === '1' ? '←' : (directionFlag === '2' ? '→' : '')}</Text>
        </View>
      </Card>
    </View>
  )
}