// <======Sons======>

const somHover = new Audio("audio/hover.mp3");
const somWin = new Audio("audio/victory.mp3");
const somLose = new Audio("audio/defeat.mp3");
const somDraw = new Audio("audio/draw.mp3");
const somClick = new Audio("audio/click.mp3");
const somTheme = new Audio("audio/theme.mp3");

somTheme.loop = true;
somTheme.volume = 0.5;

let musicaLigada = true;

// <======Controle dos Sons======>

let controleVolume = document.getElementById("controle");

const sons = [somTheme, somClick, somDraw, somLose, somHover, somWin];

controleVolume.addEventListener("input", function () {
    var valor = controleVolume.valueAsNumber / 100;
    for (const som of sons) {
        som.volume = valor;
    }
    localStorage.setItem("volume", valor);
});

function carregarVolume() {
    let volumeSalvo = localStorage.getItem("volume");

    if (volumeSalvo !== null) {
        for (const som of sons) {
            som.volume = Number(volumeSalvo);
            controleVolume.value = volumeSalvo * 100;
        }
    }
}

carregarVolume()

// <======Funções dos Sons======>

function tocarHover() {
    somHover.currentTime = 0;
    somHover.play();
}

function tocarWin() {
    somWin.currentTime = 0;
    somWin.play();
    somWin.volume = 0.5
}

function tocarLose() {
    somLose.currentTime = 0;
    somLose.play();
    somLose.volume = 0.5
}

function tocarClick() {
    somClick.currentTime = 0;
    somClick.play();
    somClick.volume = 0.3
}

function tocarDraw() {
    somDraw.currentTime = 0;
    somDraw.play();
    somDraw.volume = 0.5
}

function pararMusica() {
    if (musicaLigada) {
        somTheme.pause();
        botaoSilenciar.textContent = "🔊";
    } else {
        somTheme.play();
        botaoSilenciar.textContent = "🔇";
    }
    musicaLigada = !musicaLigada;
}