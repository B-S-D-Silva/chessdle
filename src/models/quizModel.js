let database = require("../database/config");
let questoes = require("../../public/js/questoes");

function salvar(idUsuario, acertos, respostas) {
    let sql = `
        INSERT INTO tentativa (fkUsuario, acertos, total, dtTentativa)
        VALUES (?, ?, ?, UTC_TIMESTAMP())
    `;
    let dados = [idUsuario, acertos, questoes.length];

    return database.executar(sql, dados).then(function (resultado) {
        let idTentativa = resultado.insertId;
        return salvarRespostas(idTentativa, respostas);
    });
}

function salvarRespostas(idTentativa, respostas) {
    let dados = [];

    for (let i = 0; i < questoes.length; i++) {
        let pergunta = questoes[i];
        let ordem = i + 1;
        let escolhida = pergunta.alternativas[respostas[i]];
        let correta = pergunta.alternativas[pergunta.respostaCorreta];
        let acertou = 0;

        if (respostas[i] === pergunta.respostaCorreta) {
            acertou = 1;
        }

        dados.push([idTentativa, ordem, pergunta.enunciado, escolhida, correta, acertou]);
    }

    let sql = `
        INSERT INTO resposta
        (fkTentativa, ordem, enunciado, alternativaEscolhida, alternativaCorreta, acertou)
        VALUES ?
    `;
    return database.executar(sql, [dados]);
}

module.exports = { salvar };
