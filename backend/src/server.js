// Carrega as variáveis do arquivo .env (MONGO_URI e PORT)
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { conectarBanco } = require('./config/database');
const movimentacaoRoutes = require('./routes/movimentacaoRoutes');

// Cria a aplicação Express
const app = express();
const PORT = process.env.PORT || 3000;

// Permite que o frontend Angular (porta 4200) acesse esta API (porta 3000)
app.use(cors());

// Permite que o Express leia o corpo das requisições em formato JSON
app.use(express.json());

// Rota simples para testar se a API está funcionando
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', mensagem: 'API Gestor Financeiro em execução.' });
});

// Todas as rotas de movimentações começam com /api/movimentacoes
app.use('/api/movimentacoes', movimentacaoRoutes);

// Primeiro conecta no MongoDB e depois sobe o servidor HTTP
async function iniciarServidor() {
  try {
    await conectarBanco();
    app.listen(PORT, () => {
      console.log(`Servidor rodando em http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Erro ao iniciar o servidor:', error.message);
    process.exit(1);
  }
}

iniciarServidor();
