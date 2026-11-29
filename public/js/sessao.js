function validarSessao() {
    let id = Number(sessionStorage.ID_USUARIO);
    if (id > 0 && sessionStorage.NOME_USUARIO && sessionStorage.EMAIL_USUARIO) {
        return true;
    }
    window.location.href = "/login.html";
    return false;
}

function mostrarConta() {
    let nome = document.querySelector("[data-nome]");
    let entrar = document.querySelector("[data-entrar]");
    let sair = document.querySelector("[data-sair]");

    if (Number(sessionStorage.ID_USUARIO) > 0 && sessionStorage.NOME_USUARIO) {
        nome.textContent = sessionStorage.NOME_USUARIO;
        nome.hidden = false;
        entrar.hidden = true;
        sair.hidden = false;
    }
    sair.onclick = limparSessao;
}

function limparSessao() {
    sessionStorage.clear();
    window.location.href = "/";
}

mostrarConta();

function alternarRegra(botao) {
    let texto = document.querySelector(`#${botao.getAttribute("aria-controls")}`);
    texto.hidden = !texto.hidden;
    if (texto.hidden) {
        botao.setAttribute("aria-expanded", "false");
        botao.querySelector("span").textContent = "+";
    } else {
        botao.setAttribute("aria-expanded", "true");
        botao.querySelector("span").textContent = "−";
    }
}
