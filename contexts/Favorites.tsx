import { createContext } from 'react';
import { useFavorites } from '@/hooks/useFavorites';

export const FavoritesContext = createContext<ReturnType<typeof useFavorites>>({
  favorites: null,
  addFavorite: async () => {},
  removeFavorite: async () => {},
  importFavorites: async () => 0,
});