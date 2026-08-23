# MercadoLite 🛒

Proyecto de práctica para aprender **Git** y **GitHub**.

Es una página de ventas inspirada en Mercado Libre, hecha con HTML, CSS y JavaScript puro (sin frameworks).

## ¿Qué incluye?

- Header con logo, buscador y carrito
- Navegación por categorías
- Banner promocional
- Grilla de productos con filtros y búsqueda
- Carrito lateral funcional (agregar / eliminar)
- Diseño responsive
- Footer

## Estructura del proyecto

```
mercado-lite/
├── index.html          # Página principal
├── css/
│   └── style.css       # Estilos
├── js/
│   └── main.js         # Lógica (productos, carrito, filtros)
└── README.md           # Este archivo
```

## Cómo usarlo para practicar Git

1. Descargá y descomprimí este proyecto.
2. Abrí la carpeta en Visual Studio Code.
3. Abrí una terminal en la carpeta del proyecto.
4. Inicializá el repositorio:

```bash
git init
```

5. Agregá los archivos:

```bash
git add .
```

6. Hacé el primer commit:

```bash
git commit -m "Primer commit: página de ventas MercadoLite"
```

7. Creá un repositorio en GitHub y conectalo:

```bash
git remote add origin https://github.com/TU-USUARIO/mercado-lite.git
git branch -M main
git push -u origin main
```

### Ideas de práctica

- Modificá el color del header o el logo → `git add` + `git commit`
- Agregá un nuevo producto en `js/main.js`
- Cambiá el texto del banner
- Creá una rama nueva (`git checkout -b feature/nuevo-filtro`)
- Hacé un pull request
- Resolvé un conflicto a propósito

## Cómo ver la página

Abrí el archivo `index.html` con un navegador (doble clic o "Open with Live Server" en VS Code).

---

Hecho para aprender Git. ¡Éxitos! 🚀
