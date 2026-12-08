import { Link } from "react-router"
import Imagem from "../Imagem"

function Card({ info, category = "none" }) {
  return (
    <div>
      <Link
        to={category === "none" ? `#` : `/detalhes/${category}/${info.id}`}
        className="flex flex-col justify-center items-center z-10 transition-all duration-300 hover:scale-105 cursor-pointer "
      >
        <Imagem>{info.poster_path || info.profile_path}</Imagem>
        <h3 className="text-white font-semibold mt-2">
          {info.title || info.name}
        </h3>
      </Link>
    </div>
  )
}

export default Card
