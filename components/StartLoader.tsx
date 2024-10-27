import { View, Text } from "react-native";
import { vars } from 'nativewind';

function Element(props: { label: string, isFirst?:boolean, on?: boolean, loaded?: number, here?: boolean, }) {
  const circle = 'border border-8 w-8 h-8 rounded-full';
  const line = 'border border-4 w-0 rounded-full';
  const lineMaxHeight = 96;
  const lineMinHeight = 9;
  const lineHeight = (props.loaded ?? 0) * lineMaxHeight;
  const lineTop = 4 - lineMaxHeight;
  const isTooSmall = lineHeight < lineMinHeight;
  console.log("Height:", props.label, lineHeight);
  return (
    <View className={`flex flex-row h-32 w-64 gap-4 justify-start items-center`} style={vars({ 
      '--stop-element-max-height': lineMaxHeight,
      '--stop-element-height': lineHeight,
      '--stop-element-top': lineTop,
    })}>
      <View className={`flex flex-col w-8 h-8 gap-4 justify-center items-center`}>
        { !props.isFirst && 
          <View key='background' className={`${line} absolute top-[--stop-element-top] h-[--stop-element-max-height] border-muted`}></View> }
        { !props.isFirst && 
          <View key='foreground' className={`${line} absolute top-[--stop-element-top] h-[--stop-element-height] transition-[height] duration-100 bg-green-400 border-green-400`}></View> }
        <View className={`absolute inset-0 z-50 ${circle} transition-[border-color] delay-100 duration-0 ${props.on ? ' border-green-400' : 'border-muted'} `}></View>
      </View>
      <Text className={`${props.here ? 'color-primary' : 'color-muted'}  transition-[color] duration-100 text-4xl`}>{props.label}</Text>
    </View>
  );
}

type Status = {
  label: string;
}

export function StartLoader(props: { statuses: Status[], position: number }) {
  const statuses = props.statuses.map(({ label }, index) => ({ 
    label,
    here: (props.position >= index + 1 ) && (props.position < index + 2),
    loaded: (props.position < index) ? 0 : (props.position > index + 1) ?  1 : props.position - index,
  }));

  return (
    <View className='flex flex-col-reverse justify-center items-center py-16'>
      { statuses.map((status, index) => 
        <Element 
          key={index} 
          label={status.label} 
          on={status.loaded === 1} 
          here={status.here}
          isFirst={index === 0}
          loaded={status.loaded}
        />)
        .reverse() }
    </View>
  )
}