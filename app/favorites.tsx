import { Button } from "@/components/basic/Button";
import { ScrollAppView } from "@/components/ScrollAppView";
import { StopRow } from '@/components/StopRow';
import { FavoritesContext } from '@/contexts/Favorites';
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Link } from "expo-router";
import { useContext } from "react";
import { ScrollView, Text, View } from "react-native";

export default function FavoritesScreen() {
  const { favorites } = useContext(FavoritesContext);

  return (
    <ScrollAppView>
      <Text className='color-primary text-2xl font-bold mb-4'>Favorites</Text>
      <ScrollView contentContainerClassName='flex flex-col gap-16'>
        <View className='flex flex-col gap-2 min-h-96'>
          {favorites?.map(({ name, stopId }: { name: string, stopId: string }) =>
            <StopRow key={stopId} name={name} stopId={stopId} replaceRoute={false} shouldNavigate={true} showFavorite={false} showDelete={true} />
          )}
          <View className="flex flex-row justify-end gap-4 mt-2">
            <Link asChild href="/search?type=favorites">
              <Button className="bg-muted overflow-hidden relative color-primary p-3 gap-3 flex-row justify-center items-center">
                <Text className='color-primary text-xl'>{favorites?.length ? 'Add more favorites' : 'Add favorites'}</Text>
                <Text className='color-primary text-xl'><MaterialIcons name="add" size={24} /></Text>
              </Button>
            </Link>
          </View>
        </View>
      </ScrollView>
    </ScrollAppView>
  );
}
