import { View, Text } from 'react-native';
import { Button } from './basic/Button';
import { vars } from 'nativewind';
import { useEffect, useState } from 'react';

type FilterElement = {
  name: string;
  label?: string;
  color?: string;
}

type FilterOnChange = (selected:  string[]) => void;

export function FilterBar( { elements, onChange }: { elements: FilterElement[], onChange: FilterOnChange } ) {
  const [ selected, setSelected ] = useState<string[]>([])

  const ifSelected = (name: string, yes: string, no?: string) => {
    if (selected.includes(name)) return yes;
    if (selected.length === 0) return yes;
    return no ?? '';
  }

  const onElementPress = (element: FilterElement) => {
    const newSelected = [...selected];
    if (newSelected.includes(element.name)) {
      setSelected(newSelected.filter( el => el!== element.name))
    } else {
      newSelected.push(element.name)
      if (newSelected.length === elements.length){
        setSelected([])
      } else {
        setSelected(newSelected)
      }
    }
  }

  const deselectAll = () => {
    setSelected([])
  }

  useEffect(() => {
    onChange(selected)
  }, [selected]);
  
  return (
    <View className='flex flex-row gap-2 flex-wrap mb-4'>
      { elements.map(element => 
        <Button 
          key={element.name}
          style={vars({ '--filter-bar-color': element.color ?? '#770000'})} 
          className={`bg-[--filter-bar-color] border border-1 px-4 ${ifSelected(element.name, '', 'opacity-25')}`}
          onPress={() => onElementPress(element)}
        >
          <Text className='color-primary'>{ element.name }</Text>
        </Button>) 
      }
      { selected.length > 0 &&
        <Button 
          className={`bg-transparent border border-1 border-muted  px-4`}
          onPress={deselectAll}
        >
          <Text className='color-primary'>All</Text>
        </Button>
      }
    </View>
  )
}