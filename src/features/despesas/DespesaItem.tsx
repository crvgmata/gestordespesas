import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores, espaco } from '../../theme/theme';
import type { Despesa } from './types';

type DespesaItemProps = {
  despesa: Despesa;
  onAlternar: (id: string) => void;
  onVer: (despesa: Despesa) => void;
  onEliminar: (id: string) => void;
};

export default function DespesaItem({
  despesa,
  onAlternar,
  onVer,
  onEliminar,
}: DespesaItemProps) {
  return (
    <View style={styles.item}>
      <TouchableOpacity onPress={() => onAlternar(despesa.id)}>
        <Ionicons
          name={despesa.paga ? 'checkmark-circle' : 'ellipse-outline'}
          size={24}
          color={despesa.paga ? cores.sucesso : cores.primaria}
        />
      </TouchableOpacity>

      <TouchableOpacity style={styles.conteudo} onPress={() => onVer(despesa)}>
        <Text style={despesa.paga ? styles.descricaoPaga : styles.descricao}>
          {despesa.descricao}
        </Text>
        <Text style={styles.subtitulo}>
          {despesa.categoria} • {despesa.data}
        </Text>
      </TouchableOpacity>

      <Text style={styles.valor}>{despesa.valor.toFixed(2)} €</Text>

      <TouchableOpacity onPress={() => onEliminar(despesa.id)}>
        <Ionicons name="trash-outline" size={20} color={cores.perigo} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: espaco.medio,
    borderRadius: 12,
    backgroundColor: cores.cartao,
  },
  conteudo: {
    flex: 1,
    gap: 2,
  },
  descricao: {
    fontSize: 16,
    fontWeight: '600',
    color: cores.texto,
  },
  descricaoPaga: {
    fontSize: 16,
    color: cores.secundario,
    textDecorationLine: 'line-through',
  },
  subtitulo: {
    fontSize: 13,
    color: cores.secundario,
  },
  valor: {
    fontSize: 15,
    fontWeight: 'bold',
    color: cores.primaria,
  },
});
