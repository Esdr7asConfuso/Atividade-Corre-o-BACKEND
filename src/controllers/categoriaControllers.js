import categoriaModel from '../models/categoriaModels.js';

const categoriaController = {

    selecionarTodos: async (req, res) =>{
        try {
            const dados = await categoriaModel.selecionarTodos();
            res.json(dados);
        } catch (error) {
            res.status(500).json({ erro: error.message });
        }
    },

    selecionarPorId: async (req, res) =>{
        try {
            const { id } = req.params;
            const dados = await categoriaModel.selecionarPorId(id);
            res.json(dados);
        } catch (error) {
            res.status(500).json({ erro: error.message });
        }
    },

    inserirCategoria: async (req, res) =>{
        try {
            const { descricaoCategoria, dataCad } = req.body;

            const resultado = await categoriaModel.inserirCategoria(
                descricaoCategoria,
                dataCad
            );

            res.status(201).json(resultado);

        } catch (error) {
            res.status(500).json({ erro: error.message });
        }
    },

    alterarCategoria:async (req, res) => {
        try {
            const { id } = req.params;
            const { descricaoCategoria, dataCad } = req.body;

            const resultado = await categoriaModel.atualizarCategoria(
                id,
                descricaoCategoria,
                dataCad
            );

            res.json(resultado);

        } catch (error) {
            res.status(500).json({ erro: error.message });
        }
    },

    deleteCategoria: async (req, res)=> {
        try {
            const { id } = req.params;
            const resultado = await categoriaModel.deletarCategoria(id);
            res.json(resultado);
        } catch (error) {
            res.status(500).json({ erro: error.message });
        }
    }

};

export default categoriaController;