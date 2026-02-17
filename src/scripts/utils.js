export const movies = [
  "tt0111161", // The Shawshank Redemption
  "tt0068646", // The Godfather
  "tt0071562", // The Godfather Part II
  "tt0468569", // The Dark Knight
  "tt0050083", // 12 Angry Men
  "tt0108052", // Schindler's List
  "tt0167260", // The Lord of the Rings: The Return of the King
  "tt0110912", // Pulp Fiction
  "tt0060196", // The Good, the Bad and the Ugly
  "tt0137523", // Fight Club
  "tt0120737", // The Lord of the Rings: The Fellowship of the Ring
  "tt0109830", // Forrest Gump
  "tt1375666", // Inception
  "tt0080684", // Star Wars: Episode V - The Empire Strikes Back
  "tt0167261", // The Lord of the Rings: The Two Towers
  "tt0073486", // One Flew Over the Cuckoo's Nest
  "tt0099685", // Goodfellas
  "tt0047478", // Seven Samurai
  "tt0114369", // Se7en
  "tt0317248",  // City of God
  "tt0114709", // Toy Story
  "tt0097814", // Kiki's Delivery Service
  "tt0096283", // My Neighbor Totoro
  "tt0110475", // The Mask
  "tt0085794" // The King of Comedy
]


const apiUrl = 'https://www.omdbapi.com/?apikey=cb0349d4&i='

export async function getMovieInfo(id) {
    const response = await fetch(apiUrl + id)
    return await response.json()
}
