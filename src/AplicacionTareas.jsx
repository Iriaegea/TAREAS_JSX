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

    function cambiarEstado(tarea){

        const nuevoArray = arrayTareas.map((t) => {
            if(t.nombre == tarea.nombre){
                return {...t, estado: !t.estado}
            }
            return t
        }


        );

        setArrayTareas(nuevoArray)
        /*
        const nuevoArray = [...arrayTareas]

        nuevoArray.map((tar) => {
    
          if (tar.nombre === tarea.nombre) {
            tar.estado = !tarea.estado
           }
          
        }
        )
        setArrayTareas(nuevoArray)
        */

    }

    function anhadirTarea(texto){
        if (texto.trim().length > 0  ){
                setArrayTareas([...arrayTareas, {nombre: texto, estado: false}])
            }  
    }

    
   


    return (
        <>
        <Cabeceira></Cabeceira>
        <div>AÑADIR TAREA</div>
        <div>Nombre de la tarea</div>
        <Formulario arrayTareas = {arrayTareas} onAnhadirTarea={anhadirTarea} texto= {texto} setTexto={setTexto}></Formulario> 
        <ListaTarefas arrayTareas={arrayTareas} onCambiarEstado={cambiarEstado}  ></ListaTarefas>
        </>
        
        
    )
}