import pool from '../config/db.js'

const categoriaModel = {

    selecionarTodos: async () => {
        const sql = 'SELECT * FROM Categoria';
        const [rows] = await pool.query(sql);
        return rows;
    },

    selecionarPorId: async (pId) => {
        const sql = 'SELECT * FROM Categoria WHERE idCategoria = ?';
        const values = [pId];
        const [rows] = await pool.query(sql, values);
        return rows;
    },

    inserirCategoria: async (pNomeCategoria, pDataCad) => {
        const sql = `
            INSERT INTO Categoria (descricaoCategoria, dataCad)
            VALUES (?, ?)
        `;
        const values = [pNomeCategoria, pDataCad];
        const [rows] = await pool.query(sql, values);
        return rows;
    },

    atualizarCategoria: async (pId, pNomeCategoria, pDataCad) => {
        const sql = `
            UPDATE Categoria 
            SET descricaoCategoria = ?, dataCad = ?
            WHERE idCategoria = ?
        `;
        const values = [pNomeCategoria, pDataCad, pId];
        const [rows] = await pool.query(sql, values);
        return rows;
    },

    deletarCategoria: async (pId) => {
        const sql = 'DELETE FROM Categoria WHERE idCategoria = ?';
        const values = [pId];
        const [rows] = await pool.query(sql, values);
        return rows;
    }

};

export default categoriaModel;