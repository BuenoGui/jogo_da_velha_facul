const abas_footer_obj = document.querySelectorAll('nav')[0]
const html_abas = document.querySelectorAll(`[id*="conteudo_"]`)
const abas_html = {
    cores: html_abas[0],
    fontes: html_abas[1],
    fundos: html_abas[2]
}

abas_footer_obj.addEventListener("click", function(event){

    const aba_antiga = document.getElementsByClassName('conteudo_ativo')[0]
    const botao_clicado_nome = event.target.id;
    const botao_clicado = event.target;

    //Desabilitar a linha do <nav> como selecionável
    if (!event.target.classList.contains("abas")) {
    return;
    }
    cores_das_abas(botao_clicado)

    aba_antiga.classList.remove('conteudo_ativo')
    abas_html[`${botao_clicado_nome}`].classList.add('conteudo_ativo')

})

function cores_das_abas(botao_clicado){
    
    if (botao_clicado.classList.contains("selecionado")) {
        return;
    }

    const abas = [abas_footer_obj.children[0], abas_footer_obj.children[1], abas_footer_obj.children[2]];    

    abas.forEach(aba => {
        aba.classList.remove("selecionado");
    });
    botao_clicado.classList.add("selecionado")
}

let dados_cores_times = localStorage.getItem('cores_times')
let cores_times;

const campos_cores = document.querySelectorAll(".mostruario_escolha_cor")

function trocar_cor_fontes(campo_de_cor) {
    const time_alterando = campo_de_cor.parentElement
    const letra_alterando = time_alterando.querySelector('.mostruario_letra')

    letra_alterando.style.color = campo_de_cor.value
}

// altera a cor das letras
campos_cores.forEach(function(campo_de_cor) {
    campo_de_cor.addEventListener('input', function() {
        trocar_cor_fontes(campo_de_cor)
    })
})

const fontes_obj = document.getElementsByClassName("fontes")[0]
const abas_fontes = fontes_obj.querySelectorAll(`:scope > div`)
const btns_fontes = document.querySelectorAll(".btn_fonte")
const botoes_fontes = {
    anterior: btns_fontes[0],
    proximo: btns_fontes[1]
}

const nome_fontes = ['Modak', 'Sarina', 'Sigmar']

function andar_fonte_direita() {
    const ultima_fonte = nome_fontes.pop()
    nome_fontes.unshift(ultima_fonte)
}

function andar_fonte_esquerda() {
    const primeira_fonte = nome_fontes.shift()
    nome_fontes.push(primeira_fonte)
}

function aplicar_fonte() {
    abas_fontes.forEach(function(carta, posicao) {
        const letras_carta = carta.querySelectorAll('h2')
        
        letras_carta.forEach(function(letra) {
            letra.style.fontFamily = nome_fontes[posicao]
        })
    })
}

botoes_fontes.anterior.addEventListener('click', function() {
    andar_fonte_esquerda()
    aplicar_fonte()
})

botoes_fontes.proximo.addEventListener('click', function() {
    andar_fonte_direita()
    aplicar_fonte()
})



