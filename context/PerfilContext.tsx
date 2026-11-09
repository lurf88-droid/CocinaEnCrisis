import React, { createContext, useContext, useState } from 'react';

type Preferencias = {
  vegetariano: boolean;
  vegano: boolean;
  sinGluten: boolean;
  sinLacteos: boolean;
};

type PerfilContextType = {
  preferencias: Preferencias;
  togglePreferencia: (key: keyof Preferencias) => void;
};

// Valores iniciales por defecto
const defaultPrefs: Preferencias = {
  vegetariano: false,
  vegano: false,
  sinGluten: false,
  sinLacteos: false,
};

const PerfilContext = createContext<PerfilContextType | undefined>(undefined);

export function PerfilProvider({ children }: { children: React.ReactNode }) {
  const [preferencias, setPreferencias] = useState<Preferencias>(defaultPrefs);

  const togglePreferencia = (key: keyof Preferencias) => {
    setPreferencias(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <PerfilContext.Provider value={{ preferencias, togglePreferencia }}>
      {children}
    </PerfilContext.Provider>
  );
}

export function usePerfil() {
  const context = useContext(PerfilContext);
  if (!context) throw new Error('usePerfil debe usarse dentro de PerfilProvider');
  return context;
}