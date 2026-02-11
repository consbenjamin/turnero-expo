import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useMemo } from 'react';
import { ActivityIndicator, FlatList, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TurnoCard } from '@/components/turno-card';
import { useTurnos } from '@/context/TurnosContext';
import type { Turno } from '@/types/turno';

function SectionHeader({ title }: { title: string }) {
  return (
    <View className="px-4 pt-6 pb-2">
      <Text className="text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
        {title}
      </Text>
    </View>
  );
}

export default function TurnosScreen() {
  const { turnos, loading } = useTurnos();
  const insets = useSafeAreaInsets();

  const { proximos, pasados } = useMemo(() => {
    const ahora = new Date();
    const prox: Turno[] = [];
    const pas: Turno[] = [];
    for (const t of turnos) {
      const d = new Date(`${t.fecha} ${t.hora}`);
      if (d >= ahora) prox.push(t);
      else pas.push(t);
    }
    return { proximos: prox, pasados: pas };
  }, [turnos]);

  if (loading) {
    return (
      <View
        className="flex-1 items-center justify-center bg-white dark:bg-gray-950"
        style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
      >
        <ActivityIndicator size="large" color="#0a7ea4" />
      </View>
    );
  }

  const sections = [
    proximos.length > 0 ? { title: 'Próximos', data: proximos } : null,
    pasados.length > 0 ? { title: 'Pasados', data: pasados } : null,
  ].filter(Boolean) as { title: string; data: Turno[] }[];

  if (sections.length === 0) {
    return (
      <View
        className="flex-1 bg-white dark:bg-gray-950"
        style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
      >
        <View className="flex-1 items-center justify-center px-8 py-12">
          <View className="mb-4 h-20 w-20 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
            <MaterialIcons name="event-available" size={40} color="#0a7ea4" />
          </View>
          <Text className="text-center text-lg font-semibold text-gray-900 dark:text-white">
            No tienes turnos
          </Text>
          <Text className="mt-2 text-center text-base text-gray-500 dark:text-gray-400">
            Toca «Agregar» para crear uno
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View
      className="flex-1 bg-gray-50 dark:bg-gray-950"
      style={{ paddingTop: insets.top }}
    >
      <FlatList
        data={sections}
        keyExtractor={(s) => s.title}
        renderItem={({ item }) => (
          <View>
            <SectionHeader title={item.title} />
            {item.data.map((t) => (
              <TurnoCard key={t.id} turno={t} />
            ))}
          </View>
        )}
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
