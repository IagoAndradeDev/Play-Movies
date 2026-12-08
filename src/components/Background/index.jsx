import { getImages } from "../../utils/getImages"

function Background({ children, img }) {
  return (
    <div
      className="relative h-screen bg-center bg-cover flex items-center justify-center before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-[rgba(0,0,0,0.5)] before:inset-0 before:z-0"
      style={{
        backgroundImage: `url(${getImages(img)})`
      }}
    >
      {children}
    </div>
  )
}

export default Background
