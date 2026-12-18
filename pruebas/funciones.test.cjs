const { test: prueba } = require("node:test");
const verificar = require("node:assert/strict");
const archivos = require("node:fs");
const rutas = require("node:path");
const entorno = require("node:vm");

function crearElemento(valor = "") {
    return {
        value: valor,
        textContent: "",
        error: "",
        addEventListener(evento, funcion) {
            this[evento] = funcion;
        },
        setCustomValidity(error) {
            this.error = error;
        }
    };
}

function crearPagina(fallaCopia = false) {
    const enlaces = ["Diseño e ingeniería", "Construcción", "Supervisión técnica"]
        .map(servicio => ({
            dataset: { servicio },
            addEventListener(evento, funcion) {
                this[evento] = funcion;
            }
        }));

    const nombre = crearElemento();
    const servicio = crearElemento();
    const descripcion = crearElemento();
    const preparar = { disabled: true };
    const estado = crearElemento();
    const resultado = { hidden: true };
    const resumen = {
        value: "",
        seleccionado: false,
        enfocado: false,
        focus() {
            this.enfocado = true;
        },
        select() {
            this.seleccionado = true;
        }
    };
    const copiar = crearElemento();

    const formulario = {
        addEventListener(evento, funcion) {
            this[evento] = funcion;
        },
        reportValidity() {
            return Boolean(nombre.value && servicio.value && descripcion.value &&
                !nombre.error && !descripcion.error);
        }
    };

    const elementos = {
        "#formulario-cotizacion": formulario,
        "#nombre": nombre,
        "#servicio": servicio,
        "#descripcion": descripcion,
        "#preparar": preparar,
        "#estado": estado,
        "#resultado": resultado,
        "#resumen": resumen,
        "#copiar": copiar
    };

    const documento = {
        querySelectorAll() {
            return enlaces;
        },
        querySelector(selector) {
            return elementos[selector];
        }
    };

    const portapapeles = {
        texto: "",
        async writeText(texto) {
            if (fallaCopia) {
                throw new Error("Portapapeles no disponible");
            }
            this.texto = texto;
        }
    };

    const codigo = archivos.readFileSync(rutas.join(__dirname, "../js/funciones.js"), "utf8");
    entorno.runInNewContext(codigo, { document: documento, navigator: { clipboard: portapapeles } });

    return { enlaces, formulario, nombre, servicio, descripcion, preparar, estado, resultado, resumen, copiar, portapapeles };
}

function completarConsulta(pagina) {
    pagina.nombre.value = "Empresa de ejemplo";
    pagina.servicio.value = "Construcción";
    pagina.descripcion.value = "Evaluación de un proyecto de oficina.";
}

prueba("cada enlace selecciona el servicio de interés", () => {
    const pagina = crearPagina();

    pagina.enlaces.forEach(enlace => {
        enlace.click();
        verificar.equal(pagina.servicio.value, enlace.dataset.servicio);
    });

    verificar.equal(pagina.preparar.disabled, false);
});

prueba("el formulario rechaza una consulta incompleta", () => {
    const pagina = crearPagina();
    let cancelado = false;
    pagina.formulario.submit({ preventDefault() { cancelado = true; } });

    verificar.equal(cancelado, true);
    verificar.equal(pagina.resultado.hidden, true);
});

prueba("no acepta texto formado por espacios", () => {
    const pagina = crearPagina();
    completarConsulta(pagina);
    pagina.nombre.value = "   ";
    pagina.descripcion.value = "   ";
    pagina.formulario.submit({ preventDefault() {} });

    verificar.equal(pagina.resultado.hidden, true);
    verificar.match(pagina.nombre.error, /nombre/);
    verificar.match(pagina.descripcion.error, /proyecto/);
});

prueba("prepara un resumen local y cancela el envío", () => {
    const pagina = crearPagina();
    completarConsulta(pagina);
    let cancelado = false;

    pagina.formulario.submit({ preventDefault() { cancelado = true; } });

    verificar.equal(cancelado, true);
    verificar.equal(pagina.resultado.hidden, false);
    verificar.match(pagina.resumen.value, /Empresa de ejemplo/);
    verificar.match(pagina.resumen.value, /Construcción/);
    verificar.match(pagina.resumen.value, /Evaluación de un proyecto de oficina/);
    verificar.match(pagina.estado.textContent, /No se ha enviado ni almacenado/);
});

prueba("una edición posterior elimina el resumen anterior", () => {
    const pagina = crearPagina();
    completarConsulta(pagina);
    pagina.formulario.submit({ preventDefault() {} });
    pagina.formulario.input();

    verificar.equal(pagina.resultado.hidden, true);
    verificar.equal(pagina.resumen.value, "");
    verificar.equal(pagina.estado.textContent, "");
});

prueba("copia un resumen válido al portapapeles", async () => {
    const pagina = crearPagina();
    completarConsulta(pagina);
    pagina.formulario.submit({ preventDefault() {} });
    await pagina.copiar.click();

    verificar.equal(pagina.portapapeles.texto, pagina.resumen.value);
    verificar.equal(pagina.estado.textContent, "Resumen copiado.");
});

prueba("selecciona el resumen si el portapapeles no está disponible", async () => {
    const pagina = crearPagina(true);
    completarConsulta(pagina);
    pagina.formulario.submit({ preventDefault() {} });
    await pagina.copiar.click();

    verificar.equal(pagina.resumen.enfocado, true);
    verificar.equal(pagina.resumen.seleccionado, true);
    verificar.match(pagina.estado.textContent, /Ctrl\+C/);
});
