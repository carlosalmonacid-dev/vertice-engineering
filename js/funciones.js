"use strict";

const enlacesServicio = document.querySelectorAll("[data-servicio]");
const formulario = document.querySelector("#formulario-cotizacion");
const nombre = document.querySelector("#nombre");
const servicio = document.querySelector("#servicio");
const descripcion = document.querySelector("#descripcion");
const preparar = document.querySelector("#preparar");
const estado = document.querySelector("#estado");
const resultado = document.querySelector("#resultado");
const resumen = document.querySelector("#resumen");
const copiar = document.querySelector("#copiar");

function limpiarResultado() {
    estado.textContent = "";
    resumen.value = "";
    resultado.hidden = true;
}

enlacesServicio.forEach(enlace => {
    enlace.addEventListener("click", () => {
        servicio.value = enlace.dataset.servicio;
        limpiarResultado();
    });
});

formulario.addEventListener("input", () => {
    nombre.setCustomValidity("");
    descripcion.setCustomValidity("");
    limpiarResultado();
});

formulario.addEventListener("submit", evento => {
    evento.preventDefault();

    const cliente = nombre.value.trim();
    const detalle = descripcion.value.trim();

    nombre.setCustomValidity(cliente ? "" : "Escribe un nombre o empresa.");
    descripcion.setCustomValidity(detalle ? "" : "Describe el proyecto.");

    if (!formulario.reportValidity()) {
        limpiarResultado();
        return;
    }

    resumen.value = [
        "CONSULTA DE DEMOSTRACIÓN",
        "",
        "Nombre o empresa: " + cliente,
        "Servicio: " + servicio.value,
        "",
        "Descripción del proyecto:",
        detalle
    ].join("\n");

    resultado.hidden = false;
    estado.textContent = "Consulta preparada. No se ha enviado ni almacenado ningún dato.";
});

copiar.addEventListener("click", async () => {
    if (!resumen.value) {
        return;
    }

    try {
        await navigator.clipboard.writeText(resumen.value);
        estado.textContent = "Resumen copiado.";
    } catch {
        resumen.focus();
        resumen.select();
        estado.textContent = "Resumen seleccionado. Pulsa Ctrl+C o utiliza la opción de copiar.";
    }
});

preparar.disabled = false;
