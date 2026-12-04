import { useTranslation } from '@/contexts/I18n';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { Button } from './basic/Button';

type FilterElement = {
  name: string;
  label?: string;
  color?: string;
  hidden?: boolean;
}

type FilterOnChange = (selected:  string[]) => void;

export function FilterBar({
  elements,
  onChange,
  initialSelected,
}: {
  elements: FilterElement[];
  onChange: FilterOnChange;
  initialSelected?: string[];
}) {
  const { t } = useTranslation();
  const [ selected, setSelected ] = useState<string[]>(initialSelected ?? []);
  const [ showAll, setShowAll ] = useState(
    () => !!initialSelected?.length && elements.some(el => el.hidden && initialSelected.includes(el.name))
  );

  const ifSelected = (name: string, yes: string, no?: string) => {
    if (selected.includes(name)) return yes;
    if (selected.length === 0) return yes;
    return no ?? '';
  }

  const updateSelected = (newSelected: string[]) => {
    setSelected(newSelected);
    onChange(newSelected);
  };

  const onElementPress = (element: FilterElement) => {
    const newSelected = [...selected];
    if (newSelected.includes(element.name)) {
      updateSelected(newSelected.filter( el => el!== element.name))
    } else {
      newSelected.push(element.name)
      if (newSelected.length === elements.length){
        updateSelected([])
      } else {
        updateSelected(newSelected)
      }
    }
  }

  const hasHidden = elements.some(element => element.hidden === true);

  const showMore = () => {
    setShowAll(true)
  }

  const showLess = () => {
    setShowAll(false)
  }

  const deselectAll = () => {
    updateSelected([])
  }

  return (
    <View className='flex flex-row gap-2 flex-wrap mb-4'>
      { elements
        .filter(element => showAll || element.hidden !== true)
        .map(element => 
        <Button 
          key={element.name}
          style={{ backgroundColor: element.color ?? '#770000' }}
          className={`border border-transparent px-4 ${ifSelected(element.name, '', 'opacity-25')}`}
          onPress={() => onElementPress(element)}
        >
          <Text className='text-white font-medium'>{ element.name }</Text>
        </Button>) 
      }
      { hasHidden && !showAll &&
        <Button 
          className={`bg-muted border border-border px-4`}
          onPress={showMore}
        >
          <Text className='color-primary'>{t('filter.more')}</Text>
        </Button>
      }
      { hasHidden && showAll &&
        <Button 
          className={`bg-muted border border-border px-4`}
          onPress={showLess}
        >
          <Text className='color-primary'>{t('filter.showLess')}</Text>
        </Button>
      }
      { selected.length > 0 &&
        <Button 
          className={`bg-muted border border-border px-4`}
          onPress={deselectAll}
        >
          <Text className='color-primary'>{t('filter.reset')}</Text>
        </Button>
      }
    </View>
  )
}