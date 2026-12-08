import { useEffect, useState } from "react"
import { getMovie, getSerie } from "../../services/getData"
import Button from "../Button"

export function Modal({ idMovies, setShowModal }) {
  const [trailer, setTrailer] = useState()

  useEffect(() => {
    async function getTrailer() {
      setTrailer(await getMovie(idMovies))
    }
    if (idMovies) {
      getTrailer()
    }
  }, [idMovies])

  return (
    <div className="w-full h-svh z-999 bg-[rgba(0,0,0,0.7)] absolute flex items-center justify-center">
      {trailer ? (
        <div className="w-1/2 bg-[rgb(20,20,20)] flex flex-col gap-5 justify-center items-center fixed p-5 rounded-lg max-w-3xl">
          <iframe
            className="border-none w-full rounded-lg"
            width="650"
            height="400"
            src={`https://www.youtube.com/embed/${trailer.key}`}
            title="Player de vídeo do YouTube"
            allowFullScreen
          ></iframe>
          <Button onClick={() => setShowModal(false)} thema="btn-tertiary">
            Fechar
          </Button>
        </div>
      ) : (
        <div className="w-1/2 bg-[rgb(20,20,20)] flex flex-col gap-5 justify-center items-center fixed p-5 rounded-lg max-w-3xl">
          <h2 className="text-white text-2x p-10">Video indisponivel!</h2>
          <Button onClick={() => setShowModal(false)} thema="btn-tertiary">
            Fechar
          </Button>
        </div>
      )}
    </div>
  )
}

export function ModalSeries({ idSeries, setShowModal }) {
  const [trailer, setTrailer] = useState()

  useEffect(() => {
    async function getTrailer() {
      setTrailer(await getSerie(idSeries))
    }
    if (idSeries) {
      getTrailer()
    }
  }, [idSeries])

  return (
    <div className="w-full h-svh z-999 bg-[rgba(0,0,0,0.7)] absolute flex items-center justify-center">
      {trailer ? (
        <div className="w-1/2 bg-[rgb(20,20,20)] flex flex-col gap-5 justify-center items-center fixed p-5 rounded-lg max-w-3xl">
          <iframe
            className="border-none w-full rounded-lg"
            width="650"
            height="400"
            src={`https://www.youtube.com/embed/${trailer.key}`}
            title="Player de vídeo do YouTube"
            allowFullScreen
          ></iframe>
          <Button onClick={() => setShowModal(false)} thema="btn-tertiary">
            Fechar
          </Button>
        </div>
      ) : (
        <div className="w-1/2 bg-[rgb(20,20,20)] flex flex-col gap-5 justify-center items-center fixed p-5 rounded-lg max-w-3xl">
          <h2 className="text-white text-2x p-10">Video indisponivel!</h2>
          <Button onClick={() => setShowModal(false)} thema="btn-tertiary">
            Fechar
          </Button>
        </div>
      )}
    </div>
  )
}
