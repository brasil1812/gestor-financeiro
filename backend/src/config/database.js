const dns = require('node:dns');
const mongoose = require('mongoose');

// Faz a conexão da aplicação com o banco de dados MongoDB usando o Mongoose
async function conectarBanco() {
  // Lê a string de conexão definida no arquivo .env
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error('A variável MONGO_URI não foi definida no arquivo .env.');
  }

  // Em algumas redes Windows, o DNS local bloqueia consultas SRV do MongoDB Atlas
  if (mongoUri.startsWith('mongodb+srv://')) {
    dns.setServers(['1.1.1.1', '8.8.8.8']);
  }

  await mongoose.connect(mongoUri);
  console.log('Conectado ao MongoDB com sucesso!');
}

module.exports = { conectarBanco };
