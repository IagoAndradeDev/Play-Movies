import { createBrowserRouter } from "react-router"
import DefaultLayout from "../layout"
import { DetalhesFilmes, DetalhesSeries } from "../pages/Detalhe"
import Home from "../pages/Home"
import Movies from "../pages/Movies"
import Series from "../pages/Series"

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <DefaultLayout />,
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: "filmes",
          element: <Movies />
        },
        {
          path: "series",
          element: <Series />
        },
        {
          path: "detalhes/filmes/:id",
          element: <DetalhesFilmes />
        },
        {
          path: "detalhes/series/:id",
          element: <DetalhesSeries />
        }
      ]
    }
  ],
  {
    basename: "/Play-Movies"
  }
)

export default router
