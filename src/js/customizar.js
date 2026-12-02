const abas_footer_obj = document.querySelectorAll('nav')[0]
const html_abas = document.querySelectorAll(`[id*="conteudo_"]`)
const abas_html = {
    cores: html_abas[0],
    fontes: html_abas[1],
    fundos: html_abas[2]
}

const letra_mostruario_x = document.getElementsByClassName('mostruario_jogador_x')[0].children[0]
const letra_mostruario_o = document.getElementsByClassName('mostruario_jogador_o')[0].children[0]

const letras_fontes_x = document.querySelectorAll('.carta_fonte .x')
const letras_fontes_o = document.querySelectorAll('.carta_fonte .o')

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

let cores_times = localStorage.getItem('cores_times')

if(cores_times === null) {
    cores_times = {
        x: '#2563eb',
        o: '#ef4444'
    }
} else {
    cores_times = JSON.parse(cores_times)
}

const input_bg = document.getElementById('troca_background')
let dados_bg = localStorage.getItem('imagem_bg')

if(dados_bg === null) {
    dados_bg = '../images/background.jpg'
}

salvar_bg()

const nome_fontes = [ 'Modak', 'Sigmar', 'Sarina']

let fonte_texto = localStorage.getItem('fonte')
if(fonte_texto === null) {
    fonte_texto = 'Sigmar'
}

trocar_fonte(fonte_texto);
aplicar_fonte_mostruario()

const campos_cores = document.querySelectorAll(".mostruario_escolha_cor")

// coloca cor nos inputs
campos_cores[0].value = cores_times.x
campos_cores[1].value = cores_times.o

pintar_customizacao()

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

function andar_fonte_direita() {
    const proximo = nome_fontes.shift()
    nome_fontes.push(proximo)

    trocar_fonte(nome_fontes[1])
}

function andar_fonte_esquerda() {
    const anterior = nome_fontes.pop()
    nome_fontes.unshift(anterior)

    trocar_fonte(nome_fontes[1])
}

function aplicar_fonte_carta() {
    abas_fontes.forEach(function(carta, posicao) {
        const letras_carta = carta.querySelectorAll('h2')
        
        letras_carta.forEach(function(letra) {
            letra.style.fontFamily = nome_fontes[posicao]
        })
    })
}

function aplicar_fonte_mostruario() {
    letra_mostruario_x.style.fontFamily = localStorage.getItem('fonte');
    letra_mostruario_o.style.fontFamily = localStorage.getItem('fonte');
}

function trocar_cor_fontes(campo_de_cor) {
    const time_alterando = campo_de_cor.parentElement
    const letra_alterando = time_alterando.querySelector('.mostruario_letra')

    letra_alterando.style.color = campo_de_cor.value

    if(time_alterando.classList.contains('mostruario_jogador_x')) {
        salvar_cor('x', campo_de_cor.value)
    } else {
        salvar_cor('o', campo_de_cor.value)
    }
}

function salvar_cor(time, cor) {
    cores_times[time] = cor

    const cores_times_texto = JSON.stringify(cores_times) 
    localStorage.setItem('cores_times', cores_times_texto)

    pintar_customizacao()
}

function pintar_customizacao() {
    // coloca cor nas letras
    letra_mostruario_x.style.color = cores_times.x
    letra_mostruario_o.style.color = cores_times.o

    letras_fontes_x.forEach(function(letra) {
        letra.style.color = cores_times.x
    })
    letras_fontes_o.forEach(function(letra) {
        letra.style.color = cores_times.o
    })

}

function trocar_fundo(caminho_imagem) {
    dados_bg = caminho_imagem
    salvar_bg()
}

function salvar_bg() {
    document.body.style.backgroundImage = `url(${dados_bg})`
    input_bg.value = dados_bg
    localStorage.setItem('imagem_bg', dados_bg)
}

function trocar_fonte(fonte) {
    localStorage.setItem('fonte', fonte)
}

botoes_fontes.anterior.addEventListener('click', function() {
    andar_fonte_esquerda()
    aplicar_fonte_carta()
    aplicar_fonte_mostruario()
})

botoes_fontes.proximo.addEventListener('click', function() {
    andar_fonte_direita()
    aplicar_fonte_carta()
    aplicar_fonte_mostruario()
})