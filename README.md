# BookList SPA

Aplicación web tipo SPA hecha con Vue.js 3 para gestionar un catálogo de libros.

## Funcionalidades

- **Agregar libros** con título, autor, categoría y descripción
- **Ver catálogo** con todos los libros registrados
- **Filtrar por autor** escribiendo el nombre o apellido
- **Editar** la información de un libro existente
- **Eliminar** libros del catálogo
- **Detalle individual** de cada libro con su información completa
- **Persistencia** de datos en el navegador (localStorage)
- **Datos de ejemplo** precargados desde un archivo JSON

## Tecnologías usadas

- Vue.js 3 (Options API)
- Vue Router 4
- Vite
- CSS scoped en componentes

## Cómo ejecutar

```bash
npm install
npm run dev
```

Se abre en `http://localhost:5173`

## Estructura

```
src/
├── components/    Componentes reutilizables (Libro, FormLibro, NavBar)
├── views/         Vistas de la app (Inicio, ListaLibros, DetalleLibro)
├── router/        Configuración de rutas
├── data/          Libros de ejemplo en JSON
├── App.vue        Componente raíz
└── main.js        Punto de entrada
```

## Rutas

| Ruta | Vista | Descripción |
|------|-------|-------------|
| `/` | InicioView | Pantalla principal con bienvenida |
| `/libros` | ListaLibros | Catálogo completo con formulario y filtro |
| `/libros/:id` | DetalleLibro | Información detallada de un libro |
