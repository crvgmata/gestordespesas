import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores, espaco } from '../theme/theme';

type CardProps = {
  titulo: string;
  descricao: string;
  icone?: keyof typeof Ionicons.glyphMap;
};

export default function Card({ titulo, descricao, icone }: CardProps) {
  return (
    <View style={styles.cartao}>
      <View style={styles.cabecalho}>
        {icone ? <Ionicons name={icone} size={20} color={cores.primaria} /> : null}
        <Text style={styles.titulo}>{titulo}</Text>
      </View>
      <Text style={styles.descricao}>{descricao}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  cartao: {
    padding: espaco.medio,
    borderRadius: 12,
    backgroundColor: cores.cartao,
    gap: 6,
  },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.pequeno,
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: cores.texto,
  },
  descricao: {
    fontSize: 14,
    color: cores.secundario,
  },
});
