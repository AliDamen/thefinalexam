<script setup>
defineProps({
  poster: String,
  title: String,
  id: String,
})
</script>

<template>
  <RouterLink :to="{ name: 'infoPeli', params: { id: id } }" class="movie-card">
    <img :src="poster" :alt="title" />

    <div class="info">
      <h3>{{ title }}</h3>
    </div>
  </RouterLink>
</template>

<style scoped>
.movie-card {
  display: block;
  text-decoration: none;
}

.movie-card img {
  width: 100%;
  height: 300px;
  object-fit: cover;
  border-radius: 18px;
  box-shadow: 10px 0 6px #00000070;
}

.info {
  margin-top: 14px;
  text-align: center;
  color: #c68e61;
  font-size: 18px;
}
</style>
