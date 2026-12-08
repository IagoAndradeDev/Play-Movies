import { useEffect, useState } from "react"
import { useParams } from "react-router"
import Background from "../../components/Background"
import Iframe from "../../components/Iframe"
import Imagem from "../../components/Imagem"
import { ArtistSlider, Slider } from "../../components/Slider"
import {
  getCreditos,
  getCreditosSeries,
  getDetalhes,
  getDetalhesSeries,
  getGeneros,
  getGenerosSeries,
  getMoviesVideos,
  getSimilar,
  getSimilarSeries,
  getVideosSeries
} from "../../services/getData"

export function DetalhesFilmes() {
  const [detalhes, setDetalhes] = useState()
  const [creditos, setCreditos] = useState()
  const [similar, setSimilar] = useState()
  const [generos, setGeneros] = useState()
  const [video, setVideo] = useState()
  const { id } = useParams()

  useEffect(() => {
    async function getAlldata() {
      Promise.all([
        getCreditos(id),
        getDetalhes(id),
        getGeneros(id),
        getSimilar(id),
        getMoviesVideos(id)
      ])
        .then(([Detalhes, Creditos, Generos, Similar, Videos]) => {
          setDetalhes(Creditos)
          setCreditos(Detalhes)
          setGeneros(Generos)
          setSimilar(Similar)
          setVideo(Videos)
        })
        .catch((error) => console.log(error))
    }

    getAlldata()
  }, [id])

  return (
    <div>
      {detalhes && (
        <Background img={detalhes.backdrop_path}>
          <div className="flex h-150 p-5 gap-2 bg-[rgba(0,0,0,0.6)] absolute rounded-3xl z-10">
            <Imagem width="w-90">
              {detalhes.poster_path || detalhes.profile_path}
            </Imagem>
            <div className="flex flex-col p-5">
              <div>
                <div className="flex flex-col gap-5 ">
                  <h1 className="text-white font-bold text-4xl max-w-200">
                    {detalhes.title}
                  </h1>
                  <h2 className="text-white text-1xl max-w-200">
                    {detalhes.overview}
                  </h2>
                </div>
                <div className="flex gap-2.5 pt-2.5 pb-2.5">
                  {generos.map((item) => (
                    <div
                      key={item.id}
                      className="flex border-2 border-white p-5 h-12 rounded-3xl justify-center items-center"
                    >
                      <p className="text-white">{item.name}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex">
                {creditos && (
                  <ArtistSlider
                    infos={creditos}
                    titles="Artistas"
                  ></ArtistSlider>
                )}
              </div>
            </div>
          </div>
        </Background>
      )}
      {video?.map((item) => (
        <Iframe key={item.id} item={item}></Iframe>
      ))}

      {similar && (
        <Slider
          infos={similar}
          titles="Filmes similares"
          category="filmes"
        ></Slider>
      )}
    </div>
  )
}

export function DetalhesSeries() {
  const [detalhes, setDetalhes] = useState()
  const [creditos, setCreditos] = useState()
  const [similar, setSimilar] = useState()
  const [generos, setGeneros] = useState()
  const [video, setVideo] = useState()
  const { id } = useParams()

  useEffect(() => {
    async function getAlldata() {
      Promise.all([
        getCreditosSeries(id),
        getDetalhesSeries(id),
        getGenerosSeries(id),
        getSimilarSeries(id),
        getVideosSeries(id)
      ])
        .then(([Detalhes, Creditos, Generos, Similar, Videos]) => {
          setDetalhes(Creditos)
          setCreditos(Detalhes)
          setGeneros(Generos)
          setSimilar(Similar)
          setVideo(Videos)
        })
        .catch((error) => console.log(error))
    }

    getAlldata()
  }, [id])

  return (
    <div>
      {detalhes && (
        <Background img={detalhes.backdrop_path}>
          <div className="flex h-150 p-5 gap-2 bg-[rgba(0,0,0,0.6)] absolute rounded-3xl z-10">
            <Imagem width="w-90">
              {detalhes.poster_path || detalhes.profile_path}
            </Imagem>
            <div className="flex flex-col p-5">
              <div>
                <div className="flex flex-col gap-5 ">
                  <h1 className="text-white font-bold text-4xl max-w-200">
                    {detalhes.name}
                  </h1>
                  <h2 className="text-white text-1xl max-w-200">
                    {detalhes.overview}
                  </h2>
                </div>
                <div className="flex gap-2.5 pt-2.5 pb-2.5">
                  {generos.map((item) => (
                    <div
                      key={item.id}
                      className="flex border-2 border-white p-5 h-12 rounded-3xl justify-center items-center"
                    >
                      <p className="text-white">{item.name}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex">
                {creditos && (
                  <ArtistSlider infos={creditos} titles="Artistas">
                    {console.log(creditos)}
                  </ArtistSlider>
                )}
              </div>
            </div>
          </div>
        </Background>
      )}
      {video?.map((item) => (
        <Iframe key={item.id} item={item}></Iframe>
      ))}

      {similar && (
        <Slider
          infos={similar}
          titles="Series similares"
          category="series"
        ></Slider>
      )}
    </div>
  )
}
