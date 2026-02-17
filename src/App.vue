<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header class="top">
    <nav class="nav">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/drama">Drama</RouterLink>
      <RouterLink to="/comedy">Comedy</RouterLink>
      <RouterLink to="/animation">Animation</RouterLink>
      <RouterLink to="/action">Action</RouterLink>
    </nav>
  </header>

  <RouterView />
</template>

<style>
html, body {
  margin: 0;
  padding: 0;
}

body {
  background: #2f334a;
}

#app {
  margin: 0;
  padding: 0;
  max-width: none;
}
</style>

<style scoped>
.top {
  background-color: #2d3250;
  padding: 20px;
}

.nav {
  display: flex;
  gap: 15px;
  justify-content: center;
}
.nav a {
  box-shadow: 10px 0 6px #00000070;
  text-decoration: none;
  color: black;
  padding: 6px 12px;
  border-radius: 16px;
  background-color: #424669;
  box-shadow: #424669;
}

.nav a.router-link-exact-active {
  background-color: #c68e61;
  color: white;
}
</style>
