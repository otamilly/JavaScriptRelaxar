const html = document.querySelector('html');
const focoBT = document.querySelector('.app__card-button--foco');
const curtoBT = document.querySelector('.app__card-button--curto');
const longoBT = document.querySelector('.app__card-button--longo');
const banner = document.querySelector('.app__image');
const titulo = document.querySelector('.app__title');
const botoes = document.querySelectorAll('.app__card-button');
const musicaFocoInput = document.getElementById('alternar-musica');
const startPauseBt = document.querySelector('#start-pause');
const iniciarOuPausarBt = document.querySelector('#start-pause span');
const iconIniciarOuPausarBT = document.querySelector('.app__card-primary-butto-icon');
const tempoNaTela = document.querySelector('#timer');

const musica = new Audio('sons/luna-rise-part-one.mp3');
const somPlay = new Audio('sons/play.wav');
const somPause = new Audio('sons/pause.mp3');
const somFim = new Audio('sons/beep.mp3');

musica.loop = true;
musicaFocoInput.addEventListener('change', () => {
    if(musica.paused){
        musica.play()
    } else {
        musica.pause()
    }
})

let tempoDecorridoEmSegundos = 1500;
let intervaloID = null;

focoBT.addEventListener('click', () => {
    tempoDecorridoEmSegundos = 1500;
    alterarContexto('foco');
    focoBT.classList.add('active');
})

curtoBT.addEventListener('click', () => {
    tempoDecorridoEmSegundos = 300;
    alterarContexto('descanso-curto');
    curtoBT.classList.add('active');

})

longoBT.addEventListener('click', () => {
    tempoDecorridoEmSegundos = 900;
     alterarContexto('descanso-longo');
     longoBT.classList.add('active');
})

function alterarContexto(contexto){
    mostrarTempo ();
    botoes.forEach(function (contexto){
        contexto.classList.remove('active');
    })
    html.setAttribute('data-contexto', contexto);
    banner.setAttribute('src', `./imagens/${contexto}.png`);

switch (contexto) { 
    case "foco": 
    titulo.innerHTML =
    `Otimize sua produtividade,<br>
    <strong class="app__title-strong">mergulhe no que importa.</strong>`
    break;
    case "descanso-curto": 
    titulo.innerHTML =
    `Que tal dar uma respirada?<br>
    <strong class="app__title-strong">Faça uma pausa curta.</strong>`
    break;
    case "descanso-longo": 
    titulo.innerHTML =
    `Hora de voltar à superfície.<br>
    <strong class="app__title-strong">Faça uma pausa longa.</strong>`
    break;
default: 
break;
}
}

startPauseBt.addEventListener('click', iniciarOuPausar);


const contagemRegressiva = () => {
     if(tempoDecorridoEmSegundos <= 0){
       // alert('Tempo Finalizado');
       parar ();
       somFim.play();
       return;
    }

    tempoDecorridoEmSegundos -=1;
    console.log('Temporizador='+tempoDecorridoEmSegundos);
    mostrarTempo();

}

function iniciarOuPausar(){
    if(intervaloID){
        parar();
        somPause.play();
        return;
    }
    somPlay.play(); 
    iniciarOuPausarBt.textContent = "Pausar";
    iconIniciarOuPausarBT.setAttribute('src', './imagens/pause.png');
    intervaloID =setInterval(contagemRegressiva,1000);
}

function parar(){
    clearInterval(intervaloID);
    iniciarOuPausarBt.textContent = "Começar";
    iconIniciarOuPausarBT.setAttribute('src', './imagens/play_arrow.png');
    intervaloID=null;
}

function mostrarTempo () {
    const tempo = new Date(tempoDecorridoEmSegundos*1000)
    const tempoFormatado = tempo.toLocaleTimeString('pt-Br', {minute: '2-digit', second: '2-digit'})
    tempoNaTela.innerHTML = `${tempoFormatado}`;
}

mostrarTempo ();