import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { House } from '../types';

interface AppContextType {
  favorites: string[];
  toggleFavorite: (characterId: string) => void;
  isFavorite: (characterId: string) => boolean;
  userHouse: House | null;
  setUserHouse: (house: House | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const FAVORITES_KEY = 'hp_favorites';
const HOUSE_KEY = 'hp_user_house';

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<string[]>(() => {
    const stored = localStorage.getItem(FAVORITES_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  const [userHouse, setUserHouse] = useState<House | null>(() => {
    const stored = localStorage.getItem(HOUSE_KEY);
    return stored ? (stored as House) : null;
  });

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (userHouse) {
      localStorage.setItem(HOUSE_KEY, userHouse);
    } else {
      localStorage.removeItem(HOUSE_KEY);
    }
  }, [userHouse]);

  const toggleFavorite = (characterId: string) => {
    setFavorites((prev) =>
      prev.includes(characterId)
        ? prev.filter((id) => id !== characterId)
        : [...prev, characterId]
    );
  };

  const isFavorite = (characterId: string) => favorites.includes(characterId);

  return (
    <AppContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        userHouse,
        setUserHouse,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
