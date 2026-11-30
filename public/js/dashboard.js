let mensagemDashboard = document.querySelector("#mensagem-dashboard");
let botaoAtualizar = document.querySelector("#atualizar-dashboard");
let historico = document.querySelector("#historico-quiz");
let grafico = document.querySelector("#grafico-quiz");
let revisao = document.querySelector("#lista-revisao");
let conteudoDashboard = document.querySelector("#conteudo-dashboard");

function mostrarResumo(resumo) {
    let media = "—";
    let melhor = "—";
    if (Number(resumo.tentativas) > 0) {
        media = `${Number(resumo.mediaAcertos).toFixed(1)}%`;
        melhor = `${Number(resumo.melhorResultado).toFixed(1)}%`;
    }
    document.querySelector("#kpi-tentativas").textContent = resumo.tentativas;
    document.querySelector("#kpi-media").textContent = media;
    document.querySelector("#kpi-melhor").textContent = melhor;
    document.querySelector("#melhor-percentual").textContent = melhor;
}

function mostrarEvolucao(tentativas) {
    let evolucao = document.querySelector("#kpi-evolucao");
    let textoEvolucao = document.querySelector("#texto-evolucao");
    evolucao.textContent = "—";
    evolucao.className = "valor-indicador";
    textoEvolucao.textContent = "A evolução fica disponível após duas tentativas.";

    if (tentativas.length >= 2) {
        let ultima = Number(tentativas[0].percentual);
        let anterior = Number(tentativas[1].percentual);
        let diferenca = ultima - anterior;
        evolucao.textContent = `${diferenca.toFixed(1)} p.p.`;
        textoEvolucao.textContent = "A última tentativa teve o mesmo percentual da anterior.";
        if (diferenca > 0) {
            evolucao.textContent = `+${diferenca.toFixed(1)} p.p.`;
            textoEvolucao.textContent = "Seu percentual de acertos aumentou em relação à tentativa anterior.";
        } else if (diferenca < 0) {
            evolucao.className = "valor-indicador negativo";
            textoEvolucao.textContent = "Seu percentual caiu. Confira as perguntas para revisar antes de tentar de novo.";
        }
    }

}

function listarTentativas(tentativas, total) {
    historico.innerHTML = "";
    grafico.innerHTML = "";
    document.querySelector("#historico-vazio").hidden = tentativas.length > 0;
    if (tentativas.length === 0) {
        grafico.innerHTML = '<p class="estado-vazio">Conclua seu primeiro quiz para ver a evolução.</p>';
    }
    for (let i = 0; i < tentativas.length; i++) {
        let tentativa = tentativas[i];
        let numero = Number(total) - i;
        let percentual = Number(tentativa.percentual);
        let data = new Date(tentativa.data).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });

        historico.innerHTML += `
            <div class="linha-historico" role="row">
                <span role="cell">#${numero}</span>
                <span role="cell">${data}</span>
                <span role="cell">${Number(tentativa.acertos)} de ${Number(tentativa.total)}</span>
                <span class="resultado-historico" role="cell">${percentual.toFixed(1)}%</span>
            </div>`;
        grafico.innerHTML = `
            <div class="coluna-grafico" role="listitem" aria-label="Tentativa ${numero}: ${percentual.toFixed(1)}% de acertos">
                <span>${percentual.toFixed(1)}%</span>
                <div class="trilho-grafico" aria-hidden="true">
                    <div class="barra-grafico" style="height: ${percentual}%"></div>
                </div>
                <span>#${numero}</span>
            </div>${grafico.innerHTML}`;
    }
}

function listarRevisao(perguntas, total) {
    revisao.innerHTML = "";
    if (total === 0) {
        revisao.innerHTML = '<p class="estado-vazio">Conclua um quiz para descobrir o que revisar.</p>';
    } else if (perguntas.length === 0) {
        revisao.innerHTML = '<p class="estado-vazio">Nenhum erro registrado. Belo jogo!</p>';
    }
    for (let i = 0; i < perguntas.length; i++) {
        revisao.innerHTML += `
            <div class="item-revisao" role="listitem">
                <p id="revisao-${i}"></p>
                <span id="erros-${i}"></span>
            </div>`;
    }
    for (let i = 0; i < perguntas.length; i++) {
        document.querySelector(`#revisao-${i}`).textContent = perguntas[i].enunciado;
        document.querySelector(`#erros-${i}`).textContent = `${perguntas[i].erros} erro(s) em ${perguntas[i].respostas} resposta(s).`;
    }
}

function lerResposta(resposta) {
    if (!resposta.ok) {
        throw new Error("Não foi possível carregar.");
    }
    return resposta.json();
}

function carregarDashboard() {
    if (!validarSessao() || botaoAtualizar.disabled) {
        return;
    }
    let idUsuario = sessionStorage.ID_USUARIO;
    let resumo = {};
    let tentativas = [];
    botaoAtualizar.disabled = true;
    conteudoDashboard.setAttribute("aria-busy", "true");
    mensagemDashboard.textContent = "Carregando seus resultados…";

    fetch(`/dashboard/obterResumo/${idUsuario}`).then(lerResposta).then(function (dados) {
        resumo = dados;
        return fetch(`/dashboard/listarTentativas/${idUsuario}`);
    }).then(lerResposta).then(function (dados) {
        tentativas = dados;
        return fetch(`/dashboard/listarRevisao/${idUsuario}`);
    }).then(lerResposta).then(function (perguntas) {
        let total = Number(resumo.tentativas);
        mostrarResumo(resumo);
        mostrarEvolucao(tentativas);
        listarTentativas(tentativas, total);
        listarRevisao(perguntas, total);
        mensagemDashboard.textContent = "Resultados atualizados. Clique nos indicadores para explorar.";
        if (total === 0) {
            mensagemDashboard.textContent = "Conclua o quiz para registrar seu primeiro resultado.";
        }
        botaoAtualizar.disabled = false;
        conteudoDashboard.setAttribute("aria-busy", "false");
    }).catch(function () {
        botaoAtualizar.disabled = false;
        conteudoDashboard.setAttribute("aria-busy", "false");
        mensagemDashboard.textContent = "Não foi possível atualizar. Clique em Atualizar resultados para tentar novamente.";
    });
}

botaoAtualizar.onclick = carregarDashboard;
carregarDashboard();
