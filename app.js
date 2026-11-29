let ambiente = process.env.AMBIENTE_PROCESSO || "desenvolvimento";
let caminhoEnv = ".env.dev";

if (ambiente === "producao") {
    caminhoEnv = ".env";
}

require("dotenv").config({ path: caminhoEnv });

let express = require("express");
let path = require("path");
let app = express();

let indexRouter = require("./src/routes/index");
let usuarioRouter = require("./src/routes/usuarios");
let quizRouter = require("./src/routes/quiz");
let dashboardRouter = require("./src/routes/dashboard");

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRouter);
app.use("/usuarios", usuarioRouter);
app.use("/quiz", quizRouter);
app.use("/dashboard", dashboardRouter);

if (require.main === module) {
    app.listen(process.env.APP_PORT, function () {
        console.log(`Site disponível em http://${process.env.APP_HOST}:${process.env.APP_PORT}`);
    });
}

module.exports = app;
