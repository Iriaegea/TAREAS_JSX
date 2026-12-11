import { useState } from "react";
import Cabeceira from "./Cabeceira";
import Formulario from "./Formulario";
import ListaTarefas from "./ListaTarefas";




export default function AplicacionTareas(){
    const [texto, setTexto] = useState("")
    const [arrayTareas, setArrayTareas] = useState(Array().fill(null))
    

    function cambiarEstado(tarea){
        console.log(tarea)
        const nuevoArray = arrayTareas.map((t) => {
            if(t.id == tarea.id){
                return {...t, estado: !t.estado}
            }
            return t
        }


        );

        setArrayTareas(nuevoArray)
        console.log(nuevoArray)

    }

    function anhadirTarea(texto){
        if (texto.trim().length > 0  ){
                setArrayTareas([...arrayTareas, {id: arrayTareas.length+1 ,nombre: texto, estado: false}])
                
            }  
        
    }

    function eliminarTarea(id){
       
        const copiaTareas = arrayTareas.filter((t) => t.id !== id)
        console.log(copiaTareas)

        setArrayTareas(copiaTareas) 
         
         
    }


    function ordenarTareas(estadoBuscado){

        const copiaTareas = arrayTareas.sort((t1, t2) => t1.estado - t2.estado)
        setArrayTareas(copiaTareas)

    }

    
   


    return (
        <>
        <Cabeceira></Cabeceira>
        <div>AÑADIR TAREA</div>
        <div>Nombre de la tarea</div>
        <Formulario arrayTareas = {arrayTareas} onAnhadirTarea={anhadirTarea} texto= {texto} setTexto={setTexto}></Formulario> 
        <ListaTarefas arrayTareas={arrayTareas} onCambiarEstado={cambiarEstado}  onEliminarTarea={eliminarTarea} onFiltrar={ ordenarTareas}></ListaTarefas>
        </>
        
        
    )
}