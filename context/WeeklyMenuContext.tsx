import React, { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type DiaSemana = 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado' | 'Domingo';

type MenuSemanal = Record<DiaSemana, string | null>;

type WeeklyMenuType = {
  menu: MenuSemanal;
  semanaConfirmada: boolean; // 👈 NUEVO
  asignarReceta: (dia: DiaSemana, recetaId: string | null) => void;
  confirmarMenu: () => void; // 👈 NUEVO
  limpiarMenu: () => void;
};

const defaultMenu: MenuSemanal = {
  Lunes: null, Martes: null, Miércoles: null, Jueves: null, Viernes: null, Sábado: null, Domingo: null
};

const WeeklyMenuContext = createContext<WeeklyMenuType | undefined>(undefined);

export function WeeklyMenuProvider({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState<MenuSemanal>(defaultMenu);
  const [semanaConfirmada, setSemanaConfirmada] = useState(false); // 👈 NUEVO ESTADO

  useEffect(() => {
    const cargarDatos = async () => {
      const savedMenu = await AsyncStorage.getItem('@chef_luna_weekly_menu');
      if (savedMenu) setMenu(JSON.parse(savedMenu));
      
      const savedConfirm = await AsyncStorage.getItem('@chef_luna_week_confirmed');
      if (savedConfirm === 'true') setSemanaConfirmada(true);
    };
    cargarDatos();
  }, []);

  const asignarReceta = (dia: DiaSemana, id: string | null) => {
    // 🛡️ Protección: si la semana está confirmada, no dejamos editar
    if (semanaConfirmada) return; 

    setMenu((prev) => {
      const nuevoMenu = { ...prev };
      if (id === null) {
        nuevoMenu[dia] = null;
      } else {
        nuevoMenu[dia] = id;
      }
      AsyncStorage.setItem('@chef_luna_weekly_menu', JSON.stringify(nuevoMenu));
      return nuevoMenu;
    });
  };

  const confirmarMenu = async () => {
    setSemanaConfirmada(true);
    await AsyncStorage.setItem('@chef_luna_week_confirmed', 'true');
  };

  const limpiarMenu = async () => {
    setMenu(defaultMenu);
    setSemanaConfirmada(false);
    await AsyncStorage.removeItem('@chef_luna_weekly_menu');
    await AsyncStorage.removeItem('@chef_luna_week_confirmed');
  };

  return (
    <WeeklyMenuContext.Provider value={{ menu, semanaConfirmada, asignarReceta, confirmarMenu, limpiarMenu }}>
      {children}
    </WeeklyMenuContext.Provider>
  );
}

export function useWeeklyMenu() {
  const context = useContext(WeeklyMenuContext);
  if (!context) throw new Error('useWeeklyMenu debe usarse dentro de WeeklyMenuProvider');
  return context;
}