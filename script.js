// Fecha de noviazgo (aquí pon la tuya: Año, Mes-1, Día)
const fechaNoviazgo = new Date(2025, 7, 1); // Ejemplo: 15 Julio 2023

// Mostrar fecha
document.getElementById("aniversario").innerText =
  "Comenzamos esta historia el: " + fechaNoviazgo.toLocaleDateString("es-ES");

// Calcular tiempo juntos
function actualizarContador() {
  const hoy = new Date();
  const diferencia = hoy - fechaNoviazgo;

  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
  const años = Math.floor(dias / 365);
  const meses = Math.floor((dias % 365) / 30);

  document.getElementById("contador").innerText =
    `Llevamos juntos: ${años} años, ${meses} meses y ${dias} días 💞`;
}

actualizarContador();
setInterval(actualizarContador, 1000 * 60 * 60 * 24); // Actualiza cada día

// 📋 Cuestionario tipo juego
const botonCuestionario = document.getElementById("abrirCuestionario");
const divCuestionario = document.getElementById("cuestionario");
const quizForm = document.getElementById("quizForm");
const resultado = document.getElementById("resultado");

botonCuestionario.addEventListener("click", () => {
  divCuestionario.style.display =
    divCuestionario.style.display === "none" ? "block" : "none";
});

quizForm.addEventListener("submit", (e) => {
  e.preventDefault();

  let puntaje = 0;

  // Respuestas correctas
  if (quizForm.q1.value === "yo") puntaje++;
  if (quizForm.q2.value === "15julio") puntaje++;
  if (quizForm.q3.value === "rosa") puntaje++;

  resultado.innerText = `Obtuviste ${puntaje}/3 respuestas correctas 💖`;

  if (puntaje === 3) {
    resultado.innerText += " 🎉 Perfecto, conoces todo sobre nosotros 😍";
  } else if (puntaje === 2) {
    resultado.innerText += " 💕 Muy bien, casi lo logras 💕";
  } else {
    resultado.innerText += " 😅 Pero igual te amo con locura 💞";
  }
});
