import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import Background from "../../components/Background"
import Button from "../../components/Button"
import Imagem from "../../components/Imagem"
import { Modal } from "../../components/Modal"
import { Slider } from "../../components/Slider"
import {
  getMovies,
  getPopularArtistas,
  getPopularSeries,
  getTopMovies,
  getTopSeries
} from "../../services/getData"

function Home() {
  const [movies, setMovies] = useState([])
  const [topMovie, setTopMovies] = useState([])
  const [topSerie, setTopSeries] = useState([])
  const [popularSerie, setPopularSeries] = useState([])
  const [popularArtista, setPopularArtistas] = useState([])
  const [showModal, setShowModal] = useState(false)
  const navegate = useNavigate()

  useEffect(() => {
    async function getAll() {
      Promise.all([
        getMovies(),
        getTopMovies(),
        getTopSeries(),
        getPopularSeries(),
        getPopularArtistas()
      ])
        .then(
          ([movies, topMovies, topSeries, popularSerie, popularArtista]) => {
            setMovies(movies)
            setTopMovies(topMovies)
            setTopSeries(topSeries)
            setPopularSeries(popularSerie)
            setPopularArtistas(popularArtista)
          }
        )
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
      {topSerie && (
        <Slider infos={topSerie} titles="Top Series" category="series"></Slider>
      )}
      {popularSerie && (
        <Slider
          infos={popularSerie}
          titles="Series populares"
          category="series"
        ></Slider>
      )}
      {popularArtista && (
        <Slider infos={popularArtista} titles="Artistas populares"></Slider>
      )}
    </>
  )
}

export default Home
