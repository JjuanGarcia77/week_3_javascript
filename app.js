// =====================================
// Mini App: Lista de notas con LocalStorage
// =====================================

// TASK 2: Selección de elementos del DOM

const inputNota = document.getElementById("inputNota"); // método 1
const btnAgregar = document.querySelector("#btnAgregar"); // método 2
const listaNotas = document.getElementById("listaNotas");

console.log("Input:", inputNota);
console.log("Botón:", btnAgregar);
console.log("Lista:", listaNotas);

// =====================================
// Arreglo en memoria
// =====================================

let notas = [];

// =====================================
// Función para guardar en LocalStorage
// =====================================

function guardarNotas() {
  localStorage.setItem("notas", JSON.stringify(notas));
  console.log("Notas guardadas:", notas.length);
}

// =====================================
// Función para crear un <li> en el DOM
// =====================================

function crearElementoNota(texto) {
  const li = document.createElement("li");
  li.textContent = texto;

  // Botón eliminar
  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "Eliminar";

  // TASK 4: Eliminar notas
  btnEliminar.addEventListener("click", () => {
    listaNotas.removeChild(li);

    // eliminar del arreglo
    notas = notas.filter(nota => nota !== texto);
    guardarNotas();

    console.log("Nota eliminada:", texto);
  });

  li.appendChild(btnEliminar);
  listaNotas.appendChild(li);
}

// =====================================
// TASK 3: Agregar notas
// =====================================

btnAgregar.addEventListener("click", () => {
  const texto = inputNota.value.trim();

  // Validación
  if (texto === "") {
    alert("La nota no puede estar vacía");
    return;
  }

  notas.push(texto);
  crearElementoNota(texto);
  guardarNotas();

  console.log("Nota agregada:", texto);

  // limpiar input
  inputNota.value = "";
  inputNota.focus();
});

// =====================================
// TASK 5: Cargar notas al iniciar
// =====================================

function cargarNotas() {
  const datosGuardados = localStorage.getItem("notas");

  if (datosGuardados) {
    notas = JSON.parse(datosGuardados);

    notas.forEach(nota => crearElementoNota(nota));

    console.log("Notas cargadas:", notas.length);
  }
}

// Ejecutar al cargar la página
cargarNotas();

// =====================================
// Fin del programa
// =====================================
