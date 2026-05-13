import { Button } from '@/components/basic/Button';
import { FavoritesContext } from '@/contexts/Favorites';
import { Favorite } from '@/hooks/useFavorites';
import { cleanStopName } from '@/lib/api';
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Link } from 'expo-router';
import { useContext } from 'react';
import { Text, View } from 'react-native';

export function StopRow({ 
  name, 
  stopId, 
  shouldNavigate = true,
  showFavorite = true,
  showDelete = false,
  replaceRoute = false
}: { 
  name: string, 
  stopId: string, 
  shouldNavigate?: boolean,
  showFavorite?: boolean,
  showDelete?: boolean,
  replaceRoute?: boolean 
}) {
  const { favorites, addFavorite, removeFavorite } = useContext(FavoritesContext);
  const starred = favorites?.find((favorite: Favorite) => favorite.stopId === stopId) !== undefined;
  const setAsFavorite = () => {
    if (starred) {
      removeFavorite(stopId);

    } else {
      addFavorite({ name, stopId });
    }
  }
  return (
    <View className="flex flex-row gap-2 justify-start items-center">
      { shouldNavigate &&
        <Link asChild replace={replaceRoute} className="color-primary" href={`/stop/${stopId}`}>
          <Button className="bg-muted flex-grow overflow-hidden relative color-primary p-0 flex-row justify-between items-center">
            <Text className='p-0 color-primary text-xl'>{cleanStopName(name)}</Text>
          </Button>
        </Link>
      }
      { !shouldNavigate &&
        <Button className="bg-muted flex-grow overflow-hidden relative color-primary p-0 flex-row justify-between items-center" onPress={showFavorite ? setAsFavorite : undefined}>
          <Text className='p-0 color-primary text-xl'>{cleanStopName(name)}</Text>
        </Button>
      }
      { showFavorite &&
        <Button className="bg-muted color-primary p-2 flex-row justify-center items-center" onPress={setAsFavorite}>
            <Text className='color-primary text-md'><MaterialIcons name={starred ? 'star' : 'star-border'} size={24} /></Text>
        </Button>
      }
      { showDelete &&
        <Button className="bg-muted color-primary p-2 flex-row justify-center items-center" onPress={setAsFavorite}>
            <Text className='color-primary text-md'><MaterialIcons name={starred ? 'delete' : 'star-border'} size={24} /></Text>
        </Button>
      }
    </View>
  )
}