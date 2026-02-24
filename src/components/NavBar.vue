<template>
  <nav class="navbar">
    <div class="nav-marca">
      <span class="nav-logo">📚</span>
      <span class="nav-titulo">BookList</span>
    </div>
    <div class="nav-links">
      <router-link to="/" class="nav-link">Inicio</router-link>
      <router-link to="/libros" class="nav-link">Libros</router-link>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'NavBar'
}
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #2c3e50;
  padding: 12px 30px;
  color: white;
}

.nav-marca {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-logo {
  font-size: 1.4em;
}

.nav-titulo {
  font-size: 1.3em;
  font-weight: bold;
}

.nav-links {
  display: flex;
  gap: 15px;
}

.nav-link {
  color: #ccc;
  padding: 6px 12px;
  border-radius: 4px;
  transition: background 0.2s;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.1);
  color: white;
}

.nav-link.router-link-active {
  color: white;
  background: rgba(255, 255, 255, 0.15);
}

@media (max-width: 600px) {
  .navbar {
    flex-direction: column;
    gap: 10px;
    padding: 10px;
  }
}
</style>
