let usuarioModel = require("../models/usuarioModel");

function cadastrar(req, res) {
    let nome = req.body.nomeServer;
    let email = req.body.emailServer;
    let senha = req.body.senhaServer;

    if (typeof nome !== "string" || nome.trim() === "" || nome.length > 100) {
        res.status(400).json({ mensagem: "Informe seu nome." });
    } else if (typeof email !== "string" || !email.includes("@") || !email.includes(".") || email.length > 254) {
        res.status(400).json({ mensagem: "Informe um e-mail válido." });
    } else if (typeof senha !== "string" || senha.length < 8 || senha.length > 128) {
        res.status(400).json({ mensagem: "Use uma senha com 8 a 128 caracteres." });
    } else {
        usuarioModel.cadastrar(nome.trim(), email.trim(), senha).then(function () {
            res.status(201).json({ mensagem: "Conta criada. Agora entre pelo link Entrar." });
        }).catch(function (erro) {
            if (erro.code === "ER_DUP_ENTRY") {
                res.status(409).json({ mensagem: "Este e-mail já está cadastrado." });
            } else {
                res.status(500).json({ mensagem: "Não foi possível criar a conta." });
            }
        });
    }
}

function autenticar(req, res) {
    let email = req.body.emailServer;
    let senha = req.body.senhaServer;

    if (typeof email !== "string" || email.trim() === "" || typeof senha !== "string" || senha === "") {
        res.status(400).json({ mensagem: "Informe seu e-mail e sua senha." });
    } else {
        usuarioModel.autenticar(email.trim(), senha).then(function (usuarios) {
            if (usuarios.length === 1) {
                res.json(usuarios[0]);
            } else {
                res.status(403).json({ mensagem: "E-mail ou senha inválidos." });
            }
        }).catch(function () {
            res.status(500).json({ mensagem: "Não foi possível entrar." });
        });
    }
}

module.exports = { cadastrar, autenticar };
