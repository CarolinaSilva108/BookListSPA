<template>
  <div class="inicio">
    <div class="hero">
      <h1>📚 Bienvenido a BookList</h1>
      <p>Tu gestor de libros personal</p>
      <p class="usuario">Hola, <strong>{{ usuario }}</strong></p>

      <div class="contador-demo">
        <p>Contador: {{ contador }}</p>
        <button @click="sumar">Sumar</button>
        <button @click="restar">Restar</button>
      </div>

      <router-link to="/libros" class="btn-ir">Ver catálogo →</router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'InicioView',
  data() {
    return {
      usuario: 'Estudiante',
      contador: 0
    }
  },
  methods: {
    sumar() {
      this.contador++
    },
    restar() {
      if (this.contador > 0) {
        this.contador--
      }
    }
  }
}
</script>

<style scoped>
.inicio {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 70vh;
}

.hero {
  text-align: center;
}

.hero h1 {
  font-size: 2em;
  margin-bottom: 8px;
  color: #2c3e50;
}

.hero p {
  color: #666;
  margin-bottom: 5px;
}

.usuario {
  margin-top: 10px;
  font-size: 1.1em;
}

.contador-demo {
  margin: 20px 0;
  padding: 15px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.contador-demo p {
  font-size: 1.2em;
  margin-bottom: 10px;
  color: #333;
}

.contador-demo button {
  padding: 6px 16px;
  margin: 0 5px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  background: #3498db;
  color: white;
}

.contador-demo button:hover {
  background: #2980b9;
}

.btn-ir {
  display: inline-block;
  margin-top: 20px;
  padding: 10px 24px;
  background: #2c3e50;
  color: white;
  border-radius: 6px;
  font-size: 1em;
}

.btn-ir:hover {
  background: #34495e;
}
</style>
