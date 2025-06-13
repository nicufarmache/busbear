import { vars } from 'nativewind';
import { Text, View } from "react-native";

function Element(props: { label: string, isFirst?:boolean, on?: boolean, loaded?: number, here?: boolean, big?: boolean }) {
  const big = props.big === true;
  const circle = big ? 'border border-8 w-8 h-8 rounded-full' : 'border border-4 w-4 h-4 rounded-full';
  const line = big ? 'border border-4 w-0 rounded-full' : 'border border-2 w-0 rounded-full';
  const lineMaxHeight = big ? 96 : 48;
  const lineHeight = (props.loaded ?? 0) * lineMaxHeight;
  const lineTop = (big ? 4 : 2) - lineMaxHeight;
  return (
    <View className={`flex flex-row ${big ? 'web:h-[112px] native:h-32 gap-4  w-64 ' : 'web:h-[56px] native:h-16 gap-2 w-full px-4'} justify-start items-center`} style={vars({ 
      '--stop-element-max-height': `${lineMaxHeight}px`,
      '--stop-element-height': `${lineHeight}px`,
      '--stop-element-top': `${lineTop}px`,
    })}>
      <View className={`flex flex-col ${big ? 'w-8 h-8 gap-4' : 'w-4 h-4 gap-2'}  justify-center items-center`}>
        { !props.isFirst && 
          <View key='background' className={`${line} absolute top-[--stop-element-top] h-[--stop-element-max-height] border-muted`}></View> }
        { !props.isFirst && 
          <View key='foreground' className={`${line} absolute top-[--stop-element-top] h-[--stop-element-height] ${lineHeight === 0 ? 'opacity-0':''} bg-green-400 border-green-400`}></View> }
        <View className={`absolute inset-0 z-50 ${circle} ${props.on ? ' border-green-400' : 'border-muted'} `}></View>
      </View>
      <Text className={`${props.here ? 'color-primary' : 'color-primary/50'}  ${big ? 'text-4xl' : 'text-xl'}`}>{props.label}</Text>
    </View>
  );
}

type Status = {
  label: string;
}

export function StartLoader(props: { statuses: Status[], position: number, big?: boolean }) {
  const statuses = props.statuses.map(({ label }, index) => ({ 
    label,
    here: (props.position >= index + 1 ) && (props.position < index + 2),
    loaded: (props.position < index) ? 0 : (props.position > index + 1) ?  1 : props.position - index,
  }));

  return (
    <View className={`flex flex-col-reverse justify-center items-center ${props.big ? 'py-16' : ''}`}>
      { statuses.map((status, index) => 
        <Element 
          key={index} 
          label={status.label} 
          on={status.loaded === 1} 
          here={status.here}
          isFirst={index === 0}
          loaded={status.loaded}
          big={props.big}
        />)
        .reverse() }
    </View>
  )
}