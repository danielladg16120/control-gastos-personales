let formulario = document.getElementById("formulario");
let tablaGastos = document.getElementById("tablaGastos");
let totalTexto = document.getElementById("total");
let cantidadTexto = document.getElementById("cantidad");
let mensaje = document.getElementById("mensaje");
let buscar = document.getElementById("buscar");

document.getElementById("fecha").valueAsDate = new Date();

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let descripcion = document.getElementById("descripcion").value.trim();
    let categoria = document.getElementById("categoria").value;
    let monto = parseFloat(document.getElementById("monto").value);
    let fecha = document.getElementById("fecha").value;

    if (descripcion.length < 3) {
        mensaje.textContent = "La descripción debe tener mínimo 3 caracteres.";
        mensaje.style.color = "red";
        return;
    }

    if (categoria === "") {
        mensaje.textContent = "Debe seleccionar una categoría.";
        mensaje.style.color = "red";
        return;
    }

    if (isNaN(monto) || monto <= 0) {
        mensaje.textContent = "El monto debe ser mayor que cero.";
        mensaje.style.color = "red";
        return;
    }

    if (fecha === "") {
        mensaje.textContent = "Debe seleccionar una fecha.";
        mensaje.style.color = "red";
        return;
    }

    let gasto = {
        descripcion: descripcion,
        categoria: categoria,
        monto: monto,
        fecha: fecha
    };

    guardarGasto(gasto);
    mostrarGasto(gasto);
    actualizarResumen();

    mensaje.textContent = "Gasto guardado correctamente.";
    mensaje.style.color = "green";

    formulario.reset();
    document.getElementById("fecha").valueAsDate = new Date();
});

function guardarGasto(gasto) {
    let gastos = JSON.parse(localStorage.getItem("gastos")) || [];
    gastos.push(gasto);
    localStorage.setItem("gastos", JSON.stringify(gastos));
}

function mostrarGasto(gasto) {
    let fila = document.createElement("tr");

    fila.innerHTML = `
        <td>${gasto.descripcion}</td>
        <td>${gasto.categoria}</td>
        <td>${gasto.monto.toFixed(2)}</td>
        <td>${gasto.fecha}</td>
        <td>
            <button onclick="eliminarGasto(this)">Eliminar</button>
        </td>
    `;

    tablaGastos.appendChild(fila);
}

function cargarGastos() {
    let gastos = JSON.parse(localStorage.getItem("gastos")) || [];

    tablaGastos.innerHTML = "";

    gastos.forEach(function(gasto) {
        mostrarGasto(gasto);
    });

    actualizarResumen();
}

function actualizarResumen() {
    let gastos = JSON.parse(localStorage.getItem("gastos")) || [];

    let total = 0;

    gastos.forEach(function(gasto) {
        total += parseFloat(gasto.monto);
    });

    totalTexto.textContent = total.toFixed(2);
    cantidadTexto.textContent = gastos.length;
}

function eliminarGasto(boton) {
    if (!confirm("¿Desea eliminar este gasto?")) {
        return;
    }

    let fila = boton.parentElement.parentElement;
    let descripcion = fila.cells[0].textContent;
    let fecha = fila.cells[3].textContent;

    let gastos = JSON.parse(localStorage.getItem("gastos")) || [];

    gastos = gastos.filter(function(gasto) {
        return !(gasto.descripcion === descripcion && gasto.fecha === fecha);
    });

    localStorage.setItem("gastos", JSON.stringify(gastos));

    fila.remove();
    actualizarResumen();

    mensaje.textContent = "Gasto eliminado correctamente.";
    mensaje.style.color = "green";
}

function limpiarTodo() {
    if (!confirm("¿Desea eliminar todos los gastos?")) {
        return;
    }

    localStorage.removeItem("gastos");
    tablaGastos.innerHTML = "";
    actualizarResumen();

    mensaje.textContent = "Todos los gastos fueron eliminados.";
    mensaje.style.color = "green";
}

function modoOscuro() {
    document.body.classList.toggle("dark");
}

function exportarDatos() {
    let gastos = localStorage.getItem("gastos") || "[]";

    let archivo = new Blob([gastos], {
        type: "text/plain"
    });

    let enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(archivo);
    enlace.download = "gastos.txt";
    enlace.click();
}

buscar.addEventListener("keyup", function() {
    let filtro = buscar.value.toLowerCase();
    let filas = document.querySelectorAll("#tablaGastos tr");

    filas.forEach(function(fila) {
        let texto = fila.textContent.toLowerCase();

        if (texto.includes(filtro)) {
            fila.style.display = "";
        } else {
            fila.style.display = "none";
        }
    });
});

cargarGastos();
