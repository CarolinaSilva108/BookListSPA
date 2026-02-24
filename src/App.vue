<template>
  <div id="app">
    <NavBar />
    <main class="contenedor">
      <router-view v-slot="{ Component }">
        <component
          :is="Component"
          :libros="libros"
          @agregar="agregaralibreria"
          @eliminar="eliminardelibreria"
          @editar="editor"
        />
      </router-view>
    </main>
  </div>
</template>

<script>
import NavBar from './components/NavBar.vue'
import librosData from './data/libros.json'

export default {
  name: 'App',
  components: {
    NavBar
  },
  data() {
    return {
      libros: [],
      usuario: 'Estudiante',
      contador: 0
    }
  },
  methods: {
    cargarlibreria() {
      const guardados = localStorage.getItem('mis-libros')
      if (guardados) {
        this.libros = JSON.parse(guardados)
      } else {
        this.libros = librosData.map(l => ({ ...l }))
        this.guardar()
      }
    },
    guardar() {
      localStorage.setItem('mis-libros', JSON.stringify(this.libros))
    },
    agregaralibreria(libro) {
      const nuevoId = this.libros.length > 0
        ? Math.max(...this.libros.map(l => l.id)) + 1
        : 1
      libro.id = nuevoId
      this.libros.push(libro)
      this.guardar()
    },
    eliminardelibreria(id) {
      this.libros = this.libros.filter(l => l.id !== id)
      this.guardar()
    },
    editor(dato) {
      const idx = this.libros.findIndex(l => l.id === dato.id)
      if (idx !== -1) {
        this.libros[idx] = { ...dato }
        this.guardar()
      }
    }
  },
  mounted() {
    this.cargarlibreria()
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Arial, sans-serif;
  background: #f4f6f8;
  color: #333;
}

#app {
  min-height: 100vh;
}

.contenedor {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}

a {
  text-decoration: none;
  color: inherit;
}
</style>
