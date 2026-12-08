import { Swiper, SwiperSlide } from "swiper/react"
import Card from "../Card"

export function Slider({ infos, titles, category }) {
  return (
    <div className="bg-black p-5 overflow-hidden">
      <h2 className="text-white font-bold text-xl m-5">{titles}</h2>
      <Swiper
        grabCursor
        spaceBetween={15}
        slidesPerView="auto"
        className="w-screen flex"
      >
        {infos.map((item, index) => (
          <SwiperSlide key={index.id} className="w-70! h-full">
            <Card info={item} category={category} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export function ArtistSlider({ infos, titles }) {
  return (
    <div className="overflow-hidden">
      <h2 className="text-white font-bold text-xl p-2.5">{titles}</h2>
      <Swiper
        grabCursor
        spaceBetween={10}
        slidesPerView="auto"
        className="max-w-200 flex"
      >
        {infos.map((item, index) => (
          <SwiperSlide key={index.id} className="w-30! h-full">
            <Card info={item} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}
