import { View, Text } from "react-native";
import { vars } from 'nativewind';

function Element(props: { label: string, isFirst?:boolean, on?: boolean, loaded?: number }) {
  const circle = 'border border-muted border-8 w-8 h-8 rounded-full';
  const line = 'border border-muted border-4 w-0 rounded-full';
  const lineMinBottom = 20;
  const lineMaxHeight = 96;
  const lineMinHeight = 9;
  const lineHeight = (props.loaded ?? 0) * lineMaxHeight;
  const lineBottom = lineMinBottom + lineMaxHeight - (props.loaded ?? 0) * lineMaxHeight
  console.log("loaded:", props.label , (props.loaded ?? 0) * lineMaxHeight);
  return (
    <View className={`flex flex-row h-32 w-64 gap-4 justify-start items-center`} style={vars({ 
      '--stop-element-max-height': lineMaxHeight,
      '--stop-element-height': lineHeight,
      '--stop-element-bottom': lineBottom,
    })}>
      <View className={`flex flex-col w-8 h-8 gap-4 justify-center items-center`}>
        { !props.isFirst && 
          <View className={`absolute bottom-[20px] ${line} h-[--stop-element-max-height]`}></View> }
        { !props.isFirst && (lineHeight > lineMinHeight) && 
          <View className={`absolute bottom-[--stop-element-bottom] ${line} h-[--stop-element-height] bg-green-400 border-green-400  `}></View> }
        <View className={`absolute inset-0 z-50 ${circle} ${props.on ? ' border-green-400' : ''} `}></View>
      </View>
      <Text className={`${props.on ? 'color-primary' : 'color-muted'} text-4xl`}>{props.label}</Text>
    </View>
  );
}

type Status = {
  label: string;
  loaded: number;
}

export function StartLoader(props: { statuses: Status[] }) {
  // const statuses = [
  //   { label: 'Location', loaded: 0 },
  //   { label: 'Stop', loaded: 0 },
  //   { label: 'Departures', loaded: 0 },
  // ]

  return (
    <View className='flex flex-col-reverse justify-center items-center py-16'>
      { props.statuses.map((status, index) => 
        <Element 
          key={index} 
          label={status.label} 
          on={status.loaded === 1} 
          isFirst={index === 0}
          loaded={((props.statuses?.[index-1]?.loaded ?? 1) === 1) ? status.loaded : 0}
        />)
        .reverse() }
    </View>
  )
}