import { Button } from '@/components/basic/Button';
import { FavoritesContext } from '@/contexts/Favorites';
import { useAppColorScheme } from '@/hooks/useAppColorScheme';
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
  const { isDarkColorScheme } = useAppColorScheme();
  const iconColor = isDarkColorScheme ? '#fafafa' : '#09090b';
  const starred = favorites?.find((favorite: Favorite) => favorite.stopId === stopId) !== undefined;

  const setAsFavorite = () => {
    if (starred) {
      removeFavorite(stopId);
    } else {
      addFavorite({ name: cleanStopName(name), stopId });
    }
  };

  return (
    <View className="flex flex-row gap-2 justify-start items-center w-full">
      { shouldNavigate &&
        <Link asChild replace={replaceRoute} className="flex-1 min-w-0" href={`/stop/${stopId}`}>
          <Button className="bg-muted flex-1 min-w-0 overflow-hidden relative color-primary p-3 flex-row justify-between items-center">
            <Text className='color-primary text-xl flex-1' numberOfLines={2} ellipsizeMode="tail">{cleanStopName(name)}</Text>
          </Button>
        </Link>
      }
      { !shouldNavigate &&
        <Button className="bg-muted flex-1 min-w-0 overflow-hidden relative color-primary p-3 flex-row justify-between items-center" onPress={showFavorite ? setAsFavorite : undefined}>
          <Text className='color-primary text-xl flex-1' numberOfLines={2} ellipsizeMode="tail">{cleanStopName(name)}</Text>
        </Button>
      }
      { showFavorite &&
        <Button className="bg-muted shrink-0 color-primary p-3 flex-row justify-center items-center" onPress={setAsFavorite}>
          <MaterialIcons name={starred ? 'star' : 'star-border'} size={24} color={iconColor} />
        </Button>
      }
      { showDelete &&
        <Button className="bg-muted shrink-0 color-primary p-3 flex-row justify-center items-center" onPress={setAsFavorite}>
          <MaterialIcons name={starred ? 'delete' : 'star-border'} size={24} color={iconColor} />
        </Button>
      }
    </View>
  );
}