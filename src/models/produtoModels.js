import pool from '../config/db.js';

const produtoModel = {

    selecionarTodos: async () => {
        const sql = 'SELECT * FROM produtos';
        const [rows] = await pool.query(sql);
        return rows;
    },

    selecionarPorId: async (pId) => {
        const sql = 'SELECT * FROM produtos WHERE idProduto = ?';
        const values = [pId];
        const [rows] = await pool.query(sql, values);
        return rows;
    },

    adicionarProduto: async (pIdCategoria, pNomeProduto, pValorProduto, pVinculoImagem, pDataCad) => {
        const sql = `
            INSERT INTO produtos 
            (idCategoria, nomeProduto, valorProduto, vinculoImagem, dataCad) 
            VALUES (?, ?, ?, ?, ?)
        `;
        const values = [pIdCategoria, pNomeProduto, pValorProduto, pVinculoImagem, pDataCad];
        const [result] = await pool.query(sql, values);
        return result;
    },

    alterarProduto: async (pId, pIdCategoria, pNomeProduto, pValorProduto, pVinculoImagem, pDataCad) => {
        const sql = `
            UPDATE produtos 
            SET idCategoria = ?, nomeProduto = ?, valorProduto = ?, vinculoImagem = ?, dataCad = ?
            WHERE idProduto = ?
        `;
        const values = [pIdCategoria, pNomeProduto, pValorProduto, pVinculoImagem, pDataCad, pId];
        const [result] = await pool.query(sql, values);
        return result;
    },

    deleteProduto: async (pId) => {
        const sql = "DELETE FROM produtos WHERE idProduto = ?";
        const values = [pId];
        const [result] = await pool.query(sql, values);
        return result;
    }

};

export default produtoModel;