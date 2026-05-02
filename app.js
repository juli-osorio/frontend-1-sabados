let numero = 0;

const elementoNumero = document.getElementById("numero");

const botonAumentar = document.getElementById("aumentar");
const botonDisminuir = document.getElementById("disminuir");
const botonReiniciar = document.getElementById("reiniciar");

botonAumentar.addEventListener("click", () => {
    numero++;
    elementoNumero.textContent = numero; //textContent: modificar

    if (numero > 10) {
        elementoNumero.style.color = "purple";
    } else {
        elementoNumero.style.color = "black";
    }
});

botonDisminuir.addEventListener("click", () => {
    numero--;
    elementoNumero.textContent = numero;

    if (numero < 1) {
        elementoNumero.style.color = "red";
    } else {
        elementoNumero.style.color = "black";
    }
});

botonReiniciar.addEventListener("click", () => {
    numero = 0;
    elementoNumero.textContent = numero;
    elementoNumero.style.color = "black";
});