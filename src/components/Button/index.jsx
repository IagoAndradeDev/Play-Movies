function Button({ children, thema, ...props }) {
  return (
    <div className="">
      <button
        {...props}
        type="button"
        className={`w-40 h-15 flex justify-center items-center font-bold transition-all duration-300 hover:scale-105  hover:shadow-[0_8px_25px_rgba(0,0,0,0.8)] p-5 rounded-2xl hover:opacity-80 active:opacity-60 cursor-pointer
          ${
            thema === "btn-secondary"
              ? "bg-white text-black hover:text-white hover:bg-black"
              : thema === "btn-tertiary"
                ? "bg-white text-black hover:text-white hover:bg-transparent border-2"
                : "bg-[#ff0000] text-white shadow-[0_7px_8px_rgba(255,0,0,0.3)] hover:text-white hover:bg-black"
          } 
          `}
      >
        {children}
      </button>
    </div>
  )
}

export default Button
