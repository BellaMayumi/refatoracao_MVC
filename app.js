
import express from 'express';
import produtoRoutes from './routes/produtoRoutes.js';

const app = express();
const PORT = 3000;

// Middleware para interpretar JSON
app.use(express.json());

// Conecta as rotas
app.use('/produtos', produtoRoutes);

// Inicialização do servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
