import { useState, useCallback } from "react";

export const useFavorites = (initialFavorites = []) => {
  const [favorites, setFavorites] = useState(initialFavorites);

  const toggleFavorite = useCallback((item) => {
    setFavorites((prev) => {
      const isFavorite = prev.some((fav) => fav.id === item.id);
      if (isFavorite) {
        return prev.filter((fav) => fav.id !== item.id);
      } else {
        return [...prev, item];
      }
    });
  }, []);

  const isFavorite = useCallback(
    (id) => {
      return favorites.some((item) => item.id === id);
    },
    [favorites],
  );

  return {
    favorites,
    setFavorites,
    toggleFavorite,
    isFavorite,
  };
};
