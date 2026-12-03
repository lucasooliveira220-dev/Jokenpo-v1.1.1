// <======Botões======>

let botaoPedra = document.getElementById("pedra");
let botaoPapel = document.getElementById("papel");
let botaoTesoura = document.getElementById("tesoura");
let botaoReiniciar = document.getElementById("reiniciar");
let botaoSilenciar = document.getElementById("silencioso");

// <======Eventos dos botões======>

botaoPedra.addEventListener("click", function () {
    tocarClick();
    jogar("Pedra");
});

botaoPedra.addEventListener("mouseenter", function () {
    tocarHover();
});

botaoPapel.addEventListener("click", function () {
    tocarClick();
    jogar("Papel");
});


botaoTesoura.addEventListener("click", function () {
    tocarClick();
    jogar("Tesoura");
});

botaoTesoura.addEventListener("mouseenter", function () {
    tocarHover();
});

botaoReiniciar.addEventListener("click", function () {
    tocarClick();
    reiniciarJogo();
});

botaoReiniciar.addEventListener("mouseenter", function () {
    tocarHover();
});

botaoSilenciar.addEventListener("click", function () {
    tocarClick();
    pararMusica();
});

// <======Texto e Placar======>

let textoEscolhaJogador = document.getElementById("escolha-jogador")
let textoEscolhaComputador = document.getElementById("escolha-computador")

let resultado = document.getElementById("resultado")
resultado.textContent = "O Vencedor foi: "

let placarJogador = document.getElementById("placarJogador");
let placarComputador = document.getElementById("placarComputador");

let placarJogadorPartida = document.getElementById("placarJogadorPartida");
let placarComputadorPartida = document.getElementById("placarComputadorPartida");

// <======Lógica do jogo======>

function jogar(escolhaJogador) {
    if (musicaLigada) {
        somTheme.play();
    };

    let vencedor;
    const opcoes = ["Pedra", "Papel", "Tesoura"]
    let i = Math.floor(Math.random() * 3)
    let escolhaComputador = opcoes[i];
    textoEscolhaJogador.textContent = escolhaJogador;
    textoEscolhaComputador.textContent = escolhaComputador;

    if (vencedorPartida === "jogador" || vencedorPartida === "computador") {
        return
    }

    if (escolhaJogador == escolhaComputador) {
        vencedor = "empate"
    }
    else if ((escolhaJogador == "Papel" && escolhaComputador == "Pedra") ||
        (escolhaJogador == "Pedra" && escolhaComputador == "Tesoura") ||
        (escolhaJogador == "Tesoura" && escolhaComputador == "Papel")) {
        vencedor = "jogador"
    }
    else { vencedor = "computador" }
    atualizarPontos(vencedor);
    mostrarResultado(vencedor);
}

// <======Sistema de Pontuação======>

let pontosJogador = 0;
let pontosComputador = 0;

let pontosJogadorPartida = 0;
let pontosComputadorPartida = 0;

let vencedorPartida;

let botoes = [botaoPapel, botaoPedra, botaoTesoura]

function atualizarPontos(vencedor) {
    if (vencedor == "jogador") {
        pontosJogador++;
    } else if (vencedor == "computador") {
        pontosComputador++;
    }

    placarJogador.textContent = pontosJogador;
    placarComputador.textContent = pontosComputador;

    encerrarPartida();
}

function encerrarPartida() {
    if (pontosJogador == 3) {
        vencedorPartida = "jogador"
        pontosJogadorPartida++;
    } else if (pontosComputador === 3) {
        vencedorPartida = "computador"
        pontosComputadorPartida++;
    }

    if (vencedorPartida == "jogador" || vencedorPartida == "computador") {
        botoes.forEach(function (botao) {
            botao.disabled = true;
        });
    }
}

// <======Interface======>

function mostrarResultado(vencedor) {
    if (vencedor == "jogador") {
        resultado.textContent = "O jogador venceu!";
        placarJogador.textContent = pontosJogador
        tocarWin();
    } else if (vencedor == "computador") {
        resultado.textContent = "O computador venceu!";
        placarComputador.textContent = pontosComputador
        tocarLose();
    } else {
        resultado.textContent = "Empate!";
        tocarDraw();
    }
    if (vencedorPartida === undefined) {
        return
    }
    if (vencedorPartida == "jogador") {
        resultado.textContent = "O jogador venceu a partida!";
        placarJogadorPartida.textContent = pontosJogadorPartida
    } else {
        resultado.textContent = "O computador venceu a partida!";
        placarComputadorPartida.textContent = pontosComputadorPartida
    }
}

/// <======Reiniciar Jogo======>

function reiniciarJogo() {
    pontosJogador = 0;
    pontosComputador = 0;
    vencedorPartida = undefined;

    placarJogador.textContent = pontosJogador;
    placarComputador.textContent = pontosComputador;

    resultado.textContent = "O Vencedor foi: ";

    textoEscolhaJogador.textContent = "";
    textoEscolhaComputador.textContent = "";

    botoes.forEach(function (botao) {
        botao.disabled = false;
    });
}