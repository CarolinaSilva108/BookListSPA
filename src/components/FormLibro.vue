<template>
  <div class="form-container">
    <h3>{{ editando ? 'Editar libro' : 'Agregar libro' }}</h3>
    <form @submit.prevent="enviar">
      <div class="campo">
        <label>Título</label>
        <input
          type="text"
          v-model="titulo"
          placeholder="Título del libro"
          @keyup.enter="enviar"
        />
      </div>
      <div class="campo">
        <label>Autor</label>
        <input
          type="text"
          v-model="autor"
          placeholder="Nombre del autor"
        />
      </div>
      <div class="campo">
        <label>Categoría</label>
        <select v-model="categoria">
          <option value="">-- Seleccionar --</option>
          <option value="Novela">Novela</option>
          <option value="Clásico">Clásico</option>
          <option value="Ficción">Ficción</option>
          <option value="Terror">Terror</option>
          <option value="Ciencia">Ciencia</option>
          <option value="Historia">Historia</option>
          <option value="Otro">Otro</option>
        </select>
      </div>
      <div class="campo">
        <label>Descripción</label>
        <textarea
          v-model="descripcion"
          placeholder="Breve descripción del libro"
          rows="3"
        ></textarea>
      </div>

      <div v-if="titulo || autor" class="preview">
        <p><strong>Vista previa:</strong></p>
        <p>{{ titulo }} - {{ autor }} ({{ categoria || 'Sin categoría' }})</p>
      </div>

      <div class="form-btns">
        <button type="submit" class="btn-guardar">
          {{ editando ? 'Guardar cambios' : 'Agregar' }}
        </button>
        <button v-if="editando" type="button" @click="cancelar" class="btn-cancelar">
          Cancelar
        </button>
      </div>
    </form>
  </div>
</template>

<script>
export default {
  name: 'FormLibro',
  props: {
    libroEditar: {
      type: Object,
      default: null
    }
  },
  emits: ['agregar', 'editar', 'cancelar-edicion'],
  data() {
    return {
      titulo: '',
      autor: '',
      categoria: '',
      descripcion: '',
      editando: false,
      editId: null
    }
  },
  watch: {
    libroEditar(nuevo) {
      if (nuevo) {
        this.titulo = nuevo.titulo
        this.autor = nuevo.autor
        this.categoria = nuevo.categoria
        this.descripcion = nuevo.descripcion
        this.editando = true
        this.editId = nuevo.id
      }
    }
  },
  methods: {
    enviar() {
      if (!this.titulo || !this.autor || !this.categoria) {
        alert('Completá todos los campos obligatorios')
        return
      }

      if (this.editando) {
        this.$emit('editar', {
          id: this.editId,
          titulo: this.titulo,
          autor: this.autor,
          categoria: this.categoria,
          descripcion: this.descripcion
        })
      } else {
        this.$emit('agregar', {
          titulo: this.titulo,
          autor: this.autor,
          categoria: this.categoria,
          descripcion: this.descripcion
        })
      }
      this.limpiar()
    },
    cancelar() {
      this.limpiar()
      this.$emit('cancelar-edicion')
    },
    limpiar() {
      this.titulo = ''
      this.autor = ''
      this.categoria = ''
      this.descripcion = ''
      this.editando = false
      this.editId = null
    }
  }
}
</script>

<style scoped>
.form-container {
  background: white;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.form-container h3 {
  margin-bottom: 15px;
  color: #2c3e50;
}

.campo {
  margin-bottom: 12px;
}

.campo label {
  display: block;
  margin-bottom: 4px;
  font-size: 0.9em;
  color: #555;
}

.campo input,
.campo select,
.campo textarea {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.95em;
}

.campo input:focus,
.campo select:focus,
.campo textarea:focus {
  outline: none;
  border-color: #3498db;
}

.preview {
  background: #fef9e7;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 12px;
  font-size: 0.9em;
}

.form-btns {
  display: flex;
  gap: 10px;
}

.btn-guardar {
  padding: 8px 20px;
  background: #27ae60;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn-guardar:hover {
  background: #219a52;
}

.btn-cancelar {
  padding: 8px 20px;
  background: #95a5a6;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn-cancelar:hover {
  background: #7f8c8d;
}
</style>
