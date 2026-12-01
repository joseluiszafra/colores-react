import { useState,useContext } from "react"
import Contexto from "./Contexto"

function  Formulario({crearColor}){

    let {token} = useContext(Contexto)
    let [textoInput,setTextoInput] = useState("")
    let [error,setError] = useState(false)
    
    return <form onSubmit={ e => {
                e.preventDefault()
                setError(false)

                if(/^([0-9]{1,3},){2}[0-9]{1,3}$/.test(textoInput)){
                    let valores = textoInput.split(",").map( n => Number(n))
                    let valido = true

                    let i = 0

                    while(valido && i < 3){
                        valido = valores[i] <= 255
                        i++
                    }

                    if(valido){
                        let [r,g,b] = valores
                        

                        return fetch("https://api-colores-iota.vercel.app/colores/nuevo",{
                            method : "POST",
                            body : JSON.stringify({r,g,b}),
                            headers : {
                                "Authorization" : "Bearer " + token,
                                "Content-type" : "application/json"
                            }
                        })
                        .then( respuesta => {
                            if(respuesta.status == 201){
                                return respuesta.json()
                            }
                            throw "error"
                        })
                        .then( respuesta => {
                            crearColor({
                                _id : respuesta.id,
                                r,g,b
                            })
                            setTextoInput("")
                        })
                        .catch(e => console.log(e))
                    }
                    
                }
                setError(true)

            } }>
                <input type="text" placeholder="rrr,ggg,bbb" value={textoInput} onChange={ e => setTextoInput(e.target.value) }/>
                {
                    error ? <p className="error">Debe escribir 3 numero entre 0 y 255 separado entre comas</p> : null
                }
                <input type="submit" value="crear color" />
            </form>
}

export default Formulario