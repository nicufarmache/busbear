import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

export type Favorite = {
  name: string;
  stopId: string;
}

async function storageGetFavorites() {
  const favorites = await AsyncStorage.getItem("favorites");
  if (favorites) {
    return JSON.parse(favorites) as Favorite[];
  }
  return [];
}

async function storageSetFavorites(favorites: Favorite[]) {
  await AsyncStorage.setItem("favorites", JSON.stringify(favorites));
  console.log("storageSetFavorites:", favorites);
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<Record<string, any> | null>(null);

  useEffect(() => {
    (async () => {
      const favorites = await storageGetFavorites();
      setFavorites(favorites);
    })();
  }, []);

  return {
    favorites,
    addFavorite: async (newFavorite: Favorite) => {
      const newFavorites = favorites?.filter((favorite: any) => favorite.stopId !== newFavorite.stopId) ?? [];
      newFavorites.push(newFavorite);
      setFavorites(newFavorites);
      await storageSetFavorites(newFavorites);
    },
    removeFavorite: async (stopIdToRemove: string) => {
      const newFavorites = favorites?.filter((favorite: any) => favorite.stopId !== stopIdToRemove) ?? [];
      setFavorites(newFavorites);
      await storageSetFavorites(newFavorites);
    },
  };
}