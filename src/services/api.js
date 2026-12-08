import axios from "axios"

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3/",
  params: {
    api_key: "f248e20594d995babbcb2ae392ead18e",
    language: "pt-BR",
    page: 1
  }
})

export default api
