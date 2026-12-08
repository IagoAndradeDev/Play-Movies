import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import Background from "../../components/Background"
import Button from "../../components/Button"
import Imagem from "../../components/Imagem"
import { Modal } from "../../components/Modal"
import { Slider } from "../../components/Slider"
import {
  getLatestMovies,
  getMovies,
  getTopMovies
} from "../../services/getData"

function Movies() {
  const [movies, setMovies] = useState([])
  const [topMovie, setTopMovies] = useState([])
  const [latestMovie, setLatestMovies] = useState([])
  const [showModal, setShowModal] = useState(false)
  const navegate = useNavigate()

  useEffect(() => {
    async function getAll() {
      Promise.all([getMovies(), getTopMovies(), getLatestMovies()])
        .then(([movies, topMovies, latestMovies]) => {
          setMovies(movies)
          setTopMovies(topMovies)
          setLatestMovies(latestMovies)
        })
        .catch((error) => console.log(error))
    }

    getAll()
  }, [])

  return (
    <>
      {movies && (
        <Background img={movies.backdrop_path}>
          {showModal && (
            <Modal idMovies={movies.id} setShowModal={setShowModal}></Modal>
          )}
          <div className="relative z-10 w-1/2 p-20 flex flex-col gap-10">
            <h1 className="text-white font-bold text-7xl">{movies.title}</h1>
            <p className="text-white font-medium text-1xl">{movies.overview}</p>
            <div className="flex gap-5">
              <Button onClick={() => navegate(`/detalhes/filmes/${movies.id}`)}>
                Assistir
              </Button>
              <Button thema="btn-secondary" onClick={() => setShowModal(true)}>
                Trailer
              </Button>
            </div>
          </div>
          <div className="relative z-10">
            <Imagem info="capa-filme">{movies.poster_path}</Imagem>
          </div>
        </Background>
      )}
      {topMovie && (
        <Slider infos={topMovie} titles="Top Filmes" category="filmes"></Slider>
      )}
      {latestMovie && (
        <Slider
          infos={latestMovie}
          titles="Filmes Por Vir"
          category="filmes"
        ></Slider>
      )}
    </>
  )
}

export default Movies
