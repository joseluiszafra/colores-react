import { useContext } from "react"
import Contexto from "./Contexto"

function ModalBorrar({id,borrarColor,setBorrando}){
    
    let {token} = useContext(Contexto)
    
    return <div className="modal-borrar">
                <div>
                    <button onClick={ () => {
                        fetch("https://api-colores-iota.vercel.app/colores/borrar/" + id,{
                            method : "DELETE",
                            headers : {
                                "Authorization" : "Bearer " + token
                            }
                        })
                        .then( respuesta => {
                            if(respuesta.status == 204){
                                return borrarColor(id)
                            }
                            throw "error"
                        })
                        .catch(e => console.log(e))
                    } }>borrar</button>
                    <button onClick={ () => setBorrando(false) }>cancelar</button>
                </div>
            </div>
}

export default ModalBorrar