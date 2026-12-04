import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores, espaco } from '../theme/theme';

type AppButtonProps = {
  titulo?: string;
  onPress: () => void;
  icone?: keyof typeof Ionicons.glyphMap;
  variante?: 'primario' | 'secundario' | 'perigo';
};

export default function AppButton({
  titulo,
  onPress,
  icone,
  variante = 'primario',
}: AppButtonProps) {
  const corFundo =
    variante === 'perigo'
      ? cores.perigo
      : variante === 'secundario'
        ? cores.cartao
        : cores.primaria;

  const corTexto = variante === 'secundario' ? cores.texto : cores.fundo;

  return (
    <TouchableOpacity
      style={[styles.botao, { backgroundColor: corFundo }]}
      activeOpacity={0.7}
      onPress={onPress}
    >
      {icone ? <Ionicons name={icone} size={18} color={corTexto} /> : null}
      {titulo ? <Text style={[styles.texto, { color: corTexto }]}>{titulo}</Text> : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaco.pequeno,
    padding: 12,
    borderRadius: 8,
  },
  texto: {
    fontWeight: 'bold',
    fontSize: 15,
  },
});
