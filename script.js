// ============================================================
// Negra Visão | Quilombo Urbano - JavaScript do site
// Funcionalidades:
//   1) Botões do topo rolam até a seção correta
//   2) Menu destaca a seção que está na tela
//   3) Janela "doe / apoie" (abre, fecha com X, clique fora ou ESC)
//   4) Filtro de eventos por categoria
//   5) Pesquisa de eventos pelo nome
//   6) Mensagem quando nenhum evento é encontrado
//   7) Botão flutuante para voltar ao topo
//
// O jogo da velha (aplicação JavaScript) fica em jogo/index.html
// e é aberto pelo link "jogar" do menu.
// ============================================================


// ---------- 1) botões que rolam até uma seção ----------

document.querySelectorAll("[data-scroll]").forEach(function (botao) {
    botao.addEventListener("click", function () {
        const destino = document.querySelector(botao.dataset.scroll);
        if (destino) {
            destino.scrollIntoView({ behavior: "smooth" });
        }
    });
});


// ---------- 2) destacar no menu a seção visível ----------

const linksMenu = document.querySelectorAll(".desktop-nav a[href^='#']");
const secoes = [];

linksMenu.forEach(function (link) {
    const secao = document.querySelector(link.getAttribute("href"));
    if (secao) {
        secoes.push({ link: link, secao: secao });
    }
});

function marcarMenu() {
    // referência: o meio da janela. A última seção que já passou dela é a "atual"
    const referencia = window.scrollY + window.innerHeight * 0.5;
    let atual = null;

    secoes.forEach(function (item) {
        if (item.secao.offsetTop <= referencia) {
            atual = item;
        }
    });

    linksMenu.forEach(function (link) {
        link.classList.remove("ativo");
    });
    if (atual) {
        atual.link.classList.add("ativo");
    }
}

window.addEventListener("scroll", marcarMenu);
marcarMenu();


// ---------- 3) janela "doe / apoie" ----------

const modal = document.getElementById("modal-apoio");

function abrirApoio() {
    modal.hidden = false;
}

function fecharApoio() {
    modal.hidden = true;
}

document.querySelectorAll("[data-abrir-apoio]").forEach(function (botao) {
    botao.addEventListener("click", abrirApoio);
});

document.querySelectorAll("[data-fechar-apoio]").forEach(function (botao) {
    botao.addEventListener("click", fecharApoio);
});

// clicar no fundo escuro (fora da caixa) fecha
modal.addEventListener("click", function (evento) {
    if (evento.target === modal) {
        fecharApoio();
    }
});

// tecla ESC fecha
document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && !modal.hidden) {
        fecharApoio();
    }
});


// ---------- 4) filtrar eventos por categoria ----------
// ---------- 5) pesquisar eventos pelo nome ----------
// ---------- 6) mensagem quando nenhum evento é encontrado ----------

const botoesFiltro = document.querySelectorAll(".filter-button");
const campoPesquisa = document.getElementById("pesquisa-eventos");
const cardsEventos = document.querySelectorAll(".event-card");
const mensagemSemEventos = document.getElementById("mensagem-sem-eventos");

let categoriaSelecionada = "todos";

function atualizarEventos() {
    const termoPesquisa = campoPesquisa.value.trim().toLocaleLowerCase("pt-BR");
    let quantidadeVisivel = 0;

    cardsEventos.forEach(function (card) {
        const categoriaEvento = card.dataset.categoria;
        const nomeEvento = card.querySelector(".event-info h3").textContent
            .trim()
            .toLocaleLowerCase("pt-BR");

        const combinaCategoria =
            categoriaSelecionada === "todos" ||
            categoriaEvento === categoriaSelecionada;

        const combinaPesquisa = nomeEvento.includes(termoPesquisa);
        const deveMostrar = combinaCategoria && combinaPesquisa;

        card.hidden = !deveMostrar;

        if (deveMostrar) {
            quantidadeVisivel++;
        }
    });

    // Mostra uma orientação quando a busca não encontra resultados.
    mensagemSemEventos.hidden = quantidadeVisivel > 0;
}

botoesFiltro.forEach(function (botao) {
    botao.addEventListener("click", function () {
        categoriaSelecionada = botao.dataset.categoria;

        // Atualiza o destaque visual e o estado acessível dos botões.
        botoesFiltro.forEach(function (outroBotao) {
            const selecionado = outroBotao === botao;
            outroBotao.classList.toggle("ativo", selecionado);
            outroBotao.setAttribute("aria-pressed", selecionado);
        });

        atualizarEventos();
    });
});

// A pesquisa é atualizada enquanto a pessoa digita.
campoPesquisa.addEventListener("input", atualizarEventos);


// ---------- 7) botão flutuante voltar ao topo ----------

const botaoVoltarTopo = document.getElementById("voltar-topo");

function atualizarBotaoVoltarTopo() {
    botaoVoltarTopo.hidden = window.scrollY < 300;
}

window.addEventListener("scroll", atualizarBotaoVoltarTopo);

botaoVoltarTopo.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Define a visibilidade correta caso a página seja recarregada já rolada.
atualizarBotaoVoltarTopo();