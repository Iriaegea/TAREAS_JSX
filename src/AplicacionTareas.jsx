import { useState } from "react";
import Cabeceira from "./Cabeceira";
import Formulario from "./Formulario";
import ListaTarefas from "./ListaTarefas";





export default function AplicacionTareas(){
    const [texto, setTexto] = useState("")
    const [arrayTareas, setArrayTareas] = useState(Array().fill(null))

    return (
        <>
        <Cabeceira></Cabeceira>
        <div>AÑADIR TAREA</div>
        <div>Nombre de la tarea</div>
        <Formulario arrayTareas = {arrayTareas} setArrayTareas={setArrayTareas} texto= {texto} setTexto={setTexto}></Formulario> 
        <ListaTarefas arrayTareas={arrayTareas} setArrayTareas={setArrayTareas}></ListaTarefas>
        </>
        
        
    )
}