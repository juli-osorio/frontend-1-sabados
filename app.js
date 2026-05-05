const boton = document.getElementById("boton-color");
const input = document.getElementById("codigo-rgb");

boton.addEventListener("click", () => {
    const color = generarColorAleatorio();

    document.body.style.backgroundColor = color;
    input.value = color; // input
});

function generarColorAleatorio() {
    const r = Math.floor(Math.random() * 256); // RGB es solo hasta 255
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    return `rgb(${r}, ${g}, ${b})`;
}
