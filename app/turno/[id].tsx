import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { TurnoForm } from '@/components/turno-form';
import { useTurnos } from '@/context/TurnosContext';

export default function TurnoDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getTurno, updateTurno, deleteTurno } = useTurnos();

  const turno = id ? getTurno(id) : undefined;

  if (!id || !turno) {
    router.back();
    return null;
  }

  return (
    <View className="flex-1 bg-gray-50 dark:bg-gray-950">
      <TurnoForm
        initialValues={turno}
        submitLabel="Actualizar turno"
        onSubmit={async (data) => {
          await updateTurno(id, data);
          router.back();
        }}
        onDelete={async () => {
          await deleteTurno(id);
          router.back();
        }}
      />
    </View>
  );
}
