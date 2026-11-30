let quizModel = require("../models/quizModel");
let questoes = require("../../public/js/questoes");

function salvar(req, res) {
    let idUsuario = Number(req.body.idUsuarioServer);
    let respostas = req.body.respostasServer;
    let acertos = 0;

    if (!Number.isInteger(idUsuario) || idUsuario <= 0) {
        res.status(400).json({ mensagem: "Entre na sua conta para responder." });
        return;
    }

    if (!Array.isArray(respostas)) {
        res.status(400).json({ mensagem: "Envie as respostas do quiz." });
        return;
    }

    if (respostas.length !== questoes.length) {
        res.status(400).json({ mensagem: "Responda todas as perguntas." });
        return;
    }

    for (let i = 0; i < questoes.length; i++) {
        let resposta = respostas[i];
        let pergunta = questoes[i];

        if (!Number.isInteger(resposta)) {
            res.status(400).json({ mensagem: "Escolha uma alternativa válida." });
            return;
        }

        if (resposta < 0 || resposta >= pergunta.alternativas.length) {
            res.status(400).json({ mensagem: "Escolha uma alternativa válida." });
            return;
        }
        if (resposta === pergunta.respostaCorreta) {
            acertos++;
        }
    }

    quizModel.salvar(idUsuario, acertos, respostas).then(function () {
        res.json({ acertos: acertos, total: questoes.length });
    }).catch(function (erro) {
        if (erro.code === "ER_NO_REFERENCED_ROW" || erro.code === "ER_NO_REFERENCED_ROW_2") {
            res.status(400).json({ mensagem: "Conta não encontrada. Entre novamente." });
        } else {
            res.status(500).json({ mensagem: "Não foi possível salvar. Tente novamente." });
        }
    });
}

module.exports = { salvar };
