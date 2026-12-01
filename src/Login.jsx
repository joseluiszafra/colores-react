import { useState,useContext } from "react"
import { Navigate } from "react-router-dom"
import Contexto from "./Contexto"

function Login(){

    let {token,setToken} = useContext(Contexto)
    let [usuario,setUsuario] = useState("")
    let [password,setPassword] = useState("")
    let [error,setError] = useState(false)

    return token ? <Navigate to ="/" /> : <form  onSubmit={ e => {
                e.preventDefault()
                setError(false)

                fetch("https://api-colores-iota.vercel.app/login",{
                    method : "POST",
                    body : JSON.stringify({usuario,password}),
                    headers : {
                        "Content-type" : "application/json"
                    }
                })
                .then( respuesta => {
                    if(respuesta.status == 200){
                        return respuesta.json()
                    }
                    throw "error"
                })
                .then( respuesta => setToken(respuesta.token))
                .catch(e => setError(true))
            } }>
    
                <input type="text" placeholder="usuario" value={usuario} onChange={ e => setUsuario(e.target.value) }/>
                <input type="password" placeholder="password" value={password} onChange={ e => setPassword(e.target.value) }/>
                {
                    error ? <p className="error">usuario o contraseña incorrectos</p> : null
                }
                <input type="submit" value="login" />
            </form>
}

export default Login