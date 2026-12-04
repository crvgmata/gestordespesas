import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  Alert,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/types';
import AppButton from '../../components/AppButton';
import DespesaItem from './DespesaItem';
import {
  CATEGORIAS,
  FILTROS,
  type Categoria,
  type Despesa,
  type FiltroCategoria,
} from './types';
import { cores, espaco } from '../../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Despesas'>;

type ErrosDespesa = {
  descricao?: string;
  valor?: string;
  categoria?: string;
};

function obterDataAtual(): string {
  const hoje = new Date();
  const dia = String(hoje.getDate()).padStart(2, '0');
  const mes = String(hoje.getMonth() + 1).padStart(2, '0');
  const ano = hoje.getFullYear();
  return `${dia}/${mes}/${ano}`;
}

const DESPESAS_INICIAIS: Despesa[] = [
  {
    id: '1',
    descricao: 'Almoço no campus',
    valor: 8.5,
    categoria: 'Alimentação',
    paga: true,
    data: obterDataAtual(),
  },
  {
    id: '2',
    descricao: 'Passe mensal',
    valor: 40,
    categoria: 'Transporte',
    paga: false,
    data: obterDataAtual(),
  },
  {
    id: '3',
    descricao: 'Bilhete de cinema',
    valor: 9.2,
    categoria: 'Lazer',
    paga: false,
    data: obterDataAtual(),
  },
];

