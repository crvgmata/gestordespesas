import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Switch,
  ScrollView,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  StyleSheet,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/types';
import AppButton from '../../components/AppButton';
import Header from '../../components/Header';
import { cores, espaco } from '../../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Perfil'>;

type Erros = {
  nome?: string;
  email?: string;
  orcamento?: string;
  termos?: string;
};

export default function PerfilScreen({ navigation }: Props) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [orcamento, setOrcamento] = useState('');
  const [termos, setTermos] = useState(false);
  const [erros, setErros] = useState<Erros>({});
  const [confirmar, setConfirmar] = useState(false);

  function validar(): Erros {
    const e: Erros = {};
    const valorOrcamento = Number(orcamento.replace(',', '.'));

    if (nome.trim().length < 3) {
      e.nome = 'O nome tem de ter pelo menos 3 letras.';
    }
    if (!email.includes('@') || !email.includes('.')) {
      e.email = 'Escreve um email válido.';
    }
    if (orcamento.trim() === '' || isNaN(valorOrcamento) || valorOrcamento <= 0) {
      e.orcamento = 'Indica um orçamento válido maior que 0.';
    }
    if (!termos) {
      e.termos = 'Tens de aceitar os termos para continuar.';
    }

    return e;
  }

  function submeter() {
    Keyboard.dismiss();
    const e = validar();
    setErros(e);
    if (Object.keys(e).length === 0) {
      setConfirmar(true);
    }
  }

  if (confirmar) {
    const valorFinal = Number(orcamento.replace(',', '.'));
    return (
      <View style={styles.container}>
        <Header
          titulo="Confirma os teus dados"
          subtitulo="Podes editar antes de abrir a lista de despesas."
        />

        <View style={styles.resumo}>
          <Text style={styles.resumoLinha}>Nome: {nome.trim()}</Text>
          <Text style={styles.resumoLinha}>Email: {email.trim()}</Text>
          <Text style={styles.resumoLinha}>
            Orçamento mensal: {valorFinal.toFixed(2)} €
          </Text>
        </View>

        <View style={styles.botoesResumo}>
          <AppButton
            titulo="Editar"
            variante="secundario"
            onPress={() => setConfirmar(false)}
          />
          <AppButton
            titulo="Confirmar"
            icone="checkmark-circle"
            onPress={() =>
              navigation.navigate('Despesas', {
                nome: nome.trim(),
                orcamento: valorFinal,
              })
            }
          />
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Header
          titulo="Os teus dados"
          subtitulo="Define o teu nome e o orçamento mensal."
        />

        <View style={styles.campo}>
          <Text style={styles.label}>Nome</Text>
          <TextInput
            style={[styles.input, erros.nome ? styles.inputErro : null]}
            value={nome}
            onChangeText={setNome}
            autoCapitalize="words"
            placeholder="Ex: Pedro Mata"
          />
          {erros.nome ? <Text style={styles.erro}>{erros.nome}</Text> : null}
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={[styles.input, erros.email ? styles.inputErro : null]}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholder="nome@exemplo.pt"
          />
          {erros.email ? <Text style={styles.erro}>{erros.email}</Text> : null}
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Orçamento mensal (€)</Text>
          <TextInput
            style={[styles.input, erros.orcamento ? styles.inputErro : null]}
            value={orcamento}
            onChangeText={setOrcamento}
            keyboardType="decimal-pad"
            placeholder="Ex: 500"
            returnKeyType="done"
            onSubmitEditing={submeter}
          />
          {erros.orcamento ? <Text style={styles.erro}>{erros.orcamento}</Text> : null}
        </View>

        <View style={styles.campo}>
          <View style={styles.linhaSwitch}>
            <Switch value={termos} onValueChange={setTermos} />
            <Text style={styles.textoSwitch}>
              Compreendo que os dados existem apenas nesta sessão.
            </Text>
          </View>
          {erros.termos ? <Text style={styles.erro}>{erros.termos}</Text> : null}
        </View>

        <AppButton titulo="Continuar" onPress={submeter} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  container: {
    flexGrow: 1,
    padding: espaco.grande,
    gap: espaco.medio,
    backgroundColor: cores.fundo,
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
  linhaSwitch: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.pequeno,
  },
  textoSwitch: {
    flex: 1,
    color: cores.texto,
  },
  resumo: {
    padding: espaco.medio,
    borderRadius: 12,
    backgroundColor: cores.cartao,
    gap: espaco.pequeno,
  },
  resumoLinha: {
    fontSize: 16,
    color: cores.texto,
  },
  botoesResumo: {
    gap: espaco.pequeno,
  },
});
