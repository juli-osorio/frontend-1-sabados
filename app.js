//AGREGAR TAREAS + checkbox + boton eliminar

const inputTarea = document.getElementById("input-tarea");
const botonAgregar = document.getElementById("boton-agregar");
const lista = document.getElementById("lista");

botonAgregar.addEventListener("click", agregarTarea); // elemento.addEventListener("evento", funcion);

function agregarTarea() {
    const textoTarea = inputTarea.value.trim(); //obtenemos la tarea a agregar

    if (textoTarea === "") { //NO enviar tareas vacías
        return;
    }

    //LI:
    const nuevaTarea = document.createElement("li");
    //...
    const texto = document.createElement("span"); //TEXTO - mostrarlo
    texto.textContent = textoTarea; //.textContent: cambiar el texto
    
    const checkbox = document.createElement("input"); //CHECKBOX
    checkbox.type = "checkbox";
    checkbox.addEventListener("change", completarTarea); //"change": evento ya predeterminado

    const botonEliminar = document.createElement("button"); //ELIMINAR
    botonEliminar.textContent = "🗑️"; //agregar texto
    botonEliminar.addEventListener("click", eliminarTarea);

    //Ordenamos los elementos del li
    nuevaTarea.appendChild(checkbox); // padre.appendChild(hijo)
    nuevaTarea.appendChild(texto);
    nuevaTarea.appendChild(botonEliminar);

    lista.appendChild(nuevaTarea); //agregar li al ul - padre.appendChild(hijo)

    inputTarea.value = ""; //IMPORTANTE - dejamos el campo en blanco

    actualizarTotal();
    actualizarPendientes();
    actualizarCompletadas();
}

//-------------------------------------
//CONTADOR DE TOTALES
const total = document.getElementById("total");

function actualizarTotal() {
    const tareas = lista.children.length; //cuenta los elementos li en el ul
    total.textContent = tareas; //agregar texto
}

//-------------------------------------
//COMPLETAR Y ELIMINAR TAREAS
function completarTarea(evento) {

    const checkbox = evento.target;
    const tarea = checkbox.parentElement; //obtiene el li
    tarea.classList.toggle("completada"); //.classList: a la lista de clases --> toggle: pongo/quito la clase CSS completada

    actualizarPendientes();
    actualizarCompletadas();

}

function eliminarTarea(evento) {
    const boton = evento.target; //boton clickeado

    const tarea = boton.parentElement;//obtener li padre
    tarea.remove();

    actualizarTotal();
    actualizarPendientes();
    actualizarCompletadas();
}

//-------------------------------------
//Contador PENDIENTES
const pendientes = document.getElementById("pendientes");

function actualizarPendientes() {

    const totalTareas = lista.children.length;
    const tareasCompletadas = document.querySelectorAll(".completada").length;
    const tareasPendientes = totalTareas - tareasCompletadas;
    pendientes.textContent = tareasPendientes;
}

//-------------------------------------
//Contador COMPLETADAS
const completadas = document.getElementById("completadas");

function actualizarCompletadas() {
    const tareasCompletadas = document.querySelectorAll(".completada").length;
    completadas.textContent = tareasCompletadas; //mostrar cant
}
actualizarCompletadas();
actualizarPendientes();
actualizarTotal();