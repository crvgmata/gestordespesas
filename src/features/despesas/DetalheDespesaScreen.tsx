import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/types';
import AppButton from '../../components/AppButton';
import { cores, espaco } from '../../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Detalhe'>;

export default function DetalheDespesaScreen({ navigation, route }: Props) {
  const { despesa } = route.params;

  useEffect(() => {
    console.log('Detalhe aberto:', despesa.descricao);
    return () => console.log('Detalhe fechado:', despesa.descricao);
  }, [despesa.descricao]);

  return (
    <View style={styles.container}>
      <View style={styles.cartao}>
        <Text style={styles.descricao}>{despesa.descricao}</Text>
        <Text style={styles.valor}>{despesa.valor.toFixed(2)} €</Text>

        <View style={styles.linha}>
          <Ionicons name="pricetag-outline" size={18} color={cores.secundario} />
          <Text style={styles.info}>Categoria: {despesa.categoria}</Text>
        </View>

        <View style={styles.linha}>
          <Ionicons name="calendar-outline" size={18} color={cores.secundario} />
          <Text style={styles.info}>Data: {despesa.data}</Text>
        </View>

        <View style={styles.linha}>
          <Ionicons
            name={despesa.paga ? 'checkmark-circle' : 'ellipse-outline'}
            size={18}
            color={despesa.paga ? cores.sucesso : cores.primaria}
          />
          <Text style={styles.info}>
            Estado: {despesa.paga ? 'Paga' : 'Pendente'}
          </Text>
        </View>
      </View>

      <AppButton
        titulo="Voltar"
        icone="arrow-back"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: espaco.grande,
    gap: espaco.grande,
    backgroundColor: cores.fundo,
  },
  cartao: {
    padding: espaco.grande,
    borderRadius: 12,
    backgroundColor: cores.cartao,
    gap: 12,
  },
  descricao: {
    fontSize: 22,
    fontWeight: 'bold',
    color: cores.texto,
  },
  valor: {
    fontSize: 32,
    fontWeight: 'bold',
    color: cores.primaria,
    marginBottom: espaco.pequeno,
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.pequeno,
  },
  info: {
    fontSize: 16,
    color: cores.texto,
  },
});
