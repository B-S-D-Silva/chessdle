let database = require("../database/config");

function obterResumo(idUsuario) {
    let instrucaoSql = `
        SELECT acertos, total
        FROM tentativa t
        WHERE fkUsuario = ?
          AND EXISTS (SELECT 1 FROM resposta r WHERE r.fkTentativa = t.idTentativa)
    `;
    return database.executar(instrucaoSql, [idUsuario]);
}

function listarTentativas(idUsuario) {
    let instrucaoSql = `
        SELECT idTentativa AS id, acertos, total,
               DATE_FORMAT(dtTentativa, '%Y-%m-%dT%H:%i:%sZ') AS data
        FROM tentativa t
        WHERE fkUsuario = ?
          AND EXISTS (SELECT 1 FROM resposta r WHERE r.fkTentativa = t.idTentativa)
        ORDER BY idTentativa DESC LIMIT 10
    `;
    return database.executar(instrucaoSql, [idUsuario]);
}

function listarRevisao(idUsuario) {
    let instrucaoSql = `
        SELECT r.enunciado, COUNT(*) AS respostas, SUM(1 - r.acertou) AS erros
        FROM resposta r JOIN tentativa t ON t.idTentativa = r.fkTentativa
        WHERE t.fkUsuario = ?
        GROUP BY r.enunciado
        HAVING erros > 0
        ORDER BY erros / respostas DESC, erros DESC, r.enunciado
        LIMIT 3
    `;
    return database.executar(instrucaoSql, [idUsuario]);
}

module.exports = { obterResumo, listarTentativas, listarRevisao };
