import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@chef_luna_preferences';
const NOMBRE_MAX_LENGTH = 20;
const NOMBRE_DEBOUNCE_MS = 400;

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

const UserPreferencesContext = createContext<
  UserPreferencesType | undefined
>(undefined);

export function UserPreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<Preferences>(defaultPreferences);
  const [isLoaded, setIsLoaded] = useState(false);

  // 🆕 debounce ref para setNombreUsuario
  const nombreSaveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ----------------------------------------------
  // 📥 Cargar
  // ----------------------------------------------
  useEffect(() => {
    let cancelled = false;

    AsyncStorage.getItem(STORAGE_KEY)
      .then((data) => {
        if (cancelled) return;
        if (data) {
          try {
            const parsed = JSON.parse(data);
            setPreferences({
              ...defaultPreferences,
              ...parsed,
              nombreUsuario:
                typeof parsed?.nombreUsuario === 'string'
                  ? parsed.nombreUsuario
                  : '',
            });
          } catch {
            // JSON roto: dejamos defaults
          }
        }
        setIsLoaded(true);
      })
      .catch((err) => {
        if (__DEV__) {
          console.warn('[Preferences] Error leyendo storage:', err);
        }
        // 🆕 CRÍTICO: desbloquear isLoaded incluso si falla
        if (!cancelled) setIsLoaded(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // ----------------------------------------------
  // 🧹 Cleanup del debounce
  // ----------------------------------------------
  useEffect(() => {
    return () => {
      if (nombreSaveTimeoutRef.current) {
        clearTimeout(nombreSaveTimeoutRef.current);
      }
    };
  }, []);

  // ----------------------------------------------
  // 🔄 Toggle (functional update, sin race condition)
  // ----------------------------------------------
  const togglePreference = useCallback(
    (key: keyof Omit<Preferences, 'nombreUsuario'>) => {
      setPreferences((prev) => {
        const updated = { ...prev, [key]: !prev[key] };
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated)).catch(
          (err) => {
            if (__DEV__) {
              console.warn('[Preferences] Error guardando toggle:', err);
            }
          },
        );
        return updated;
      });
    },
    [],
  );

  // ----------------------------------------------
  // ✏️ Set nombre con debounce
  // ----------------------------------------------
  const setNombreUsuario = useCallback((nombre: string) => {
    const limpio = nombre.slice(0, NOMBRE_MAX_LENGTH);
    setPreferences((prev) => {
      const updated = { ...prev, nombreUsuario: limpio };

      if (nombreSaveTimeoutRef.current) {
        clearTimeout(nombreSaveTimeoutRef.current);
      }

      nombreSaveTimeoutRef.current = setTimeout(() => {
        // Trim solo al guardar, para no perder espacios al escribir
        const paraGuardar = { ...updated, nombreUsuario: limpio.trim() };
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(paraGuardar)).catch(
          (err) => {
            if (__DEV__) {
              console.warn('[Preferences] Error guardando nombre:', err);
            }
          },
        );
      }, NOMBRE_DEBOUNCE_MS);

      return updated;
    });
  }, []);

  // ----------------------------------------------
  // 🧩 Value memoizado
  // ----------------------------------------------
  const value = useMemo<UserPreferencesType>(
    () => ({
      preferences,
      togglePreference,
      setNombreUsuario,
      isLoaded,
    }),
    [preferences, togglePreference, setNombreUsuario, isLoaded],
  );

  return (
    <UserPreferencesContext.Provider value={value}>
      {children}
    </UserPreferencesContext.Provider>
  );
}

export function useUserPreferences() {
  const context = useContext(UserPreferencesContext);
  if (!context) {
    throw new Error(
      'useUserPreferences debe usarse dentro de UserPreferencesProvider',
    );
  }
  return context;
}