// script.js

const caixa = document.getElementById("caixa-magica");

let tamanho = 350;

document.addEventListener("keydown", function(event){

  // Mostra a tecla pressionada
  caixa.textContent = event.key;

  // R = vermelho
  if(event.key === "r" || event.key === "R"){
    caixa.style.background = "red";
  }

  // B = azul
  if(event.key === "b" || event.key === "B"){
    caixa.style.background = "blue";
  }

  // G = verde
  if(event.key === "g" || event.key === "G"){
    caixa.style.background = "green";
  }

  // Enter aumenta tamanho
  if(event.key === "Enter"){

    tamanho += 40;

    caixa.style.width = tamanho + "px";
    caixa.style.height = tamanho + "px";

    caixa.textContent = "ENTER";
  }

  // Backspace apaga o texto
  if(event.key === "Backspace"){
    document.body.innerHTML = "";
  }

});