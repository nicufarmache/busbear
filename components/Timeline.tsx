import { vars } from 'nativewind';
import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { Text, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';

export type RenderItem<T> = (item: T, index: number, here?: boolean, big?: boolean) => ReactNode;

function getItemLabel(item: unknown): string {
  if (item && typeof item === 'object' && 'label' in item) {
    const label = (item as { label?: unknown }).label;
    return typeof label === 'string' ? label : '';
  }
  return '';
}

function defaultRenderItem<T>(item: T, index: number, here?: boolean, big?: boolean): ReactNode {
  return <Text className={`${here ? 'color-primary' : 'color-primary/50'}  ${big ? 'text-4xl' : 'text-xl'}`}>{getItemLabel(item)}</Text>
}

function Element<T>(props: { 
  item: T,
  index: number,
  isFirst?:boolean,
  on?: boolean,
  loaded?: number,
  here?: boolean,
  big?: boolean 
  renderItem: RenderItem<T>
}) {
  const big = props.big === true;
  const circle = big ? 'border border-8 w-8 h-8 rounded-full' : 'border border-4 w-4 h-4 rounded-full';
  const line = big ? 'border border-4 w-0 rounded-full' : 'border border-2 w-0 rounded-full';
  const lineMaxHeight = big ? 96 : 48;
  const lineHeight = (props.loaded ?? 0) * lineMaxHeight;
  const lineTop = (big ? 4 : 2) - lineMaxHeight;

  const pulseScale = useSharedValue(1);

  useEffect(() => {
    if (props.here) {
      pulseScale.value = withRepeat(
        withSequence(
          withTiming(1.2, { duration: 750 }),
          withTiming(1.0, { duration: 750 })
        ),
        -1,
        true
      );
    } else {
      pulseScale.value = 1;
    }
  }, [props.here, pulseScale]);

  const animatedCircleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  return (
    <View className={`flex flex-row ${big ? 'web:h-[112px] native:h-32 gap-4  w-64 ' : 'web:h-[56px] native:h-16 gap-2 w-full px-0'} justify-start items-center`} style={vars({ 
      '--stop-element-max-height': `${lineMaxHeight}px`,
      '--stop-element-height': `${lineHeight}px`,
      '--stop-element-top': `${lineTop}px`,
    })}>
      <View className={`flex flex-col ${big ? 'w-8 h-8 gap-4' : 'w-4 h-4 gap-2'}  justify-center items-center`}>
        { !props.isFirst && 
          <View key='background' className={`${line} absolute top-[--stop-element-top] h-[--stop-element-max-height] border-muted`}></View> }
        { !props.isFirst && 
          <View key='foreground' className={`${line} absolute top-[--stop-element-top] h-[--stop-element-height] ${lineHeight === 0 ? 'opacity-0':''} bg-green-400 border-green-400`}></View> }
        <Animated.View style={props.here ? animatedCircleStyle : undefined} className={`absolute inset-0 z-50 ${circle} ${props.on || props.here ? ' border-green-400' : 'border-muted'} `}></Animated.View>
      </View>
      { props.renderItem(props.item, props.index, props.here, props.big) }
    </View>
  );
}

export function Timeline<T>(props: { 
  statuses: T[],
  position: number,
  big?: boolean,
  renderItem?: RenderItem<T>,
}) {
  const statuses = props.statuses.map((item, index) => ({ 
    item,
    here: (props.position >= index + 1 ) && (props.position < index + 2),
    loaded: (props.position < index) ? 0 : (props.position > index + 1) ?  1 : props.position - index,
  }));

  return (
    <View className={`flex flex-col-reverse justify-center items-center ${props.big ? 'py-16' : ''}`}>
      { statuses.map((status, index) => 
        <Element 
          key={index} 
          item={status.item} 
          index={index}
          on={status.loaded === 1} 
          here={status.here}
          isFirst={index === 0}
          loaded={status.loaded}
          big={props.big}
          renderItem={props.renderItem ?? defaultRenderItem}
        />)
        .reverse() }
    </View>
  )
}