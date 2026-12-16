
// 1. Reservas para el taller

let pulsaciones = 0;
cuenta=  document.getElementById("cuenta");
function sumaReserva() {
    ++pulsaciones;
    if (pulsaciones==5) {
      document.getElementById("estado").textContent="Sesion completa"
      document.getElementById("estado").style.color="Red";
      cuenta.textContent="0";
      document.getElementById("pulso").disabled = true;
    }else{
        cuenta.textContent=+pulsaciones;
    }

}
document.getElementById("pulso").onclick = sumaReserva;

