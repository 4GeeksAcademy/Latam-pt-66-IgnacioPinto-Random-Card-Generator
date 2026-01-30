import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

// random card generator

// --- INICIO DE MI CÓDIGO (Ignacio Pinto) ---

// Defino las variables globales para reutilizarlas
const cardValues = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
const cardSuits = [
  { name: "heart", icon: "♥" },
  { name: "diamond", icon: "♦" },
  { name: "spade", icon: "♠" },
  { name: "club", icon: "♣" }
];

// Función auxiliar para aleatoriedad
function getRandomElement(array) {
  let randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
}

// 1. REFACTORIZACIÓN: Encapsulé la lógica en una función
// Esto me permite llamarla cuando carga la página, cuando hago click o cuando pasa el tiempo.
function generateRandomCard() {
  let randomValue = getRandomElement(cardValues);
  let randomSuit = getRandomElement(cardSuits);
  let cardElement = document.querySelector("#card");

  // Limpio clases anteriores y agrego la nueva
  cardElement.className = "card " + randomSuit.name;

  // Actualizo el HTML
  cardElement.innerHTML = `
    <span class="top-suit">${randomSuit.icon}</span>
    <span class="number">${randomValue}</span>
    <span class="bottom-suit">${randomSuit.icon}</span>
  `;
  
  console.log(`Nueva carta generada: ${randomValue} de ${randomSuit.name}`);
}

// 2. Lógica para cambiar el tamaño de la carta dinámicamente
function updateCardDimensions() {
    let widthInput = document.querySelector("#width").value;
    let heightInput = document.querySelector("#height").value;
    let cardElement = document.querySelector("#card");

    // Valido que no estén vacíos para evitar errores visuales
    if(widthInput > 0) cardElement.style.width = widthInput + "px";
    if(heightInput > 0) cardElement.style.height = heightInput + "px";
}

window.onload = function() {
  // A. Generar primera carta al cargar
  generateRandomCard();

  // B. RETO: Botón para generar nueva carta
  let generateBtn = document.querySelector("#generate-btn");
  generateBtn.addEventListener("click", generateRandomCard);

  // C. RETO: Timer cada 10 segundos
  // Uso setInterval para ejecutar la función repetidamente
  setInterval(generateRandomCard, 10000);

  // D. RETO: Inputs para dimensiones
  // Escucho el evento 'change' o 'input' para actualizar en tiempo real
  let widthInput = document.querySelector("#width");
  let heightInput = document.querySelector("#height");

  widthInput.addEventListener("input", updateCardDimensions);
  heightInput.addEventListener("input", updateCardDimensions);

  console.log("Sistema iniciado: Botón, Timer y Redimensionado activos.");
};