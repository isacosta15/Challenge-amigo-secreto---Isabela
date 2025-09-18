// Array para armazenar os amigos
let amigos = [];

// Função para adicionar amigo
function adicionarAmigo() {
  let input = document.getElementById("amigo");
  let nome = input.value.trim();

  if (nome === "") {
    alert("Por favor, insira um nome válido!");
    return;
  }

  if (amigos.includes(nome)) {
    alert("Esse nome já foi adicionado!");
    return;
  }

  amigos.push(nome);
  input.value = ""; // limpa o campo
  atualizarLista();
}

// Função para atualizar a lista na tela
function atualizarLista() {
  let lista = document.getElementById("listaAmigos");
  lista.innerHTML = ""; // limpa lista antes de renderizar

  for (let i = 0; i < amigos.length; i++) {
    let item = document.createElement("li");
    item.textContent = amigos[i];

    // botão de remover
    let btnRemover = document.createElement("button");
    btnRemover.textContent = "❌";
    btnRemover.classList.add("remove-btn");
    btnRemover.onclick = () => removerAmigo(i);

    item.appendChild(btnRemover);
    lista.appendChild(item);
  }

  document.getElementById("contador").textContent = amigos.length;
}

// Função para remover amigo específico
function removerAmigo(indice) {
  amigos.splice(indice, 1);
  atualizarLista();
}

// Função para limpar a lista inteira
function limparLista() {
  if (confirm("Tem certeza que deseja limpar toda a lista?")) {
    amigos = [];
    atualizarLista();
    document.getElementById("resultado").innerHTML = "";
  }
}

// Função para sortear 1 amigo aleatório
function sortearAmigo() {
  if (amigos.length === 0) {
    alert("A lista está vazia! Adicione amigos primeiro.");
    return;
  }

  let indiceAleatorio = Math.floor(Math.random() * amigos.length);
  let amigoSorteado = amigos[indiceAleatorio];

  document.getElementById("resultado").innerHTML =
    `🎉 O amigo secreto sorteado é: <strong>${amigoSorteado}</strong>`;
}

// Função para sortear todos em pares
function sortearTodos() {
  if (amigos.length < 2) {
    alert("Adicione pelo menos 2 amigos para o sorteio completo!");
    return;
  }
  

  // embaralhar
  let embaralhados = [...amigos].sort(() => Math.random() - 0.5);
  let resultado = "<h3>Resultado do Sorteio:</h3><ul>";
  let qrContainer = document.getElementById("qrcodes");
  qrContainer.innerHTML = ""; // limpa QR Codes anteriores

  
  for (let i = 0; i < embaralhados.length; i++) {
    let amigo = embaralhados[i];
    let amigoSecreto = embaralhados[(i + 1) % embaralhados.length]; // circular
    let url = `${window.location.origin}${window.location.pathname}?sorteado=${encodeURIComponent(amigoSecreto)}`;

    // cria um item na lista com link
    resultado += `<li>${amigo} → <a href="${url}" target="_blank">Ver resultado</a></li>`;

    // cria QRCode para cada pessoa
    let div = document.createElement("div");
    div.classList.add("qr-item");
    let label = document.createElement("p");
    label.textContent = amigo;

    let qrDiv = document.createElement("div");
    new QRCode(qrDiv, {
      text: url,
      width: 128,
      height: 128
    });

    div.appendChild(label);
    div.appendChild(qrDiv);
    qrContainer.appendChild(div);
  }

  resultado += "</ul>";
  document.getElementById("resultado").innerHTML = resultado;
}


window.onload = function() {
  const params = new URLSearchParams(window.location.search);
  if (params.has("sorteado")) {
    document.getElementById("resultado").innerHTML =
      `🎉 Seu amigo secreto é: <strong>${params.get("sorteado")}</strong>`;
    document.getElementById("qrcodes").style.display = "none"; // esconde os QR
  }
};

