let database = require("../database/config");
let questoes = require("../../public/js/questoes");

function salvar(idUsuario, acertos, respostas) {
    let instrucaoSql = `
        INSERT INTO quiz_tentativa (usuario_id, chave_tentativa, versao, acertos, total, finalizada_em)
        VALUES (?, UUID(), '1', ?, ?, UTC_TIMESTAMP())
    `;

    return database.executar(instrucaoSql, [idUsuario, acertos, questoes.length]).then(function (resultado) {
        let valores = [];

        for (let i = 0; i < questoes.length; i++) {
            let pergunta = questoes[i];
            valores.push([
                resultado.insertId,
                i + 1,
                pergunta.enunciado,
                pergunta.alternativas[respostas[i]],
                pergunta.alternativas[pergunta.respostaCorreta],
                respostas[i] === pergunta.respostaCorreta
            ]);
        }

        return database.executar(
            "INSERT INTO quiz_resposta (tentativa_id, ordem, enunciado, alternativa_escolhida, alternativa_correta, acertou) VALUES ?",
            [valores]
        );
    });
}

module.exports = { salvar };
