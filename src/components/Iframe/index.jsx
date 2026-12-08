function Iframe({ item }) {
  return (
    <div className="bg-[rgba(0,0,0,0.8)] flex flex-col p-5 justify-center items-center ">
      <h1 className="text-white text-2xl font-bold p-2.5">{item.name}</h1>
      <iframe
        className="border-none w-1/2 rounded-lg"
        width="650"
        height="400"
        src={`https://www.youtube.com/embed/${item.key}`}
        title="Player de vídeo do YouTube"
        allowFullScreen
      ></iframe>
    </div>
  )
}

export default Iframe
