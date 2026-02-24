<template>
  <div class="detalle-view" v-if="libro">
    <router-link to="/libros" class="volver">← Volver a la lista</router-link>
    <div class="detalle-card">
      <h2>{{ libro.titulo }}</h2>
      <p class="det-autor"><strong>Autor:</strong> {{ libro.autor }}</p>
      <p><strong>Categoría:</strong> {{ libro.categoria }}</p>
      <p class="det-desc">{{ libro.descripcion || 'Sin descripción' }}</p>
      <p class="det-id">ID: {{ libro.id }}</p>
    </div>
  </div>

  <div v-else class="no-encontrado">
    <p>Libro no encontrado 😕</p>
    <router-link to="/libros" class="volver">← Volver</router-link>
  </div>
</template>

<script>
export default {
  name: 'DetalleLibro',
  props: {
    id: {
      type: String,
      required: true
    },
    libros: {
      type: Array,
      default: () => []
    }
  },
  computed: {
    libro() {
      return this.libros.find(l => l.id === parseInt(this.id))
    }
  }
}
</script>

<style scoped>
.detalle-view {
  padding-top: 10px;
}

.volver {
  display: inline-block;
  margin-bottom: 15px;
  color: #3498db;
  font-size: 0.95em;
}

.volver:hover {
  text-decoration: underline;
}

.detalle-card {
  background: white;
  padding: 25px;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.detalle-card h2 {
  margin-bottom: 12px;
  color: #2c3e50;
}

.detalle-card p {
  margin-bottom: 8px;
  line-height: 1.5;
}

.det-autor {
  font-size: 1.05em;
}

.det-desc {
  margin-top: 10px;
  color: #555;
  font-style: italic;
}

.det-id {
  margin-top: 15px;
  color: #aaa;
  font-size: 0.8em;
}

.no-encontrado {
  text-align: center;
  padding: 50px;
  color: #999;
}
</style>
