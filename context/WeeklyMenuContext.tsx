import React, { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type DiaSemana = 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado' | 'Domingo';

type MenuSemanal = Record<DiaSemana, string | null>;
type BebidasSemanal = Record<DiaSemana, string | null>;   // ✅ NUEVO
type DiasCompletados = Record<DiaSemana, boolean>;

type WeeklyMenuType = {
  menu: MenuSemanal;
  bebidas: BebidasSemanal;                                         // ✅ NUEVO
  semanaConfirmada: boolean;
  diasCompletados: DiasCompletados;
  asignarReceta: (dia: DiaSemana, recetaId: string | null) => void;
  asignarBebida: (dia: DiaSemana, recetaId: string | null) => void; // ✅ NUEVO
  confirmarMenu: () => void;
  limpiarMenu: () => void;
  marcarDiaCompletado: (dia: DiaSemana) => void;
  reiniciarDia: (dia: DiaSemana) => void;
  marcarDiasPorReceta: (recetaId: string) => void;
};

const defaultMenu: MenuSemanal = {
  Lunes: null, Martes: null, Miércoles: null, Jueves: null, Viernes: null, Sábado: null, Domingo: null,
};

const defaultBebidas: BebidasSemanal = {
  Lunes: null, Martes: null, Miércoles: null, Jueves: null, Viernes: null, Sábado: null, Domingo: null,
};

const defaultCompletados: DiasCompletados = {
  Lunes: false, Martes: false, Miércoles: false, Jueves: false, Viernes: false, Sábado: false, Domingo: false,
};

const STORAGE_KEYS = {
  MENU: '@chef_luna_weekly_menu',
  BEBIDAS: '@chef_luna_weekly_bebidas',   // ✅ NUEVO
  CONFIRMED: '@chef_luna_week_confirmed',
  COMPLETED: '@chef_luna_week_completed',
};

const WeeklyMenuContext = createContext<WeeklyMenuType | undefined>(undefined);

export function WeeklyMenuProvider({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState<MenuSemanal>(defaultMenu);
  const [bebidas, setBebidas] = useState<BebidasSemanal>(defaultBebidas);  // ✅ NUEVO
  const [semanaConfirmada, setSemanaConfirmada] = useState(false);
  const [diasCompletados, setDiasCompletados] = useState<DiasCompletados>(defaultCompletados);

  useEffect(() => {
    const cargarDatos = async () => {
      const savedMenu = await AsyncStorage.getItem(STORAGE_KEYS.MENU);
      if (savedMenu) {
        try {
          const parsed = JSON.parse(savedMenu);
          setMenu({ ...defaultMenu, ...parsed });
        } catch { /* JSON roto: defaults */ }
      }

      const savedBebidas = await AsyncStorage.getItem(STORAGE_KEYS.BEBIDAS);
      if (savedBebidas) {
        try {
          const parsed = JSON.parse(savedBebidas);
          setBebidas({ ...defaultBebidas, ...parsed });
        } catch { /* JSON roto: defaults */ }
      }

      const savedConfirm = await AsyncStorage.getItem(STORAGE_KEYS.CONFIRMED);
      if (savedConfirm === 'true') setSemanaConfirmada(true);

      const savedCompleted = await AsyncStorage.getItem(STORAGE_KEYS.COMPLETED);
      if (savedCompleted) {
        try {
          const parsed = JSON.parse(savedCompleted);
          setDiasCompletados({ ...defaultCompletados, ...parsed });
        } catch { /* JSON roto: defaults */ }
      }
    };
    cargarDatos();
  }, []);

  const asignarReceta = (dia: DiaSemana, id: string | null) => {
    if (semanaConfirmada) return;

    setMenu((prev) => {
      const nuevoMenu = { ...prev };
      const eraDistinta = prev[dia] !== id;
      nuevoMenu[dia] = id;
      AsyncStorage.setItem(STORAGE_KEYS.MENU, JSON.stringify(nuevoMenu));

      if (eraDistinta) {
        setDiasCompletados((prevC) => {
          if (!prevC[dia]) return prevC;
          const nuevoC = { ...prevC, [dia]: false };
          AsyncStorage.setItem(STORAGE_KEYS.COMPLETED, JSON.stringify(nuevoC));
          return nuevoC;
        });
      }
      return nuevoMenu;
    });
  };

  // ✅ NUEVO: espejo de asignarReceta para bebidas
  const asignarBebida = (dia: DiaSemana, id: string | null) => {
    if (semanaConfirmada) return;

    setBebidas((prev) => {
      const nuevaB = { ...prev };
      const eraDistinta = prev[dia] !== id;
      nuevaB[dia] = id;
      AsyncStorage.setItem(STORAGE_KEYS.BEBIDAS, JSON.stringify(nuevaB));

      if (eraDistinta) {
        setDiasCompletados((prevC) => {
          if (!prevC[dia]) return prevC;
          const nuevoC = { ...prevC, [dia]: false };
          AsyncStorage.setItem(STORAGE_KEYS.COMPLETED, JSON.stringify(nuevoC));
          return nuevoC;
        });
      }
      return nuevaB;
    });
  };

  const confirmarMenu = async () => {
    setSemanaConfirmada(true);
    await AsyncStorage.setItem(STORAGE_KEYS.CONFIRMED, 'true');

    setDiasCompletados(defaultCompletados);
    await AsyncStorage.setItem(STORAGE_KEYS.COMPLETED, JSON.stringify(defaultCompletados));
  };

  const limpiarMenu = async () => {
    setMenu(defaultMenu);
    setBebidas(defaultBebidas);              // ✅ NUEVO
    setSemanaConfirmada(false);
    setDiasCompletados(defaultCompletados);
    await AsyncStorage.removeItem(STORAGE_KEYS.MENU);
    await AsyncStorage.removeItem(STORAGE_KEYS.BEBIDAS);    // ✅ NUEVO
    await AsyncStorage.removeItem(STORAGE_KEYS.CONFIRMED);
    await AsyncStorage.removeItem(STORAGE_KEYS.COMPLETED);
  };

  const marcarDiaCompletado = (dia: DiaSemana) => {
    setDiasCompletados((prev) => {
      if (prev[dia]) return prev;
      const nuevo = { ...prev, [dia]: true };
      AsyncStorage.setItem(STORAGE_KEYS.COMPLETED, JSON.stringify(nuevo));
      return nuevo;
    });
  };

  const reiniciarDia = (dia: DiaSemana) => {
    setDiasCompletados((prev) => {
      if (!prev[dia]) return prev;
      const nuevo = { ...prev, [dia]: false };
      AsyncStorage.setItem(STORAGE_KEYS.COMPLETED, JSON.stringify(nuevo));
      return nuevo;
    });
  };

  const marcarDiasPorReceta = (recetaId: string) => {
    setDiasCompletados((prev) => {
      let cambio = false;
      const nuevo = { ...prev };
      (Object.keys(menu) as DiaSemana[]).forEach((dia) => {
        // ✅ ACTUALIZADO: también chequea bebidas
        const esLaReceta = menu[dia] === recetaId || bebidas[dia] === recetaId;
        if (esLaReceta && !prev[dia]) {
          nuevo[dia] = true;
          cambio = true;
        }
      });
      if (!cambio) return prev;
      AsyncStorage.setItem(STORAGE_KEYS.COMPLETED, JSON.stringify(nuevo));
      return nuevo;
    });
  };

  return (
    <WeeklyMenuContext.Provider
      value={{
        menu,
        bebidas,                    // ✅ NUEVO
        semanaConfirmada,
        diasCompletados,
        asignarReceta,
        asignarBebida,              // ✅ NUEVO
        confirmarMenu,
        limpiarMenu,
        marcarDiaCompletado,
        reiniciarDia,
        marcarDiasPorReceta,
      }}
    >
      {children}
    </WeeklyMenuContext.Provider>
  );
}

export function useWeeklyMenu() {
  const context = useContext(WeeklyMenuContext);
  if (!context) throw new Error('useWeeklyMenu debe usarse dentro de WeeklyMenuProvider');
  return context;
}