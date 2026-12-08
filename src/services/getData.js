import api from "./api"

export async function getMovie(id) {
  const {
    data: { results }
  } = await api.get(`/movie/${id}/videos`)
  return results[0]
}

export async function getMovies() {
  const {
    data: { results }
  } = await api.get("/movie/popular")
  return results[Math.floor(Math.random() * 20)]
}

export async function getMoviesVideos(id) {
  const {
    data: { results }
  } = await api.get(`movie/${id}/videos`)
  return results
}

export async function getTopMovies() {
  const {
    data: { results }
  } = await api.get("/movie/top_rated")
  return results
}

export async function getLatestMovies() {
  const {
    data: { results }
  } = await api.get("/movie/upcoming")
  return results
}

export async function getPopularArtistas() {
  const {
    data: { results }
  } = await api.get("/person/popular")
  return results
}

export async function getDetalhes(id) {
  const { data } = await api.get(`/movie/${id}`)
  return data
}

export async function getGeneros(id) {
  const { data } = await api.get(`/movie/${id}`)
  return data.genres
}

export async function getCreditos(id) {
  const {
    data: { cast }
  } = await api.get(`/movie/${id}/credits`)
  return cast
}

export async function getSimilar(id) {
  const {
    data: { results }
  } = await api.get(`/movie/${id}/similar`)
  return results
}

// SERIES
export async function getSerie(id) {
  const {
    data: { results }
  } = await api.get(`/tv/${id}/videos`)
  return results[0]
}

export async function getGenerosSeries(id) {
  const { data } = await api.get(`/tv/${id}`)
  return data.genres
}

export async function getVideosSeries(id) {
  const {
    data: { results }
  } = await api.get(`tv/${id}/videos`)
  return results
}

export async function getCreditosSeries(id) {
  const {
    data: { cast }
  } = await api.get(`/tv/${id}/credits`)
  return cast
}

export async function getDetalhesSeries(id) {
  const { data } = await api.get(`/tv/${id}`)
  return data
}

export async function getSimilarSeries(id) {
  const {
    data: { results }
  } = await api.get(`/tv/${id}/similar`)
  return results
}

export async function getTopSeries() {
  const {
    data: { results }
  } = await api.get("/tv/top_rated")
  return results
}

export async function getSeries() {
  const {
    data: { results }
  } = await api.get("/tv/popular")
  return results[Math.floor(Math.random() * 20)]
}

export async function getLatestSeries() {
  const {
    data: { results }
  } = await api.get("tv/on_the_air")
  return results
}

export async function getPopularSeries() {
  const {
    data: { results }
  } = await api.get("/tv/popular")
  return results
}
