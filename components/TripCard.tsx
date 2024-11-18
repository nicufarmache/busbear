import { View, Text } from "react-native";
import { Card } from "./basic/Card"
import { vars } from 'nativewind';
import { formatTime } from "@/lib/time";
import { useState } from "react";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

type CardProps = {
  type?: 'small' | 'large',
  hasMargin?: boolean,
  color?: string,
  product?: string,
  name?: string,
  direction?: string,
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
  name = '?',
  direction = '?',
  prognosis = null,
  cancelled = false,
  time = ['?'],
  debug,
  onPress
}: CardProps) {
  const [ showDebug, setShowDebug ] = useState(true);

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
        <View className={`shrink-0 flex flex-row items-center pl-2 gap-1 ${ifLarge('pb-4')}`}>
          { !prognosis && <MaterialCommunityIcons className="color-primary opacity-20" name="signal-off" size={16} /> }
          <Text className={`color-primary ${ifLarge('text-3xl', 'text-2xl')} font-bold ${cancelled ? 'line-through' : ''}`}>{formatTime(time[0])}</Text>
        </View>      
        <View className="absolute bottom-2 right-2 flex-row gap-2">
          {time
            .slice(1, 4)
            .map((time) => formatTime(time, false))
            .filter(time => time)
            .map((time, index) => <Text key={index} className={`color-primary text-s font-bold opacity-50`}>{time}</Text>)}
        </View>
        { showDebug && debug && debug.length > 0 && 
          <View className={`absolute ${ifLarge('bottom-1 left-12', '-bottom-0.5 left-6')} flex-row gap-2`}>
            {debug.map((text, index) => <Text key={index} className={`color-primary ${ifLarge('text-s', 'text-xs')} font-bold opacity-20`}>{text}</Text>)}
          </View>
        }
      </Card>
    </View>
  )
}