import { useState } from "react"
import { createBrowserRouter,RouterProvider} from "react-router-dom"
import Contexto from "./Contexto"
import Colores from "./Colores"
import Login from "./Login"

const router = createBrowserRouter([
  {
    path : "/",
    element : <Colores />
  },
  {
    path : "/login",
    element : <Login />
  }
])

function App() {
  let [token,setToken] = useState(null)

  return <Contexto.Provider value={ {token,setToken} }>
            <RouterProvider router={router} />
          </Contexto.Provider>
    
}

export default App
