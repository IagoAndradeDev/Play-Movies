import { Outlet } from "react-router"

import Header from "../components/Header"

function DefaultLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header>
        <Header />
      </header>

      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}

export default DefaultLayout
