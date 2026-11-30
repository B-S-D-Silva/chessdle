let dashboardModel = require("../models/dashboardModel");

function obterResumo(req, res) {
    let idUsuario = Number(req.params.idUsuario);

    if (!Number.isInteger(idUsuario) || idUsuario <= 0) {
        res.status(400).json({ mensagem: "Informe um usuário válido." });
    } else {
        dashboardModel.obterResumo(idUsuario).then(function (resultado) {
            let quantidade = resultado.length;
            let soma = 0;
            let melhor = 0;
            let media = 0;

            for (let i = 0; i < quantidade; i++) {
                let percentual = resultado[i].acertos / resultado[i].total * 100;
                soma += percentual;

                if (percentual > melhor) {
                    melhor = percentual;
                }
            }

            if (quantidade > 0) {
                media = soma / quantidade;
            }

            res.json({
                tentativas: quantidade,
                mediaAcertos: media,
                melhorResultado: melhor
            });
        }).catch(function () {
            res.status(500).json({ mensagem: "Não foi possível carregar os resultados." });
        });
    }
}

function listarTentativas(req, res) {
    let idUsuario = Number(req.params.idUsuario);

    if (!Number.isInteger(idUsuario) || idUsuario <= 0) {
        res.status(400).json({ mensagem: "Informe um usuário válido." });
    } else {
        dashboardModel.listarTentativas(idUsuario).then(function (resultado) {
            for (let i = 0; i < resultado.length; i++) {
                let tentativa = resultado[i];
                let percentual = tentativa.acertos / tentativa.total * 100;
                tentativa.percentual = Number(percentual.toFixed(1));
            }

            res.json(resultado);
        }).catch(function () {
            res.status(500).json({ mensagem: "Não foi possível carregar os resultados." });
        });
    }
}

function listarRevisao(req, res) {
    let idUsuario = Number(req.params.idUsuario);

    if (!Number.isInteger(idUsuario) || idUsuario <= 0) {
        res.status(400).json({ mensagem: "Informe um usuário válido." });
    } else {
        dashboardModel.listarRevisao(idUsuario).then(function (resultado) {
            res.json(resultado);
        }).catch(function () {
            res.status(500).json({ mensagem: "Não foi possível carregar os resultados." });
        });
    }
}

module.exports = { obterResumo, listarTentativas, listarRevisao };