export default function DespesasScreen({ navigation, route }: Props) {
  const { nome, orcamento } = route.params;

  const [despesas, setDespesas] = useState<Despesa[]>(DESPESAS_INICIAIS);
  const [filtro, setFiltro] = useState<FiltroCategoria>('Todas');
  const [pesquisa, setPesquisa] = useState('');
  const [mostrarForm, setMostrarForm] = useState(false);

  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [categoria, setCategoria] = useState<Categoria | ''>('');
  const [erros, setErros] = useState<ErrosDespesa>({});

  const totalGasto = despesas.reduce((acc, item) => acc + item.valor, 0);
  const restante = orcamento - totalGasto;

  useEffect(() => {
    navigation.setOptions({
      title: `Despesas (${totalGasto.toFixed(2)} €)`,
    });
  }, [totalGasto, navigation]);

  useEffect(() => {
    if (totalGasto > orcamento) {
      Alert.alert(
        'Orçamento ultrapassado',
        `O total gasto (${totalGasto.toFixed(2)} €) ultrapassou o teu orçamento de ${orcamento.toFixed(2)} €.`
      );
    }
  }, [totalGasto, orcamento]);

  function validarDespesa(): ErrosDespesa {
    const e: ErrosDespesa = {};
    const num = Number(valor.replace(',', '.'));

    if (descricao.trim().length < 3) {
      e.descricao = 'A descrição tem de ter pelo menos 3 caracteres.';
    }
    if (valor.trim() === '' || isNaN(num) || num <= 0) {
      e.valor = 'Indica um valor numérico maior que 0.';
    }
    if (categoria === '') {
      e.categoria = 'Escolhe uma categoria.';
    }

    return e;
  }

  function adicionarDespesa() {
    Keyboard.dismiss();
    const e = validarDespesa();
    setErros(e);

    if (Object.keys(e).length > 0 || categoria === '') {
      return;
    }

    const nova: Despesa = {
      id: Date.now().toString(),
      descricao: descricao.trim(),
      valor: Number(valor.replace(',', '.')),
      categoria,
      paga: false,
      data: obterDataAtual(),
    };

    setDespesas((atual) => [nova, ...atual]);
    setDescricao('');
    setValor('');
    setCategoria('');
    setErros({});
    setMostrarForm(false);
  }

  function alternarPaga(id: string) {
    setDespesas((atual) =>
      atual.map((item) =>
        item.id === id ? { ...item, paga: !item.paga } : item
      )
    );
  }

  function eliminarDespesa(id: string) {
    setDespesas((atual) => atual.filter((item) => item.id !== id));
  }

  function despesasVisiveis(): Despesa[] {
    const termo = pesquisa.trim().toLowerCase();
    let lista = despesas;

    if (filtro !== 'Todas') {
      lista = lista.filter((item) => item.categoria === filtro);
    }

    if (termo !== '') {
      lista = lista.filter((item) =>
        item.descricao.toLowerCase().includes(termo)
      );
    }

    return lista;
  }

  if (mostrarForm) {
    return (
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.formContainer}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.tituloForm}>Nova Despesa</Text>

          <View style={styles.campo}>
            <Text style={styles.label}>Descrição</Text>
            <TextInput
              style={[styles.input, erros.descricao ? styles.inputErro : null]}
              value={descricao}
              onChangeText={setDescricao}
              placeholder="Ex: Supermercado"
            />
            {erros.descricao ? (
              <Text style={styles.erro}>{erros.descricao}</Text>
            ) : null}
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Valor (€)</Text>
            <TextInput
              style={[styles.input, erros.valor ? styles.inputErro : null]}
              value={valor}
              onChangeText={setValor}
              keyboardType="decimal-pad"
              placeholder="Ex: 15.50"
              returnKeyType="done"
              onSubmitEditing={adicionarDespesa}
            />
            {erros.valor ? <Text style={styles.erro}>{erros.valor}</Text> : null}
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Categoria</Text>
            <View style={styles.categoriasGrid}>
              {CATEGORIAS.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.chip,
                    categoria === cat ? styles.chipAtivo : null,
                  ]}
                  onPress={() => setCategoria(cat)}
                >
                  <Text
                    style={
                      categoria === cat ? styles.chipTextoAtivo : styles.chipTexto
                    }
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            {erros.categoria ? (
              <Text style={styles.erro}>{erros.categoria}</Text>
            ) : null}
          </View>

          <View style={styles.botoesForm}>
            <AppButton
              titulo="Guardar despesa"
              icone="checkmark-circle"
              onPress={adicionarDespesa}
            />
            <AppButton
              titulo="Cancelar"
              icone="close"
              variante="secundario"
              onPress={() => {
                setErros({});
                setMostrarForm(false);
              }}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }

  const visiveis = despesasVisiveis();

  return (
    <View style={styles.container}>
      <View style={styles.cabecalho}>
        <Text style={styles.ola}>Olá, {nome}!</Text>
        <Text style={styles.subtitulo}>
          {despesas.filter((d) => !d.paga).length} despesas por pagar
        </Text>
      </View>

      <View style={styles.resumoBox}>
        <View style={styles.resumoColuna}>
          <Text style={styles.resumoLabel}>Orçamento</Text>
          <Text style={styles.resumoValor}>{orcamento.toFixed(2)} €</Text>
        </View>
        <View style={styles.resumoColuna}>
          <Text style={styles.resumoLabel}>Restante</Text>
          <Text
            style={[
              styles.resumoValor,
              restante < 0 ? styles.valorNegativo : styles.valorPositivo,
            ]}
          >
            {restante.toFixed(2)} €
          </Text>
        </View>
      </View>

      <View style={styles.barraPesquisa}>
        <View style={styles.inputPesquisaBox}>
          <Ionicons name="search" size={18} color={cores.secundario} />
          <TextInput
            style={styles.inputPesquisa}
            value={pesquisa}
            onChangeText={setPesquisa}
            placeholder="Pesquisar despesa"
          />
        </View>
        <AppButton icone="add" onPress={() => setMostrarForm(true)} />
      </View>

      <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtros}
        >
          {FILTROS.map((item) => (
            <TouchableOpacity
              key={item}
              style={[styles.chip, filtro === item ? styles.chipAtivo : null]}
              onPress={() => setFiltro(item)}
            >
              <Text
                style={
                  filtro === item ? styles.chipTextoAtivo : styles.chipTexto
                }
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={visiveis}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <Text style={styles.vazio}>Sem despesas para mostrar.</Text>
        }
        renderItem={({ item }) => (
          <DespesaItem
            despesa={item}
            onAlternar={alternarPaga}
            onVer={(despesa) => navigation.navigate('Detalhe', { despesa })}
            onEliminar={eliminarDespesa}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  container: {
    flex: 1,
    padding: espaco.medio,
    gap: espaco.medio,
    backgroundColor: cores.fundo,
  },
  formContainer: {
    flexGrow: 1,
    padding: espaco.grande,
    gap: espaco.medio,
    backgroundColor: cores.fundo,
  },
  cabecalho: {
    gap: 2,
  },
  ola: {
    fontSize: 22,
    fontWeight: 'bold',
    color: cores.texto,
  },
  subtitulo: {
    fontSize: 14,
    color: cores.secundario,
  },
  resumoBox: {
    flexDirection: 'row',
    backgroundColor: cores.cartao,
    borderRadius: 12,
    padding: espaco.medio,
    gap: espaco.medio,
  },
  resumoColuna: {
    flex: 1,
    gap: 4,
  },
  resumoLabel: {
    fontSize: 13,
    color: cores.secundario,
  },
  resumoValor: {
    fontSize: 18,
    fontWeight: 'bold',
    color: cores.texto,
  },
  valorPositivo: {
    color: cores.sucesso,
  },
  valorNegativo: {
    color: cores.perigo,
  },
  barraPesquisa: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.pequeno,
  },
  inputPesquisaBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.pequeno,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
  },
  inputPesquisa: {
    flex: 1,
    color: cores.texto,
  },
  filtros: {
    flexDirection: 'row',
    gap: espaco.pequeno,
  },
  categoriasGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: espaco.pequeno,
  },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: cores.cartao,
  },
  chipAtivo: {
    backgroundColor: cores.primaria,
  },
  chipTexto: {
    color: cores.secundario,
    fontWeight: '600',
  },
  chipTextoAtivo: {
    color: cores.fundo,
    fontWeight: 'bold',
  },
  lista: {
    gap: espaco.pequeno,
    paddingBottom: espaco.grande,
  },
  vazio: {
    textAlign: 'center',
    color: cores.secundario,
    marginTop: espaco.grande,
  },
  tituloForm: {
    fontSize: 22,
    fontWeight: 'bold',
    color: cores.texto,
  },
  campo: {
    gap: 6,
  },
  label: {
    fontWeight: 'bold',
    color: cores.texto,
  },
  input: {
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: 8,
    padding: 12,
    color: cores.texto,
  },
  inputErro: {
    borderColor: cores.perigo,
  },
  erro: {
    color: cores.perigo,
    fontSize: 13,
  },
  botoesForm: {
    gap: espaco.pequeno,
    marginTop: espaco.pequeno,
  },
});
