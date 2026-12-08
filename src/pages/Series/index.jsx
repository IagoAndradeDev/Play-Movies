import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import Background from "../../components/Background"
import Button from "../../components/Button"
import Imagem from "../../components/Imagem"
import { ModalSeries } from "../../components/Modal"
import { Slider } from "../../components/Slider"
import {
  getLatestSeries,
  getSeries,
  getTopSeries
} from "../../services/getData"

function Series() {
  const [series, setSeries] = useState([])
  const [topSeries, setTopSeries] = useState([])
  const [latestSeries, setLatestSeries] = useState([])
  const [showModal, setShowModal] = useState(false)
  const navegate = useNavigate()

  useEffect(() => {
    async function getAll() {
      Promise.all([getSeries(), getTopSeries(), getLatestSeries()])
        .then(([series, topSeries, latestSeries]) => {
          setSeries(series)
          setTopSeries(topSeries)
          setLatestSeries(latestSeries)
        })
        .catch((error) => console.log(error))
    }

    getAll()
  }, [])

  return (
    <>
      {series && (
        <Background img={series.backdrop_path}>
          {showModal && (
            <ModalSeries
              idSeries={series.id}
              setShowModal={setShowModal}
            ></ModalSeries>
          )}
          <div className="relative z-10 w-1/2 p-20 flex flex-col gap-10">
            <h1 className="text-white font-bold text-7xl">{series.name}</h1>
            <p className="text-white font-medium text-1xl">{series.overview}</p>
            <div className="flex gap-5">
              <Button onClick={() => navegate(`/detalhes/series/${series.id}`)}>
                Assistir
              </Button>
              <Button thema="btn-secondary" onClick={() => setShowModal(true)}>
                Trailer
              </Button>
            </div>
          </div>
          <div className="relative z-10">
            <Imagem info="capa-filme">{series.poster_path}</Imagem>
          </div>
        </Background>
      )}
      {topSeries && (
        <Slider
          infos={topSeries}
          titles="Top Series"
          category="series"
        ></Slider>
      )}
      {latestSeries && (
        <Slider
          infos={latestSeries}
          titles="Series No Ar"
          category="series"
        ></Slider>
      )}
    </>
  )
}

export default Series
