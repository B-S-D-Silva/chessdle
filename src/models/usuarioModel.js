let database = require("../database/config");

function autenticar(email, senha) {
    let instrucaoSql = "SELECT idUsuario AS id, nome, email FROM usuario WHERE email = ? AND BINARY senha = ?";
    return database.executar(instrucaoSql, [email, senha]);
}

function cadastrar(nome, email, senha) {
    let instrucaoSql = "INSERT INTO usuario (nome, email, senha) VALUES (?, ?, ?)";
    return database.executar(instrucaoSql, [nome, email, senha]);
}

module.exports = { autenticar, cadastrar };
