import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

// random card generator

window.onload = function() {
  // --- INICIO DE MI CÓDIGO (Ignacio Pinto) ---
  
  // 1. Defino los arrays con los posibles valores de la carta
  // Como ingeniero, me gusta tener los datos estructurados primero.
  const cardValues = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
  
  // 2. Defino las pintas (suits) disponibles. 
  // Cada objeto tiene el nombre de la clase CSS y el símbolo visual.
  const cardSuits = [
    { name: "heart", icon: "♥" },
    { name: "diamond", icon: "♦" },
    { name: "spade", icon: "♠" },
    { name: "club", icon: "♣" }
  ];

  // 3. Función auxiliar para obtener un elemento aleatorio de cualquier array
  // Esto hace el código más limpio y reutilizable.
  function getRandomElement(array) {
    let randomIndex = Math.floor(Math.random() * array.length);
    return array[randomIndex];
  }

  // 4. Selecciono aleatoriamente el valor y la pinta
  let randomValue = getRandomElement(cardValues);
  let randomSuit = getRandomElement(cardSuits);

  // 5. Capturo el elemento HTML de la carta
  let cardElement = document.querySelector("#card");

  // 6. Reseteo las clases del elemento para evitar conflictos y agrego la pinta seleccionada
  // Mantengo la clase base 'card' y le sumo la clase de la pinta (ej: 'heart')
  cardElement.className = "card " + randomSuit.name;

  // 7. Construyo el HTML interno de la carta
  // Uso template literals para inyectar los valores dinámicamente.
  // Coloco el icono arriba a la izquierda, el número en el centro y el icono invertido abajo a la derecha.
  cardElement.innerHTML = `
    <span class="top-suit">${randomSuit.icon}</span>
    <span class="number">${randomValue}</span>
    <span class="bottom-suit">${randomSuit.icon}</span>
  `;

  // Log para verificar en consola que todo cargó correctamente
  console.log("¡Hola Rigo! Carta generada exitosamente por Ignacio Pinto.");
  console.log(`Carta: ${randomValue} de ${randomSuit.name}`);
};
