import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  let palos = ["♥", "♦", "♠", "♣"];
  let numeros = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

  let paloRandom = Math.floor(Math.random() * palos.length);
  let numeroRandom = Math.floor(Math.random() * numeros.length);

  let paloFinal = palos[paloRandom];
  let numeroFinal = numeros[numeroRandom];

  document.querySelector("#arriba").innerHTML = paloFinal;
  document.querySelector("#abajo").innerHTML = paloFinal;
  document.querySelector("#numero").innerHTML = numeroFinal;

  if (paloFinal == "♥" || paloFinal == "♦") {
    document.querySelector("#carta").classList.add("rojo");
  } else {
    document.querySelector("#carta").classList.add("negro");
  }

};