// Función preparada. Recibe el botón de la miniatura elegida.
function aplicarRetrato(boton) {
  const imagen = boton.querySelector("img");
  const retrato = document.getElementById("retrato");
  retrato.src = imagen.src;
  retrato.alt = imagen.alt;
}

// Cada foto importada tiene su propio botón y permanece disponible durante la sesión.
const entradaFoto = document.getElementById("url-foto");
const fotosPersonales = document.getElementById("fotos-personales");
const mensajeFoto = document.getElementById("mensaje-foto");
let numeroFotos = 0;

function cargarFoto(url, objeto = false) {
  const imagen = new Image();
  mensajeFoto.textContent = "Cargando imagen…";
  imagen.onload = function () {
    numeroFotos += 1;
    const nombre = "Mi foto " + numeroFotos;
    imagen.alt = nombre;
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "foto";
    const etiqueta = document.createElement("span");
    etiqueta.textContent = nombre;
    boton.append(imagen, etiqueta);
    boton.addEventListener("click", function () {
      aplicarRetrato(boton);
    });
    fotosPersonales.append(boton, " ");
    mensajeFoto.textContent = nombre + " añadida. Pulsa su miniatura para elegirla.";
  };
  imagen.onerror = function () {
    if (objeto) URL.revokeObjectURL(url);
    mensajeFoto.textContent = "No se ha podido abrir la imagen. Prueba otro enlace directo.";
  };
  imagen.src = url;
}

document.getElementById("importar-foto").addEventListener("submit", function (evento) {
  evento.preventDefault();
  let url;
  try {
    url = new URL(entradaFoto.value.trim());
    if (!["http:", "https:"].includes(url.protocol)) throw new Error();
  } catch {
    mensajeFoto.textContent = "Introduce un enlace de imagen que empiece por https:// o http://.";
    return;
  }
  entradaFoto.value = "";
  cargarFoto(url.href);
});

entradaFoto.addEventListener("paste", function (evento) {
  for (const archivo of evento.clipboardData.files) {
    if (archivo.type.startsWith("image/")) {
      evento.preventDefault();
      cargarFoto(URL.createObjectURL(archivo), true);
    }
  }
});
