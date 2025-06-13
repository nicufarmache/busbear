import { useContext } from 'react';
import { Text } from 'react-native';
import { Button } from '@/components/basic/Button';
import { Link } from 'expo-router';
import { cleanStopName } from '@/lib/api';
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Favorite } from '@/hooks/useFavorites';
import { FavoritesContext } from '@/contexts/Favorites';

export function SearchRestult({ name, stopId, replaceRoute = false }: { name: string, stopId: string, replaceRoute?: boolean }) {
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
    <Link asChild replace={replaceRoute} className="color-primary" href={`/stop/${stopId}`}>
      <Button className="bg-muted overflow-hidden relative color-primary p-0 flex-row justify-between items-center">
        <Text className='p-3 color-primary text-xl'>{cleanStopName(name)}</Text>
        <Button className="p-3 m-0" onPress={setAsFavorite}>
          <Text className='color-primary text-md'><MaterialIcons name={starred ? 'star' : 'star-border'} size={24} /></Text>
        </Button>
      </Button>
    </Link>
  )
}