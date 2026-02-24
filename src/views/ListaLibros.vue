<template>
  <div class="lista-view">
    <h2>Catálogo de Libros</h2>

    <FormLibro
      :libro-editar="editor"
      @agregar="(libro) => $emit('agregar', libro)"
      @editar="(libro) => $emit('editar', libro)"
      @cancelar-edicion="editor = null"
    />

    <div class="filtro">
      <input
        type="text"
        v-model="busqueda"
        placeholder="Filtrar por autor..."
      />
    </div>

    <p v-if="encontrados.length === 0" class="sin-libros">
      No hay libros para mostrar 📭
    </p>

    <div v-show="encontrados.length > 0" class="lista">
      <Libro
        v-for="libro in encontrados"
        :key="libro.id"
        :libro="libro"
        @eliminar="(id) => $emit('eliminar', id)"
      />
    </div>

    <p class="total">Total: {{ encontrados.length }} libro(s)</p>
  </div>
</template>

<script>
import Libro from '../components/Libro.vue'
import FormLibro from '../components/FormLibro.vue'

export default {
  name: 'ListaLibros',
  components: {
    Libro,
    FormLibro
  },
  props: {
    libros: {
      type: Array,
      default: () => []
    }
  },
  emits: ['agregar', 'eliminar', 'editar'],
  data() {
    return {
      busqueda: '',
      editor: null
    }
  },
  computed: {
    encontrados() {
      if (!this.busqueda) return this.libros
      const txt = this.busqueda.toLowerCase().trim()
      return this.libros.filter(l => {
        const partes = l.autor.toLowerCase().split(' ')
        return partes.some(p => p.startsWith(txt))
      })
    }
  }
}
</script>

<style scoped>
.lista-view h2 {
  margin-bottom: 15px;
  color: #2c3e50;
}

.filtro {
  margin-bottom: 15px;
}

.filtro input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.95em;
}

.filtro input:focus {
  outline: none;
  border-color: #3498db;
}

.sin-libros {
  text-align: center;
  padding: 30px;
  color: #999;
  font-size: 1.1em;
}

.total {
  text-align: right;
  margin-top: 10px;
  color: #888;
  font-size: 0.85em;
}
</style>
