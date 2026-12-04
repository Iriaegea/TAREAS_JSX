import { useState } from "react";
import Cabeceira from "./Cabeceira";
import Formulario from "./Formulario";
import ListaTarefas from "./ListaTarefas";




// Array().fill(null)
export default function AplicacionTareas(){
    const [texto, setTexto] = useState("")
    const [arrayTareas, setArrayTareas] = useState([
        {
            nombre: "tarea1",
            estado: true
        },
        {
            nombre: "tarea2",
            estado: false
        }
    ])

    
   


    return (
        <>
        <Cabeceira></Cabeceira>
        <div>AÑADIR TAREA</div>
        <div>Nombre de la tarea</div>
        <Formulario arrayTareas = {arrayTareas} setArrayTareas={setArrayTareas} texto= {texto} setTexto={setTexto}></Formulario> 
        <ListaTarefas arrayTareas={arrayTareas} setArrayTareas={setArrayTareas}  ></ListaTarefas>
        </>
        
        
    )
}