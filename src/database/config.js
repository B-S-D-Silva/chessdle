let mysql = require("mysql2");

let mySqlConfig = {
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
};

function executar(instrucao, valores) {
    return new Promise(function (resolve, reject) {
        let conexao = mysql.createConnection(mySqlConfig);

        conexao.query(instrucao, valores, function (erro, resultado) {
            conexao.end();
            if (erro) {
                reject(erro);
            } else {
                resolve(resultado);
            }
        });
    });
}

module.exports = { executar };
