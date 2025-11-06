let contador = 0;
const contadorElemento = document.getElementById("contador");
const btnIncrementar = document.getElementById("incrementar");
const btnDecrementar = document.getElementById("decrementar");

btnIncrementar.addEventListener("click", () => {
  contador++;
  actualizarContador();
});

btnDecrementar.addEventListener("click", () => {
  contador--;
  actualizarContador();
});

function actualizarContador() {
  contadorElemento.textContent = contador;

  if (contador >= 10) {
    contadorElemento.classList.add("diez");
  } else {
    contadorElemento.classList.remove("diez");
  }
}