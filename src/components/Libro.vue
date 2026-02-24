<template>
  <div class="libro-card">
    <div class="libro-info">
      <h3>{{ libro.titulo }}</h3>
      <p class="libro-autor">{{ libro.autor }}</p>
      <span class="libro-cat">{{ libro.categoria }}</span>
    </div>
    <div class="libro-acciones">
      <router-link :to="'/libros/' + libro.id" class="btn-ver">Ver</router-link>
      <button @click="$emit('eliminar', libro.id)" class="btn-eliminar">Eliminar</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Libro',
  props: {
    libro: {
      type: Object,
      required: true
    }
  },
  emits: ['eliminar']
}
</script>

<style scoped>
.libro-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  padding: 15px 20px;
  border-radius: 8px;
  margin-bottom: 10px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.libro-info h3 {
  margin-bottom: 4px;
  font-size: 1.05em;
}

.libro-autor {
  color: #666;
  font-size: 0.9em;
}

.libro-cat {
  display: inline-block;
  margin-top: 5px;
  background: #e8f0fe;
  color: #1a73e8;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 0.8em;
}

.libro-acciones {
  display: flex;
  gap: 8px;
}

.btn-ver {
  padding: 6px 14px;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.85em;
}

.btn-ver:hover {
  background: #2980b9;
}

.btn-eliminar {
  padding: 6px 14px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.85em;
}

.btn-eliminar:hover {
  background: #c0392b;
}

@media (max-width: 600px) {
  .libro-card {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>
