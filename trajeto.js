//acompanhamento com IA


// coordenadas percentuais de cada etapa do percurso no mapa
const etapasTrajeto = [
  {
    nome: "Terminal Central",
    left: "22%",
    top: "76%",
    statusMapa: "Saindo do Terminal Central"
  },
  {
    nome: "Av. Brasil, 240",
    left: "75%",
    top: "52%",
    statusMapa: "Ônibus 01 na Av. Brasil, 240"
  },
  {
    nome: "Praça das Flores",
    left: "72%",
    top: "39%",
    statusMapa: "Passando pela Praça das Flores"
  },
  {
    nome: "Biblioteca Municipal",
    left: "69%",
    top: "26%",
    statusMapa: "Passando pela Biblioteca Municipal"
  },
  {
    nome: "UNIRIO",
    left: "74%",
    top: "12%",
    statusMapa: "Chegou na UNIRIO (Destino final)"
  }
];

// selcao dos elementos do DOM ajuda IA
const onibus01 = document.getElementById("onibus-01");
const textoStatusMapa = document.getElementById("texto-status-mapa");
const btnAuto = document.getElementById("btn-auto");
const btnProximo = document.getElementById("btn-proximo");
const btnCentralizar = document.getElementById("btn-centralizar");
const marcadorUsuario = document.getElementById("marcador-usuario");
const itensParada = document.querySelectorAll(".ponto-trajeto-item");

// variaveis de controle de estado, memoria do js, acompanha as paradas
let indiceAtual = 0;
let intervaloSimulacao = null;

// move o ônibus no mapa e atualiza a lista de pontos

function atualizarPosicaoOnibus(novoIndice) {
  indiceAtual = novoIndice;
  const etapa = etapasTrajeto[indiceAtual];

  // altera as coordenadas css
  onibus01.style.left = etapa.left; // pega o onib e muda a distancia dele 
  onibus01.style.top = etapa.top; // mesmo ajuste mas em ouytra direcao

  // att o texto da loc no mapa
  textoStatusMapa.textContent = etapa.statusMapa;

  // att visualmente as paradas da lista
  itensParada.forEach((item) => {
    const indicePonto = Number(item.dataset.indice);
    const badgeStatus = document.getElementById(`status-ponto-${indicePonto}`);
    const marcador = item.querySelector(".marcador-numero");

    // limpa paradas anteriores
    item.classList.remove("ativo", "passou");
    marcador.classList.remove("verde-cheio");
    badgeStatus.textContent = "";

    if (indicePonto < indiceAtual) {
      // onibus ja passou
      item.classList.add("passou");
      badgeStatus.textContent = "Já passou";
    } else if (indicePonto === indiceAtual) {
      // onibus esta 
      item.classList.add("ativo");
      marcador.classList.add("verde-cheio");
      badgeStatus.textContent = "Ônibus aqui";
    } else if (indiceAtual === 0 && indicePonto === 1) {
      // onibus parado
      item.classList.add("ativo");
      marcador.classList.add("verde-cheio");
      badgeStatus.textContent = "Mais perto";
    }
  });
}

// avanca p prox ponto (reinicia ao chegar na UNIRIO)

function avancarProximoPonto() {
  const proximo = (indiceAtual + 1) % etapasTrajeto.length;
  atualizarPosicaoOnibus(proximo);
}

// bot reagem ao serem clicados 

// bot "Próximo ponto ->"
btnProximo.addEventListener("click", () => {
  avancarProximoPonto();
});

// bot "Iniciar trajeto / Pausar" (movimentação automática a cada 2 segundos)
btnAuto.addEventListener("click", () => {
  if (intervaloSimulacao === null) {
    avancarProximoPonto();
    btnAuto.innerHTML = "&#9208; Pausar trajeto";
    intervaloSimulacao = setInterval(avancarProximoPonto, 2000);
  } else {
    clearInterval(intervaloSimulacao);
    intervaloSimulacao = null;
    btnAuto.innerHTML = "&#9654; Iniciar trajeto";
  }
});

// permite click em qlqr ponto da lista para mover o onibus
itensParada.forEach((item) => {
  item.addEventListener("click", () => {
    const indiceClicado = Number(item.dataset.indice);
    atualizarPosicaoOnibus(indiceClicado);
  });
});

// bot de centr na loc do usuario 
btnCentralizar.addEventListener("click", () => {
  textoStatusMapa.textContent = "Localização centralizada";
  marcadorUsuario.style.transform = "translate(-50%, -50%) scale(1.2)";
  setTimeout(() => {
    marcadorUsuario.style.transform = "translate(-50%, -50%) scale(1)";
  }, 400);
});