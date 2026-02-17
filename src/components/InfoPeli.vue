<script setup>
import { onMounted, ref } from 'vue'
import { getMovieInfo } from '@/scripts/utils'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

const movie = ref(null)
const loading = ref(true)

onMounted(async () => {
  movie.value = await getMovieInfo(props.id)
  loading.value = false
})
</script>

<template>
  <main class="page">
    <p v-if="loading" class="loading">loading..</p>

    <div v-else-if="movie" class="details">
      <h1 class="title">{{ movie.Title }}</h1>

      <div class="content">
        <img :src="movie.Poster" :alt="movie.Title" class="poster" />

        <div class="info">
          <p><strong>Plot:</strong> {{ movie.Plot }}</p>
          <p><strong>Year:</strong> {{ movie.Year }}</p>
          <p><strong>Released:</strong> {{ movie.Released }}</p>
          <p><strong>Genre:</strong> {{ movie.Genre }}</p>
          <p><strong>Director:</strong> {{ movie.Director }}</p>
          <p><strong>Rating:</strong> {{ movie.imdbRating }}/10</p>
          <p><strong>BoxOffice:</strong> {{ movie.BoxOffice }}</p>
        </div>
      </div>
    </div>
  </main>
  <footer class="footer">
    <div class="footer-column">
        <h2>moVie</h2>
    </div>
    <div class="footer-column">
        <p>Made with love by Damen
            <br> ©2026 Desarrollo de Interfaces 
        </p>
    </div>
    <div class="footer-column footer-logo">
        <img src="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20261.76%20226.69'%3e%3cpath%20d='M161.096.001l-30.225%2052.351L100.647.001H-.005l130.877%20226.688L261.749.001z'%20fill='%2341b883'/%3e%3cpath%20d='M161.096.001l-30.225%2052.351L100.647.001H52.346l78.526%20136.01L209.398.001z'%20fill='%2334495e'/%3e%3c/svg%3e" alt="">

    </div>
      </footer>
</template>

<style scoped>

.footer{
    border-top: solid 1px var(--color-background);
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    color: var(--color-background);
    background-color: #4246696e;
    padding: 40px;
    border-radius: 15px;
}
.footer img {
  width: 50px;
  object-fit: cover;
}
.page {
  padding: 20px;
  min-height: 100vh;
  background: #2d3250;
}

.loading {
  color: white;
}

.title {
  color: black;
  text-align: center;
  margin-bottom: 20px;
}

.content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  align-items: start;
}

.poster {
  width: 100%;
  max-width: 420px;
  border-radius: 12px;
  box-shadow: 10px 0 6px #00000070;
}

.info {
  color: black;
  line-height: 1.6;
}
</style>
