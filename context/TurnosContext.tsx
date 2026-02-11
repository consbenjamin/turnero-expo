import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

import type { Turno } from '@/types/turno';

import { scheduleNotification, cancelNotification } from '@/services/notifications';

const STORAGE_KEY = '@turnero/turnos';

interface TurnosContextType {
  turnos: Turno[];
  loading: boolean;
  addTurno: (turno: Omit<Turno, 'id'>) => Promise<void>;
  updateTurno: (id: string, turno: Partial<Turno>) => Promise<void>;
  deleteTurno: (id: string) => Promise<void>;
  getTurno: (id: string) => Turno | undefined;
}

const TurnosContext = createContext<TurnosContextType | null>(null);

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export function TurnosProvider({ children }: { children: React.ReactNode }) {
  const [turnos, setTurnos] = useState<Turno[]>([]);
  const [loading, setLoading] = useState(true);

  const loadTurnos = useCallback(async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Turno[];
        setTurnos(parsed);
      } else {
        setTurnos([]);
      }
    } catch (e) {
      console.error('Error loading turnos:', e);
      setTurnos([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const persistTurnos = useCallback(async (nextTurnos: Turno[]) => {
    setTurnos(nextTurnos);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextTurnos));
  }, []);

  useEffect(() => {
    loadTurnos();
  }, [loadTurnos]);

  const addTurno = useCallback(
    async (data: Omit<Turno, 'id'>) => {
      const turno: Turno = { ...data, id: generateId() };
      const nextTurnos = [...turnos, turno].sort(
        (a, b) => new Date(`${a.fecha} ${a.hora}`).getTime() - new Date(`${b.fecha} ${b.hora}`).getTime()
      );
      await persistTurnos(nextTurnos);
      if (turno.recordatorioMinutos && turno.recordatorioMinutos > 0) {
        await scheduleNotification(turno);
      }
    },
    [turnos, persistTurnos]
  );

  const updateTurno = useCallback(
    async (id: string, data: Partial<Turno>) => {
      const existing = turnos.find((t) => t.id === id);
      if (!existing) return;
      await cancelNotification(id);
      const updated: Turno = { ...existing, ...data, id };
      const nextTurnos = turnos
        .map((t) => (t.id === id ? updated : t))
        .sort((a, b) => new Date(`${a.fecha} ${a.hora}`).getTime() - new Date(`${b.fecha} ${b.hora}`).getTime());
      await persistTurnos(nextTurnos);
      if (updated.recordatorioMinutos && updated.recordatorioMinutos > 0) {
        await scheduleNotification(updated);
      }
    },
    [turnos, persistTurnos]
  );

  const deleteTurno = useCallback(
    async (id: string) => {
      await cancelNotification(id);
      const nextTurnos = turnos.filter((t) => t.id !== id);
      await persistTurnos(nextTurnos);
    },
    [turnos, persistTurnos]
  );

  const getTurno = useCallback(
    (id: string) => turnos.find((t) => t.id === id),
    [turnos]
  );

  return (
    <TurnosContext.Provider
      value={{
        turnos,
        loading,
        addTurno,
        updateTurno,
        deleteTurno,
        getTurno,
      }}>
      {children}
    </TurnosContext.Provider>
  );
}

export function useTurnos() {
  const ctx = useContext(TurnosContext);
  if (!ctx) throw new Error('useTurnos must be used within TurnosProvider');
  return ctx;
}
