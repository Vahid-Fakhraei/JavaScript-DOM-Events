// Galería preparada para la exposición.
const sugerencias = document.querySelectorAll(".sugerencia");
const paginaGaleria = document.getElementById("pagina");
let sugerenciaActual = 0;

function cambiarSugerencia(paso) {
  sugerencias[sugerenciaActual].hidden = true;
  sugerenciaActual = (sugerenciaActual + paso + sugerencias.length) % sugerencias.length;
  sugerencias[sugerenciaActual].hidden = false;
  paginaGaleria.textContent = (sugerenciaActual + 1) + " / " + sugerencias.length;
}

document.getElementById("anterior").addEventListener("click", function () {
  cambiarSugerencia(-1);
});
document.getElementById("siguiente").addEventListener("click", function () {
  cambiarSugerencia(1);
});
