// Tipos possíveis de uma movimentação financeira
export type TipoMovimentacao = 'receita' | 'despesa';

// Estrutura de uma movimentação (mesmos campos salvos no MongoDB)
export interface Movimentacao {
  _id?: string;
  descricao: string;
  tipo: TipoMovimentacao;
  categoria: string;
  valor: number;
  data: string;
}

// Estrutura do resumo retornado pela rota GET /api/movimentacoes/resumo
export interface ResumoFinanceiro {
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}

// Configuração visual de cada categoria (nome, cor principal e cor de fundo)
export interface CategoriaConfig {
  nome: string;
  cor: string;
  corFundo: string;
}

// Lista de categorias usadas no formulário, filtro, lista colorida e gráfico
export const CATEGORIAS: CategoriaConfig[] = [
  { nome: 'Salário', cor: '#15803d', corFundo: '#dcfce7' },
  { nome: 'Freelance', cor: '#0f766e', corFundo: '#ccfbf1' },
  { nome: 'Investimentos', cor: '#1d4ed8', corFundo: '#dbeafe' },
  { nome: 'Alimentação', cor: '#c2410c', corFundo: '#ffedd5' },
  { nome: 'Moradia', cor: '#7e22ce', corFundo: '#f3e8ff' },
  { nome: 'Transporte', cor: '#a16207', corFundo: '#fef9c3' },
  { nome: 'Saúde', cor: '#be123c', corFundo: '#ffe4e6' },
  { nome: 'Educação', cor: '#4338ca', corFundo: '#e0e7ff' },
  { nome: 'Lazer', cor: '#be185d', corFundo: '#fce7f3' },
  { nome: 'Outros', cor: '#475569', corFundo: '#f1f5f9' },
];

// Busca a cor de uma categoria pelo nome (ou retorna cinza como padrão)
export function obterConfigCategoria(nomeCategoria: string): CategoriaConfig {
  const encontrada = CATEGORIAS.find((cat) => cat.nome === nomeCategoria);

  if (encontrada) {
    return encontrada;
  }

  return { nome: nomeCategoria, cor: '#475569', corFundo: '#f1f5f9' };
}
