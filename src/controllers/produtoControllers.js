import uploadProduto from '../middlewares/produto.middlewares.js';
import produtoModel from '../models/produtoModels.js'
const produtoController = {

    upload: async  (req, res)=> {
        try {
            if(!req.file){
                return res.status(400).json({message: 'Arquivo não enviado'});
        }

        res.status(200).json({
            message: 'Upload realizado com Sucesso',
            file: {
                filename: req.file.filename,
                size: req.file.size,
                mimetype: req.file.mimetype,
            }
        })

        } catch (error) {
            console.error(error);
            res.status(500).json({message: 'Ocorreu um erro no servidor',
                errorMessage:error.message});
        }
    },


    selecionarTodos: async (req, res) => {
        try {
            const dados = await produtoModel.selecionarTodos();
            res.json(dados);
        } catch (error) {
            res.status(500).json({ erro: error.message });
        }
    },

    selecionarPorId: async (req, res) => {
        try {
            const { id } = req.params;
            const dados = await produtoModel.selecionarPorId(id);
            res.json(dados);
        } catch (error) {
            res.status(500).json({ erro: error.message });
        }
    },

    inserirProduto: async(req, res) => {
        try {
            const { idCategoria, nomeProduto, valorProduto, dataCad } = req.body;

            const nomeImagem = req.file ? req.file.filename : null;

            const resultado = await produtoModel.adicionarProduto(
                idCategoria,
                nomeProduto,
                valorProduto,
                nomeImagem,
                dataCad
            );

            res.status(201).json(resultado);

        } catch (error) {
            res.status(500).json({ erro: error.message });
        }
    },

   alterarProduto: async (req, res) => {
        try {
            const { id } = req.params;
            const { idCategoria, nomeProduto, valorProduto, dataCad } = req.body;

            const nomeImagem = req.file ? req.file.filename : null;

            const resultado = await produtoModel.alterarProduto(
                id,
                idCategoria,
                nomeProduto,
                valorProduto,
                nomeImagem,
                dataCad
            );

            res.json(resultado);

        } catch (error) {
            res.status(500).json({ erro: error.message });
        }
    },

    deleteProduto: async (req, res) => {
        try {
            const { id } = req.params;
            const resultado = await produtoModel.deleteProduto(id);
            res.json(resultado);
        } catch (error) {
            res.status(500).json({ erro: error.message });
        }
    }

};

export default produtoController;