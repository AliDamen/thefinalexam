<script setup>
import { onMounted, ref } from 'vue'
import MovieCard from '@/assets/MovieCard.vue'
import { movies, getMovieInfo } from '@/scripts/utils'

const moviesData = ref([])

onMounted(async () => {
  for (const id of movies) {
    const movieInfo = await getMovieInfo(id)
    if (movieInfo.Genre && movieInfo.Genre.includes('Animation')) {
      moviesData.value.push(movieInfo)
    }
  }
})
</script>

<template>
  <main class="page">
    <h1 class="title">Animation</h1>

    <div class="movie-container">
      <MovieCard
        v-for="movie in moviesData"
        :key="movie.imdbID"
        :poster="movie.Poster"
        :title="movie.Title"
        :id="movie.imdbID"
      />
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
  background: #2d3250;
  min-height: 100vh;
}

.title {
  color: white;
  margin-bottom: 20px;
}

.movie-container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 35px;
  max-width: 1000px;
  margin: 0 auto;
}
</style>
