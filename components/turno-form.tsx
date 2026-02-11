import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';
import type { Turno, TurnoTipo } from '@/types/turno';
import { RECORDATORIO_OPCIONES, TIPOS_TURNO } from '@/types/turno';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface TurnoFormProps {
  initialValues?: Partial<Turno>;
  onSubmit: (data: Omit<Turno, 'id'>) => Promise<void>;
  submitLabel: string;
  onDelete?: () => void;
}

const hoy = new Date();
const fechaDefault = hoy.toISOString().slice(0, 10);
const horaDefault = '09:00';

export function TurnoForm({
  initialValues,
  onSubmit,
  submitLabel,
  onDelete,
}: TurnoFormProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const insets = useSafeAreaInsets();

  const [tipo, setTipo] = useState<TurnoTipo>(initialValues?.tipo ?? 'medico');
  const [titulo, setTitulo] = useState(initialValues?.titulo ?? '');
  const [fecha, setFecha] = useState(initialValues?.fecha ?? fechaDefault);
  const [hora, setHora] = useState(initialValues?.hora ?? horaDefault);
  const [lugar, setLugar] = useState(initialValues?.lugar ?? '');
  const [notas, setNotas] = useState(initialValues?.notas ?? '');
  const [recordatorioMinutos, setRecordatorioMinutos] = useState(
    initialValues?.recordatorioMinutos ?? 60
  );
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const t = titulo.trim();
    if (!t) {
      Alert.alert('Error', 'El título es obligatorio');
      return;
    }
    setLoading(true);
    try {
      await onSubmit({
        tipo,
        titulo: t,
        fecha,
        hora,
        lugar: lugar.trim() || undefined,
        notas: notas.trim() || undefined,
        recordatorioMinutos: recordatorioMinutos > 0 ? recordatorioMinutos : undefined,
      });
    } catch {
      Alert.alert('Error', 'No se pudo guardar el turno');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    if (!onDelete) return;
    Alert.alert('Eliminar turno', '¿Estás seguro de eliminar este turno?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: onDelete },
    ]);
  };

  const inputBase =
    'rounded-xl border bg-white px-4 py-3.5 text-base dark:bg-gray-900';
  const inputBorder = colorScheme === 'dark' ? 'border-gray-700' : 'border-gray-200';
  const inputText = colorScheme === 'dark' ? 'text-white' : 'text-gray-900';
  const placeholderColor = colors.icon;

  return (
    <ScrollView
      className="flex-1 bg-gray-50 dark:bg-gray-950"
      contentContainerStyle={{
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: insets.bottom + 32,
      }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {/* Sección: Tipo */}
      <View className="mb-6 rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
        <Text className="mb-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
          Tipo de turno
        </Text>
        <View className="flex-row flex-wrap gap-2">
          {(Object.keys(TIPOS_TURNO) as TurnoTipo[]).map((t) => (
            <Pressable
              key={t}
              onPress={() => setTipo(t)}
              className={`flex-row items-center rounded-xl border-2 px-3 py-2.5 ${
                tipo === t
                  ? 'border-[#0a7ea4] bg-[#0a7ea420] dark:bg-[#0a7ea425]'
                  : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              <MaterialIcons
                name={TIPOS_TURNO[t].icon}
                size={20}
                color={tipo === t ? colors.tint : colors.icon}
              />
              <Text
                className={`ml-2 text-sm font-medium ${
                  tipo === t ? 'text-[#0a7ea4]' : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                {TIPOS_TURNO[t].label}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Sección: Datos principales */}
      <View className="mb-6 rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
        <Text className="mb-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
          Título *
        </Text>
        <TextInput
          className={`${inputBase} ${inputBorder} ${inputText} mb-4`}
          value={titulo}
          onChangeText={setTitulo}
          placeholder="Ej: Consulta con Dr. López"
          placeholderTextColor={placeholderColor}
        />

        <View className="flex-row gap-3">
          <View className="flex-1">
            <Text className="mb-2 text-sm font-medium text-gray-600 dark:text-gray-400">
              Fecha
            </Text>
            <TextInput
              className={`${inputBase} ${inputBorder} ${inputText}`}
              value={fecha}
              onChangeText={setFecha}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={placeholderColor}
              {...(Platform.OS === 'web' && { type: 'date' })}
            />
          </View>
          <View className="flex-1">
            <Text className="mb-2 text-sm font-medium text-gray-600 dark:text-gray-400">
              Hora
            </Text>
            <TextInput
              className={`${inputBase} ${inputBorder} ${inputText}`}
              value={hora}
              onChangeText={setHora}
              placeholder="HH:mm"
              placeholderTextColor={placeholderColor}
              {...(Platform.OS === 'web' && { type: 'time' })}
            />
          </View>
        </View>

        <Text className="mb-2 mt-4 text-sm font-medium text-gray-600 dark:text-gray-400">
          Lugar (opcional)
        </Text>
        <TextInput
          className={`${inputBase} ${inputBorder} ${inputText}`}
          value={lugar}
          onChangeText={setLugar}
          placeholder="Ej: Clínica Centro"
          placeholderTextColor={placeholderColor}
        />

        <Text className="mb-2 mt-4 text-sm font-medium text-gray-600 dark:text-gray-400">
          Notas (opcional)
        </Text>
        <TextInput
          className={`${inputBase} ${inputBorder} ${inputText} min-h-[88px] text-left`}
          value={notas}
          onChangeText={setNotas}
          placeholder="Notas adicionales"
          placeholderTextColor={placeholderColor}
          multiline
          textAlignVertical="top"
        />
      </View>

      {/* Recordatorio */}
      <View className="mb-6 rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
        <Text className="mb-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
          Recordatorio
        </Text>
        <View className="flex-row flex-wrap gap-2">
          {RECORDATORIO_OPCIONES.map((opt) => (
            <Pressable
              key={opt.value}
              onPress={() => setRecordatorioMinutos(opt.value)}
              className={`rounded-xl border-2 px-3 py-2.5 ${
                recordatorioMinutos === opt.value
                  ? 'border-[#0a7ea4] bg-[#0a7ea420] dark:bg-[#0a7ea425]'
                  : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              <Text
                className={`text-sm font-medium ${
                  recordatorioMinutos === opt.value
                    ? 'text-[#0a7ea4]'
                    : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                {opt.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Botón principal */}
      <Pressable
        onPress={handleSubmit}
        disabled={loading}
        className="rounded-2xl bg-[#0a7ea4] py-4 active:opacity-90 disabled:opacity-70"
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-center text-base font-semibold text-white">
            {submitLabel}
          </Text>
        )}
      </Pressable>

      {onDelete && (
        <Pressable
          onPress={handleDelete}
          className="mt-4 flex-row items-center justify-center gap-2 rounded-2xl border border-red-200 py-3 dark:border-red-900/50"
        >
          <MaterialIcons name="delete-outline" size={20} color="#dc2626" />
          <Text className="text-sm font-medium text-red-600 dark:text-red-400">
            Eliminar turno
          </Text>
        </Pressable>
      )}
    </ScrollView>
  );
}
