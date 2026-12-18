# Vértice Ingeniería

Web corporativa de demostración para una empresa ficticia de servicios de ingeniería, construcción y supervisión técnica.

## Funcionalidades

- Presentación institucional y servicios organizados por área.
- Diseño adaptable a móviles, tablets y escritorio.
- Selección automática del servicio desde sus respectivos enlaces.
- Formulario de consulta con validación local.
- Vista previa de la consulta y opción de copiarla.
- Navegación accesible mediante teclado.

## Tecnologías

HTML5, CSS3 y JavaScript sin frameworks ni dependencias de instalación.

## Organización

```text
vertice-engineering/
├── index.html
├── css/
│   └── estilos.css
├── js/
│   └── funciones.js
├── imagenes/
│   ├── edificio.webp
│   └── equipo.webp
├── pruebas/
│   └── funciones.test.cjs
└── README.md
```

## Ejecución local

Abre `index.html` en el navegador o inicia un servidor estático:

```bash
python -m http.server 8000
```

Después accede a http://localhost:8000.

## Pruebas unitarias

Con Node.js instalado:

```bash
node --test pruebas/funciones.test.cjs
```

Las pruebas utilizan un DOM simulado para revisar la selección de servicios, las validaciones, la creación del resumen y su copia. La revisión visual en un navegador es una comprobación adicional.

## Alcance

Vértice no representa a una empresa real. Las imágenes son ilustrativas y no corresponden a obras acreditadas de un cliente. El formulario solo prepara un texto local; no envía información ni realiza cotizaciones. No hay backend, API, base de datos ni almacenamiento de datos personales.

Proyecto conceptual preparado para el portafolio de Carlos Daniel Almonacid Tapia, con asistencia de IA en el desarrollo y los recursos visuales.

GitHub: https://github.com/carlosalmonacid-dev
