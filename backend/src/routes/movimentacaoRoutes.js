const express = require('express');
const {
  listarMovimentacoes,
  obterResumo,
  buscarMovimentacaoPorId,
  criarMovimentacao,
  atualizarMovimentacao,
  removerMovimentacao,
} = require('../controllers/movimentacaoController');

const router = express.Router();

// Rota do resumo vem antes de /:id para não confundir "resumo" com um ID
router.get('/resumo', obterResumo);

// CRUD completo usando os verbos HTTP corretos
router.get('/', listarMovimentacoes);          // Listar (com filtros opcionais)
router.get('/:id', buscarMovimentacaoPorId);   // Buscar 1 por ID
router.post('/', criarMovimentacao);           // Criar nova
router.put('/:id', atualizarMovimentacao);     // Atualizar existente
router.delete('/:id', removerMovimentacao);    // Excluir

module.exports = router;
