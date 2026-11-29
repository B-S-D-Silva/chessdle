let express = require("express");
let router = express.Router();
let quizController = require("../controllers/quizController");

router.post("/salvar", function (req, res) {
    quizController.salvar(req, res);
});

module.exports = router;
