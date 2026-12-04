import { ScrollView, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/types';
import Header from '../../components/Header';
import Card from '../../components/Card';
import AppButton from '../../components/AppButton';
import { cores, espaco } from '../../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.logoBox}>
        <Ionicons name="wallet-outline" size={48} color={cores.fundo} />
      </View>

      <Header
        titulo="Gestor de Despesas"
        subtitulo="Organiza os teus gastos diários e acompanha o teu orçamento em tempo real."
      />

      <Card
        icone="receipt-outline"
        titulo="Registo rápido"
        descricao="Adiciona despesas com descrição, valor e categoria em segundos."
      />
      <Card
        icone="funnel-outline"
        titulo="Filtros e pesquisa"
        descricao="Encontra rapidamente qualquer gasto por categoria ou nome."
      />
      <Card
        icone="pie-chart-outline"
        titulo="Controlo de orçamento"
        descricao="Vê o total gasto no topo do ecrã e recebe alertas se ultrapassares o limite."
      />

      <AppButton
        titulo="Começar"
        icone="arrow-forward"
        onPress={() => navigation.navigate('Perfil')}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: espaco.grande,
    paddingTop: 64,
    gap: espaco.medio,
    backgroundColor: cores.fundo,
  },
  logoBox: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: cores.primaria,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: espaco.pequeno,
  },
});
