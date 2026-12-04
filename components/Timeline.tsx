import { vars } from 'nativewind';
import type { ReactNode } from 'react';
import { Text, View } from "react-native";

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
  isFirst?: boolean,
  isLast?: boolean,
  on?: boolean,
  loaded?: number,
  here?: boolean,
  big?: boolean,
  renderItem: RenderItem<T>,
  expandedContent?: ReactNode,
}) {
  const big = props.big === true;
  if (big) {
    const circle = 'border border-8 w-8 h-8 rounded-full';
    const line = 'border border-4 w-0 rounded-full';
    const lineMaxHeight = 96;
    const lineHeight = (props.loaded ?? 0) * lineMaxHeight;
    const lineTop = 4 - lineMaxHeight;

    return (
      <View className="flex flex-row web:h-[112px] native:h-32 gap-4 w-64 justify-start items-center" style={vars({
        '--stop-element-max-height': `${lineMaxHeight}px`,
        '--stop-element-height': `${lineHeight}px`,
        '--stop-element-top': `${lineTop}px`,
      })}>
        <View className="flex flex-col w-8 h-8 gap-4 shrink-0 justify-center items-center">
          { !props.isFirst &&
            <View key='background' className={`${line} absolute top-[--stop-element-top] h-[--stop-element-max-height] border-muted`}></View> }
          { !props.isFirst &&
            <View key='foreground' className={`${line} absolute top-[--stop-element-top] h-[--stop-element-height] ${lineHeight === 0 ? 'opacity-0' : ''} bg-green-400 border-green-400`}></View> }
          <View className={`absolute inset-0 z-50 ${circle} ${props.on || props.here ? 'border-green-400' : 'border-muted'}`}></View>
        </View>
        { props.renderItem(props.item, props.index, props.here, props.big) }
      </View>
    );
  }

  const topGreen = props.on === true;
  const bottomGreen = props.on === true || props.here === true;

  return (
    <View className="flex flex-row gap-2 w-full items-stretch">
      <View className="w-4 shrink-0 items-center">
        <View className={`w-1 web:h-5 native:h-6 ${props.isFirst ? 'opacity-0' : (topGreen ? 'bg-green-400' : 'bg-muted')}`} />
        <View className={`w-4 h-4 rounded-full border-4 ${props.on || props.here ? 'border-green-400' : 'border-muted'}`} />
        <View className={`w-1 flex-1 ${props.isLast ? 'opacity-0' : (bottomGreen ? 'bg-green-400' : 'bg-muted')}`} />
      </View>
      <View className="flex-1 min-w-0">
        <View className="web:h-[56px] native:h-16 flex-row items-center w-full">
          { props.renderItem(props.item, props.index, props.here, props.big) }
        </View>
        { props.expandedContent && (
          <View className="pl-3 pr-1 -mt-1 pb-2.5">
            { props.expandedContent }
          </View>
        )}
      </View>
    </View>
  );
}

export function Timeline<T>(props: { 
  statuses: T[],
  position: number,
  big?: boolean,
  renderItem?: RenderItem<T>,
  renderExpanded?: (item: T, index: number) => ReactNode,
}) {
  const statuses = props.statuses.map((item, index) => ({ 
    item,
    here: (props.position >= index + 1 ) && (props.position < index + 2),
    loaded: (props.position < index) ? 0 : (props.position > index + 1) ?  1 : props.position - index,
  }));

  return (
    <View className={`flex flex-col-reverse justify-center items-center w-full ${props.big ? 'py-16' : ''}`}>
      { statuses.map((status, index) => 
        <Element 
          key={index} 
          item={status.item} 
          index={index}
          on={status.loaded === 1} 
          here={status.here}
          isFirst={index === 0}
          isLast={index === statuses.length - 1}
          loaded={status.loaded}
          big={props.big}
          renderItem={props.renderItem ?? defaultRenderItem}
          expandedContent={props.renderExpanded ? props.renderExpanded(status.item, index) : undefined}
        />)
        .reverse() }
    </View>
  )
}