import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';
import { TIPOS_TURNO } from '@/types/turno';
import type { TurnoTipo } from '@/types/turno';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function ConfigScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <View
      className="flex-1 bg-gray-50 dark:bg-gray-950"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <View className="px-4 pt-6 pb-4">
        <Text className="text-2xl font-bold text-gray-900 dark:text-white">
          Configuración
        </Text>
        <Text className="mt-1 text-base text-gray-500 dark:text-gray-400">
          Tipos de turno y recordatorios
        </Text>
      </View>

      <View className="px-4">
        <Text className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
          Tipos de turno
        </Text>
        <View className="gap-2">
          {(Object.keys(TIPOS_TURNO) as TurnoTipo[]).map((key) => {
            const val = TIPOS_TURNO[key];
            return (
              <View
                key={key}
                className="flex-row items-center rounded-2xl border border-gray-200 bg-white px-4 py-3 dark:border-gray-800 dark:bg-gray-900"
              >
                <View
                  className="mr-3 h-10 w-10 items-center justify-center rounded-xl"
                  style={{ backgroundColor: colors.tint + '20' }}
                >
                  <MaterialIcons name={val.icon} size={22} color={colors.tint} />
                </View>
                <Text className="text-base font-medium text-gray-900 dark:text-white">
                  {val.label}
                </Text>
              </View>
            );
          })}
        </View>

        <View className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/50 dark:bg-amber-950/30">
          <View className="flex-row items-start gap-2">
            <MaterialIcons name="info-outline" size={20} color="#b45309" />
            <Text className="flex-1 text-sm text-amber-800 dark:text-amber-200">
              Los recordatorios se configuran al crear o editar cada turno.
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
