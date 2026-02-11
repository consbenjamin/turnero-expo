import { router } from 'expo-router';
import { View } from 'react-native';

import { TurnoForm } from '@/components/turno-form';
import { useTurnos } from '@/context/TurnosContext';

export default function AddTurnoScreen() {
  const { addTurno } = useTurnos();

  return (
    <View className="flex-1 bg-gray-50 dark:bg-gray-950">
      <TurnoForm
        submitLabel="Guardar turno"
        onSubmit={async (data) => {
          await addTurno(data);
          router.replace('/(tabs)');
        }}
      />
    </View>
  );
}
