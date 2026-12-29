// lib/premium/ticketQuota.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FREE_TICKETS_PER_MONTH } from './features';

const KEY = '@chef_luna/ticket_quota';

type Quota = {
  mesActual: string;
  usados: number;
};

function mesActual(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

export type QuotaStatus = {
  usados: number;
  limite: number;
  restantes: number;
  porcentajeUsado: number;
  esUltimoTicket: boolean;
};

export async function getQuota(): Promise<QuotaStatus> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    const mes = mesActual();

    if (!raw) {
      return {
        usados: 0,
        limite: FREE_TICKETS_PER_MONTH,
        restantes: FREE_TICKETS_PER_MONTH,
        porcentajeUsado: 0,
        esUltimoTicket: false,
      };
    }

    const data: Quota = JSON.parse(raw);

    if (data.mesActual !== mes) {
      await AsyncStorage.setItem(
        KEY,
        JSON.stringify({ mesActual: mes, usados: 0 }),
      );
      return {
        usados: 0,
        limite: FREE_TICKETS_PER_MONTH,
        restantes: FREE_TICKETS_PER_MONTH,
        porcentajeUsado: 0,
        esUltimoTicket: false,
      };
    }

    const restantes = Math.max(0, FREE_TICKETS_PER_MONTH - data.usados);
    return {
      usados: data.usados,
      limite: FREE_TICKETS_PER_MONTH,
      restantes,
      porcentajeUsado: data.usados / FREE_TICKETS_PER_MONTH,
      esUltimoTicket: restantes === 1,
    };
  } catch {
    return {
      usados: 0,
      limite: FREE_TICKETS_PER_MONTH,
      restantes: FREE_TICKETS_PER_MONTH,
      porcentajeUsado: 0,
      esUltimoTicket: false,
    };
  }
}

export async function consumirTicket(): Promise<boolean> {
  const { restantes } = await getQuota();
  if (restantes <= 0) return false;

  try {
    const raw = await AsyncStorage.getItem(KEY);
    const mes = mesActual();
    const data: Quota = raw ? JSON.parse(raw) : { mesActual: mes, usados: 0 };

    if (data.mesActual !== mes) {
      data.mesActual = mes;
      data.usados = 0;
    }

    data.usados += 1;
    await AsyncStorage.setItem(KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export async function resetQuota(): Promise<void> {
  await AsyncStorage.removeItem(KEY);
}

export async function getDiasHastaReset(): Promise<number> {
  const now = new Date();
  const finDeMes = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  return Math.ceil((finDeMes.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}