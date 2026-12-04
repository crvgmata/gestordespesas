import type { Despesa } from '../features/despesas/types';

export type RootStackParamList = {
  Home: undefined;
  Perfil: undefined;
  Despesas: { nome: string; orcamento: number };
  Detalhe: { despesa: Despesa };
};
