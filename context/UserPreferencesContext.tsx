import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Preferences = {
  vegetariano: boolean;
  vegano: boolean;
  sinGluten: boolean;
  sinLacteos: boolean;
  nombreUsuario: string;
};

type UserPreferencesType = {
  preferences: Preferences;
  togglePreference: (key: keyof Omit<Preferences, 'nombreUsuario'>) => void;
  setNombreUsuario: (nombre: string) => void;
  isLoaded: boolean;
};

const defaultPreferences: Preferences = {
  vegetariano: false,
  vegano: false,
  sinGluten: false,
  sinLacteos: false,
  nombreUsuario: '',
};

const UserPreferencesContext = createContext<UserPreferencesType | undefined>(undefined);

export function UserPreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<Preferences>(defaultPreferences);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('@chef_luna_preferences').then((data) => {
      if (data) {
        try {
          const parsed = JSON.parse(data);
          setPreferences({
            ...defaultPreferences,
            ...parsed,
            nombreUsuario:
              typeof parsed?.nombreUsuario === 'string' ? parsed.nombreUsuario : '',
          });
        } catch {
          // JSON roto: dejamos defaults
        }
      }
      setIsLoaded(true);
    });
  }, []);

  const togglePreference = (key: keyof Omit<Preferences, 'nombreUsuario'>) => {
    const updated = { ...preferences, [key]: !preferences[key] };
    setPreferences(updated);
    AsyncStorage.setItem('@chef_luna_preferences', JSON.stringify(updated));
  };

  const setNombreUsuario = (nombre: string) => {
    const limpio = nombre.trim().slice(0, 20);
    const updated = { ...preferences, nombreUsuario: limpio };
    setPreferences(updated);
    AsyncStorage.setItem('@chef_luna_preferences', JSON.stringify(updated));
  };

  return (
    <UserPreferencesContext.Provider
      value={{ preferences, togglePreference, setNombreUsuario, isLoaded }}
    >
      {children}
    </UserPreferencesContext.Provider>
  );
}

export function useUserPreferences() {
  const context = useContext(UserPreferencesContext);
  if (!context) {
    throw new Error('useUserPreferences debe usarse dentro de UserPreferencesProvider');
  }
  return context;
}