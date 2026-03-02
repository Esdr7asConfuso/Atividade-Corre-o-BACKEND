import { Router } from 'express';
import categoriaController  from '../controllers/categoriaControllers.js';

const categoriaRoutes = Router();

categoriaRoutes.get('/categorias', categoriaController.selecionarTodos);
categoriaRoutes.get('/categorias/:id', categoriaController.selecionarPorId);
categoriaRoutes.post('/categorias', categoriaController.inserirCategoria)
categoriaRoutes.put('/categorias/:id',categoriaController.alterarCategoria);
categoriaRoutes.delete('/categorias/:id', categoriaController.deleteCategoria)

export default categoriaRoutes;