import { useState,useContext } from "react"
import Contexto from "./Contexto"

function ModalEditar({id,r,g,b,actualizarColor,setEditando}){

    let {token} = useContext(Contexto)
    let [tempr,setTempr] = useState(r)
    let [tempg,setTempg] = useState(g)
    let [tempb,setTempb] = useState(b)
    
    return <div className="modal-editar">
                <div>
                    <div className="color" style={{ backgroundColor : `rgb(${[tempr,tempg,tempb].join(",")})` }}></div>
                    <input type="range"  min="0" max="255" value={tempr} onChange={ e => setTempr(Number(e.target.value)) }/>
                    <input type="range"  min="0" max="255" value={tempg} onChange={ e => setTempg(Number(e.target.value)) }/>
                    <input type="range"  min="0" max="255" value={tempb} onChange={ e => setTempb(Number(e.target.value)) }/>
                    <button onClick={ () => {
                        // actualizarColor(id,tempr,tempg,tempb); setEditando(false)
                        fetch("https://api-colores-iota.vercel.app/colores/actualizar/" + id,{
                            method : "PATCH",
                            body : JSON.stringify({
                                r : tempr,
                                g : tempg,
                                b : tempb}),
                            headers : {
                                "Authorization" : "Bearer " + token,
                                "Content-type" : "application/json"
                            }
                        })
                        .then( respuesta => {
                            if(respuesta.status == 204){
                                actualizarColor(
                                    id,
                                    tempr,
                                    tempg,
                                    tempb
                                )
                                return setEditando(false)
                            }
                            throw "error"
                        })
                        .catch(e => console.log(e))
                    } }>guardar</button>
                    <button onClick={ () => setEditando(false) }>cancelar</button>
                </div>
            </div>
}

export default ModalEditar