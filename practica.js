
// 1. Reservas para el taller

let pulsaciones = 0;
cuenta=  document.getElementById("cuenta");
function sumaReserva() {
    ++pulsaciones;
    if (pulsaciones==5) {
      document.getElementById("estado").textContent="Sesion completa"
      document.getElementById("estado").style.color="Red";
      cuenta.textContent = pulsaciones;
      document.getElementById("pulso").disabled = true;
    }else{
        cuenta.textContent=+pulsaciones;
    }

}
document.getElementById("pulso").onclick = sumaReserva;

function activarSecion(){
    document.getElementById("estado").textContent="Reservas abiertas"
    document.getElementById("estado").style.color="";
    document.getElementById("pulso").disabled = false;
    pulsaciones = 0;
    cuenta.textContent = pulsaciones;

}

document.getElementById("activar").onclick = activarSecion;

// 2. Iluminación de la sala

function pintarPorCambio(color) {
    const pantalla = document.getElementById("pantalla");
    pantalla.style.backgroundColor = color;
}

document.getElementById("lila").addEventListener("mouseover", function (evento) {
    pintarPorCambio("lavender");
});

document.getElementById("verde").addEventListener("mouseover", function (evento) {
    pintarPorCambio("green");
});

document.getElementById("rosa").addEventListener("mouseover", function (evento) {
    pintarPorCambio("pink");
});


function colorElegido(color) {
    document.getElementById("elegido").textContent = color;
}

document.getElementById("lila").addEventListener("dblclick", function (evento) {
    colorElegido("lavender");
});

document.getElementById("verde").addEventListener("dblclick", function (evento) {
    colorElegido("green");
});

document.getElementById("rosa").addEventListener("dblclick", function (evento) {
    colorElegido("pink");
});

document.getElementById("abrir-archivo").addEventListener("click", function (evento) {
    if (document.getElementById("elegido").textContent === "Pendiente") {
        alert("Confirmar un color con doble clic");
        evento.preventDefault();
    }
});
