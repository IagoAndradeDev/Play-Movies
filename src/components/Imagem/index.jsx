import { getImages } from "../../utils/getImages"

function Imagem({ children, info, width = "w-70!" }) {
  return (
    <div>
      <img
        className={`${width} h-full rounded-3xl`}
        src={getImages(children)}
        alt={info}
      />
    </div>
  )
}

export default Imagem
