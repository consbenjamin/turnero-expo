import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Link, type Href } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import type { Turno } from '@/types/turno';
import { TIPOS_TURNO } from '@/types/turno';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

function formatFecha(fecha: string, hora: string): string {
  const [y, m, d] = fecha.split('-');
  const meses = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
  const mes = meses[parseInt(m, 10) - 1];
  return `${d} ${mes} ${y} · ${hora}`;
}

interface TurnoCardProps {
  turno: Turno;
}

export function TurnoCard({ turno }: TurnoCardProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const tipoInfo = TIPOS_TURNO[turno.tipo];

  return (
    <Link href={`/turno/${turno.id}` as Href} asChild>
      <Pressable
        className="mx-4 mb-3 flex-row items-center rounded-2xl border border-gray-200 bg-white p-4 shadow-sm active:opacity-80 dark:border-gray-800 dark:bg-gray-900"
        android_ripple={{ color: 'rgba(0,0,0,0.05)' }}
      >
        <View
          className="h-12 w-12 items-center justify-center rounded-2xl"
          style={{ backgroundColor: colors.tint + '20' }}
        >
          <MaterialIcons name={tipoInfo.icon} size={26} color={colors.tint} />
        </View>
        <View className="ml-3 flex-1">
          <Text className="text-base font-semibold text-gray-900 dark:text-white">
            {turno.titulo}
          </Text>
          <Text className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
            {formatFecha(turno.fecha, turno.hora)}
          </Text>
          {turno.lugar ? (
            <Text className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
              {turno.lugar}
            </Text>
          ) : null}
        </View>
        <MaterialIcons name="chevron-right" size={24} color={colors.icon} />
      </Pressable>
    </Link>
  );
}
