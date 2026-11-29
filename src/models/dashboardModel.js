let database = require("../database/config");

function obterResumo(idUsuario) {
    let instrucaoSql = `
        SELECT COUNT(*) AS tentativas,
               ROUND(AVG(100.0 * acertos / total), 1) AS mediaAcertos,
               ROUND(MAX(100.0 * acertos / total), 1) AS melhorResultado
        FROM quiz_tentativa t
        WHERE usuario_id = ?
          AND EXISTS (SELECT 1 FROM quiz_resposta r WHERE r.tentativa_id = t.id)
    `;
    return database.executar(instrucaoSql, [idUsuario]);
}

function listarTentativas(idUsuario) {
    let instrucaoSql = `
        SELECT id, acertos, total, ROUND(100.0 * acertos / total, 1) AS percentual,
               DATE_FORMAT(finalizada_em, '%Y-%m-%dT%H:%i:%sZ') AS data
        FROM quiz_tentativa t
        WHERE usuario_id = ?
          AND EXISTS (SELECT 1 FROM quiz_resposta r WHERE r.tentativa_id = t.id)
        ORDER BY id DESC LIMIT 10
    `;
    return database.executar(instrucaoSql, [idUsuario]);
}

function listarRevisao(idUsuario) {
    let instrucaoSql = `
        SELECT r.enunciado, COUNT(*) AS respostas, SUM(1 - r.acertou) AS erros
        FROM quiz_resposta r JOIN quiz_tentativa t ON t.id = r.tentativa_id
        WHERE t.usuario_id = ?
        GROUP BY r.enunciado
        HAVING SUM(1 - r.acertou) > 0
        ORDER BY SUM(1 - r.acertou) / COUNT(*) DESC, erros DESC, r.enunciado
        LIMIT 3
    `;
    return database.executar(instrucaoSql, [idUsuario]);
}

module.exports = { obterResumo, listarTentativas, listarRevisao };
