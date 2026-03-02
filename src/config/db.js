import mysql from 'mysql2/promise';

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '1234',
    database: 'lojaquinze',
    port: 3306,
    waitForConnections: true,
    connectionLimit: 10, 
    queueLimit: 0 
});

// (async () => {
//     try {
//         const connection = await pool.getConnection();
//         console.log('conectado ao mysql');
//         connection.release();
//     } catch (error) {
//         console.error('erro ao tentar conectar ao mysql: ${error}');

//     }
// })();


export default pool ;