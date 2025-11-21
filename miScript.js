function leerMovimientosDesdeStorage() {
  try {
    const raw = localStorage.getItem("movimientos");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.warn("Error parseando movimientos desde localStorage:", e);
    return [];
  }
}
 
function guardarMovimientosEnStorage(arr) {
  try {
   
    if (!Array.isArray(arr)) {
      console.error("guardarMovimientosEnStorage: lo que quieres guardar no es un array", arr);
      return;
    }
    localStorage.setItem("movimientos", JSON.stringify(arr));
  } catch (e) {
    console.error("Error guardando movimientos en localStorage:", e);
  }
}
 

let saldo = Number(localStorage.getItem("saldo")) || 0;
 

window.movimientos = leerMovimientosDesdeStorage(); 
let movimientos = window.movimientos; 
 
const saldoSpan = document.getElementById("saldo");
const listaMovimientos = document.getElementById("lista-movimientos");
 
const inputAgregar = document.getElementById("input-agregar");
const inputRetirar = document.getElementById("input-retirar");
 
const btnAgregar = document.getElementById("btn-agregar");
const btnRetirar = document.getElementById("btn-retirar");
 

function actualizarPantalla() {
  if (saldoSpan) saldoSpan.textContent = saldo;
  if (listaMovimientos) {
    listaMovimientos.innerHTML = "";
    movimientos.forEach(m => {
      const li = document.createElement("li");
      li.textContent = `${m.tipo} $${m.cantidad}`;
      listaMovimientos.appendChild(li);
    });
  }
}
 
function guardarTodo() {
  try {
    localStorage.setItem("saldo", String(saldo));

    window.movimientos = movimientos;
    guardarMovimientosEnStorage(movimientos);
  } catch (e) {
    console.error("Error en guardarTodo():", e);
  }
}
 

if (btnAgregar) {
  btnAgregar.addEventListener("click", () => {
    const cantidad = Number(inputAgregar.value);
    if (!(cantidad > 0)) {
      alert("Ingresa una cantidad válida para agregar");
      return;
    }
    saldo += cantidad;
    movimientos.push({ tipo: "Agregado", cantidad });
    guardarTodo();
    actualizarPantalla();
    inputAgregar.value = "";
  });
} else {
  console.warn("btnAgregar no encontrado en el DOM");
}
 
if (btnRetirar) {
  btnRetirar.addEventListener("click", () => {
    const cantidad = Number(inputRetirar.value);
    if (!(cantidad > 0)) {
      alert("Ingresa una cantidad válida para retirar");
      return;
    }
    if (cantidad > saldo) {
      alert("Saldo insuficiente");
      return;
    }
    saldo -= cantidad;
    movimientos.push({ tipo: "Retirado", cantidad });
    guardarTodo();
    actualizarPantalla();
    inputRetirar.value = "";
  });
} else {
  console.warn("btnRetirar no encontrado en el DOM");
}
 
actualizarPantalla();
 
window.estadoAlcancia = function() {
  console.log({ saldo, movimientos });
};
 