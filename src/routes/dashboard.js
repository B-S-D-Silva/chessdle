let express = require("express");
let router = express.Router();
let dashboardController = require("../controllers/dashboardController");

router.get("/obterResumo/:idUsuario", function (req, res) {
    dashboardController.obterResumo(req, res);
});

router.get("/listarTentativas/:idUsuario", function (req, res) {
    dashboardController.listarTentativas(req, res);
});

router.get("/listarRevisao/:idUsuario", function (req, res) {
    dashboardController.listarRevisao(req, res);
});

module.exports = router;
