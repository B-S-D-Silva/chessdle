let dashboardModel = require("../models/dashboardModel");

function obterResumo(req, res) {
    let idUsuario = Number(req.params.idUsuario);

    if (!Number.isInteger(idUsuario) || idUsuario <= 0) {
        res.status(400).json({ mensagem: "Informe um usuário válido." });
    } else {
        dashboardModel.obterResumo(idUsuario).then(function (resultado) {
            res.json(resultado[0]);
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
