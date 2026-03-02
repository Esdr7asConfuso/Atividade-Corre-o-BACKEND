import { Router } from 'express';
import produtoController from '../controllers/produtoControllers.js';
import uploadProduto from '../middlewares/produto.middlewares.js';
const produtoRoutes = Router();

produtoRoutes.get('/produtos', produtoController.selecionarTodos);
produtoRoutes.get('/produto/:idProduto', produtoController.selecionarPorId);
produtoRoutes.post('/produtos',uploadProduto, produtoController.inserirProduto);
produtoRoutes.put('/produtos/:idProduto', uploadProduto, produtoController.alterarProduto);
produtoRoutes.delete('/produtos/:idProduto', produtoController.deleteProduto)

export default produtoRoutes;





