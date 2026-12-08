import { useState } from "react"
import { Link, useLocation } from "react-router"
import Logo from "../../assets/logo.png"

function Header() {
  const { pathname } = useLocation()
  const [changeBg, setChangeBg] = useState(false)

  window.onscroll = () => {
    window.pageYOffset > 150 ? setChangeBg(true) : setChangeBg(false)
  }

  return (
    <div
      className={`w-screen flex justify-between items-center z-99 fixed transition-[background-color] duration-500 ease-in-out ${changeBg ? "bg-[rgba(0,0,0,0.9)]" : "bg-transparent"}`}
    >
      <img src={Logo} alt="playMovies-logo" className="w-50 " />
      <ul className="flex gap-10 p-10">
        <Link
          to="/"
          className={`relative text-white text-[20px] cursor-pointer hover:after:scale-x-100
          after:content-[''] after:absolute after:h-0.5 after:w-full after:bg-[#6821a1] after:left-1/2 after:-translate-x-1/2 after:-bottom-2 after:origin-center after:transition-transform after:duration-500 after:ease-in-out ${pathname === "/" ? "after:scale-x-100" : "after:scale-x-0"}`}
        >
          Home
        </Link>
        <Link
          to="/filmes"
          className={`relative text-white text-[20px] cursor-pointer hover:after:scale-x-100
          after:content-[''] after:absolute after:h-0.5 after:w-full after:bg-[#6821a1] after:left-1/2 after:-translate-x-1/2 after:-bottom-2 after:origin-center after:transition-transform after:duration-500 after:ease-in-out ${pathname.includes("filmes") ? "after:scale-x-100" : "after:scale-x-0"}`}
        >
          Filmes
        </Link>
        <Link
          to="/series"
          className={`relative text-white text-[20px] cursor-pointer hover:after:scale-x-100
          after:content-[''] after:absolute after:h-0.5 after:w-full after:bg-[#6821a1] after:left-1/2 after:-translate-x-1/2 after:-bottom-2 after:origin-center after:transition-transform after:duration-500 after:ease-in-out ${pathname.includes("series") ? "after:scale-x-100" : "after:scale-x-0"}`}
        >
          Series
        </Link>
      </ul>
    </div>
  )
}

export default Header
