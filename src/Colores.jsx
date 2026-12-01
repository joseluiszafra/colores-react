import { useState,useEffect,useContext } from "react"
import { Navigate } from "react-router-dom"
import Contexto from "./Contexto"
import Formulario from "./Formulario"
import Color from "./Color"

function Colores(){

    let {token} = useContext(Contexto)
    let [colores,setColores] = useState([])

    useEffect(() => {
        if(token){
            // carga inicial datos
            fetch("https://api-colores-iota.vercel.app/colores",{
                headers : {
                    "Authorization" : "Bearer " + token
                }
            })
            .then( respuesta => {
                if(respuesta.status == 200){
                    return respuesta.json()
                }
                throw "error"
            })
            .then( colores => setColores(colores))
            .catch( e => console.log(e))
        }
    }, [])

    function crearColor(objColor) {
        setColores([...colores,objColor])
    }

    function borrarColor(id){
        setColores(colores.filter( color => color._id != id))
    }

    function actualizarColor(id,r,g,b){
        setColores(colores.map( color => {
            
            if(color._id == id){
                color.r = r
                color.g = g
                color.b = b 
            }

            return color
        }))
    }

    return !token ? <Navigate to ="/login" /> : <>
            <Formulario crearColor={crearColor} />
            <ul>
                {
                    colores.map(({_id,r,g,b}) => <Color key={_id}
                                                        id={_id}
                                                        r={r}
                                                        g={g}
                                                        b={b}
                                                        borrarColor={borrarColor}
                                                        actualizarColor={actualizarColor}
                                                />)
                }
            </ul>
            </>
}

export default Colores