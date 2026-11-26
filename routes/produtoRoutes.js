
// Importa o Router do Express
import { Router } from 'express';

// Importa as funções do Controller
import {
    getProdutos,
    getProdutosPorCategoria,
    getProdutoPorId,
    postProduto,
    putProduto,
    deleteProduto
} from '../controllers/produtoController.js';

const router = Router();

// Rotas dos produtos
router.get('/', getProdutos);
router.get('/categoria/:categoria', getProdutosPorCategoria);
router.get('/:id', getProdutoPorId);
router.post('/', postProduto);
router.put('/:id', putProduto);
router.delete('/:id', deleteProduto);

export default router;
