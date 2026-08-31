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
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<Favorite[] | null>(null);

  useEffect(() => {
    (async () => {
      const favorites = await storageGetFavorites();
      setFavorites(favorites);
    })();
  }, []);

  return {
    favorites,
    addFavorite: async (newFavorite: Favorite) => {
      const current = favorites ?? (await storageGetFavorites());
      const newFavorites = current.filter((favorite: Favorite) => favorite.stopId !== newFavorite.stopId);
      newFavorites.push(newFavorite);
      setFavorites(newFavorites);
      await storageSetFavorites(newFavorites);
    },
    removeFavorite: async (stopIdToRemove: string) => {
      const current = favorites ?? (await storageGetFavorites());
      const newFavorites = current.filter((favorite: Favorite) => favorite.stopId !== stopIdToRemove);
      setFavorites(newFavorites);
      await storageSetFavorites(newFavorites);
    },
    importFavorites: async (imported: Favorite[]): Promise<number> => {
      if (!Array.isArray(imported) || imported.length === 0) return 0;
      const current = favorites ?? (await storageGetFavorites());
      const map = new Map<string, Favorite>();
      current.forEach((fav) => {
        if (fav && fav.stopId) map.set(fav.stopId, fav);
      });
      let addedCount = 0;
      imported.forEach((fav) => {
        if (fav && fav.stopId && fav.name) {
          if (!map.has(fav.stopId)) {
            addedCount++;
          }
          map.set(fav.stopId, fav);
        }
      });
      const merged = Array.from(map.values());
      setFavorites(merged);
      await storageSetFavorites(merged);
      return addedCount;
    },
  };
}