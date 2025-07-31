import React, { createContext, useContext, useState, useEffect } from 'react';

interface FavoritesContextType {
  favoriteServices: string[];
  toggleFavorite: (serviceId: string) => void;
  isFavorite: (serviceId: string) => boolean;
  addServiceToFavorites: (serviceId: string) => void;
  removeServiceFromFavorites: (serviceId: string) => void;
  clearAllFavorites: () => void;
  favoritesCount: number;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};

interface FavoritesProviderProps {
  children: React.ReactNode;
}

export const FavoritesProvider: React.FC<FavoritesProviderProps> = ({ children }) => {
  const [favoriteServices, setFavoriteServices] = useState<string[]>([]);

  // تحميل المفضلة من localStorage عند بدء التطبيق
  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const savedFavorites = localStorage.getItem('smartOffice_favorites');
        if (savedFavorites) {
          const parsed = JSON.parse(savedFavorites);
          if (Array.isArray(parsed)) {
            setFavoriteServices(parsed);
          }
        }
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
      setFavoriteServices([]);
    }
  }, []);

  // حفظ المفضلة في localStorage عند تغييرها
  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage && favoriteServices.length >= 0) {
        localStorage.setItem('smartOffice_favorites', JSON.stringify(favoriteServices));
      }
    } catch (error) {
      console.error('Error saving favorites:', error);
    }
  }, [favoriteServices]);

  const toggleFavorite = (serviceId: string) => {
    setFavoriteServices(prev =>
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const isFavorite = (serviceId: string) => {
    return favoriteServices.includes(serviceId);
  };

  const addServiceToFavorites = (serviceId: string) => {
    if (!favoriteServices.includes(serviceId)) {
      setFavoriteServices(prev => [...prev, serviceId]);

      // إرسال حدث المفضلة
      window.dispatchEvent(new CustomEvent('SERVICE_FAVORITED', {
        detail: { serviceId }
      }));
    }
  };

  const removeServiceFromFavorites = (serviceId: string) => {
    setFavoriteServices(prev => prev.filter(id => id !== serviceId));

    // إرسال حدث إزالة المفضلة
    window.dispatchEvent(new CustomEvent('SERVICE_UNFAVORITED', {
      detail: { serviceId }
    }));
  };

  const clearAllFavorites = () => {
    setFavoriteServices([]);
  };

  const favoritesCount = favoriteServices.length;

  return (
    <FavoritesContext.Provider value={{
      favoriteServices,
      toggleFavorite,
      isFavorite,
      addServiceToFavorites,
      removeServiceFromFavorites,
      clearAllFavorites,
      favoritesCount
    }}>
      {children}
    </FavoritesContext.Provider>
  );
};
