const vinilo = document.querySelector("#vinilo");
const pincel = vinilo.getContext("2d");
const controlGiro = document.querySelector("#reproducir");
let angulo = 0;
let girando = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let anterior = 0;
let animacion;

function circulo(radio, color) {
  pincel.beginPath();
  pincel.arc(0, 0, radio, 0, Math.PI * 2);
  pincel.fillStyle = color;
  pincel.fill();
}

function dibujarDisco() {
  pincel.fillStyle = "#c6d7d7";
  pincel.fillRect(0, 0, 720, 540);
  pincel.save();
  pincel.translate(324, 262);
  pincel.rotate(-0.1);
  pincel.fillStyle = "#84293e";
  pincel.fillRect(-204, -204, 408, 408);
  pincel.restore();
  pincel.save();
  pincel.translate(405, 263);
  circulo(210, "#172e43");
  pincel.strokeStyle = "#446479";
  pincel.lineWidth = 1.5;
  for (let radio = 83; radio < 209; radio += 7) {
    pincel.beginPath();
    pincel.arc(0, 0, radio, 0, Math.PI * 2);
    pincel.stroke();
  }
  pincel.rotate(angulo);
  circulo(76, "#f5f3eb");
  pincel.fillStyle = "#245779";
  pincel.font = "italic bold 39px Georgia";
  pincel.textAlign = "center";
  pincel.fillText("Leox", 0, -10);
  circulo(6, "#172e43");
  pincel.fillStyle = "#84293e";
  pincel.fillRect(-19, 26, 38, 5);
  pincel.restore();
}

function avanzar(tiempo) {
  if (anterior) angulo += Math.min(tiempo - anterior, 100) * 0.00065;
  anterior = tiempo;
  dibujarDisco();
  animacion = requestAnimationFrame(avanzar);
}

function actualizarGiro() {
  controlGiro.textContent = girando ? "Pausar giro" : "Girar disco";
  if (girando) {
    anterior = 0;
    animacion = requestAnimationFrame(avanzar);
  } else {
    cancelAnimationFrame(animacion);
  }
}

dibujarDisco();
actualizarGiro();
controlGiro.addEventListener("click", function () {
  girando = !girando;
  actualizarGiro();
});
