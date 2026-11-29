const mongoose = require('mongoose');

// Lista de categorias permitidas no sistema
const CATEGORIAS_VALIDAS = [
  'Salário',
  'Freelance',
  'Investimentos',
  'Alimentação',
  'Moradia',
  'Transporte',
  'Saúde',
  'Educação',
  'Lazer',
  'Outros',
];

// Schema define os campos e regras de validação de cada movimentação no MongoDB
const movimentacaoSchema = new mongoose.Schema(
  {
    descricao: {
      type: String,
      required: [true, 'A descrição é obrigatória.'],
      trim: true,
      maxlength: [120, 'A descrição deve ter no máximo 120 caracteres.'],
    },
    tipo: {
      type: String,
      required: [true, 'O tipo é obrigatório.'],
      enum: {
        values: ['receita', 'despesa'],
        message: 'O tipo deve ser "receita" ou "despesa".',
      },
    },
    categoria: {
      type: String,
      required: [true, 'A categoria é obrigatória.'],
      enum: {
        values: CATEGORIAS_VALIDAS,
        message: 'Categoria inválida.',
      },
    },
    valor: {
      type: Number,
      required: [true, 'O valor é obrigatório.'],
      min: [0.01, 'O valor deve ser maior que zero.'],
    },
    data: {
      type: Date,
      required: [true, 'A data é obrigatória.'],
      default: Date.now,
    },
  },
  {
    // Adiciona automaticamente os campos createdAt e updatedAt
    timestamps: true,
  }
);

// Cria o Model usado pelo controller para salvar, buscar, editar e excluir no banco
const Movimentacao = mongoose.model('Movimentacao', movimentacaoSchema);

module.exports = { Movimentacao, CATEGORIAS_VALIDAS };
