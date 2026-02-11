import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import type { Turno } from '@/types/turno';

const CHANNEL_ID = 'turnero-recordatorios';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function requestPermissions(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: 'Recordatorios de turnos',
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#0a7ea4',
    });
  }

  const { status: existing } = await Notifications.getPermissionsAsync();
  if (existing === 'granted') return true;

  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

export async function scheduleNotification(turno: Turno): Promise<void> {
  const granted = await requestPermissions();
  if (!granted) return;

  const minutos = turno.recordatorioMinutos ?? 60;
  const [year, month, day] = turno.fecha.split('-').map(Number);
  const [hour, min] = turno.hora.split(':').map(Number);

  const turnoDate = new Date(year, month - 1, day, hour, min);
  const triggerDate = new Date(turnoDate.getTime() - minutos * 60 * 1000);

  if (triggerDate.getTime() <= Date.now()) return;

  const trigger: Notifications.NotificationTriggerInput = {
    type: Notifications.SchedulableTriggerInputTypes.DATE,
    date: triggerDate,
    ...(Platform.OS === 'android' && { channelId: CHANNEL_ID }),
  };

  await Notifications.scheduleNotificationAsync({
    identifier: turno.id,
    content: {
      title: `Recordatorio: ${turno.titulo}`,
      body: turno.lugar
        ? `${turno.fecha} ${turno.hora} - ${turno.lugar}`
        : `${turno.fecha} ${turno.hora}`,
      data: { turnoId: turno.id },
    },
    trigger,
  });
}

export async function cancelNotification(turnoId: string): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(turnoId);
}
