import { useState } from "react";
import Cabeceira from "./Cabeceira";
import Formulario from "./Formulario";
import ListaTarefas from "./ListaTarefas";




export default function AplicacionTareas(){
    const [texto, setTexto] = useState("")
    const [arrayTareas, setArrayTareas] = useState(Array().fill(null))
    const [idSiguiente, setId]=useState(1)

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
                setArrayTareas([...arrayTareas, {id: idSiguiente ,nombre: texto, estado: false}])
                setId(idSiguiente+1)
                
            }  
        
    }

    function eliminarTarea(id){
       
        const copiaTareas = arrayTareas.filter((t) => t.id !== id)
        console.log(copiaTareas)

        setArrayTareas(copiaTareas) 
         
         
    }


   
    function ordenarTareas(orden) {
        const copiaTareas = [...arrayTareas];

        if (!orden) {
            copiaTareas.sort((t1, t2) => Number(t1.estado) - Number(t2.estado));
        } else {
            copiaTareas.sort((t1, t2) => Number(t2.estado) - Number(t1.estado));
        }

        setArrayTareas(copiaTareas);
}


function editarTarea(){
    
}


    
   


    return (
        <>
        <Cabeceira></Cabeceira>
        <div>AÑADIR TAREA</div>
        <div>Nombre de la tarea</div>
        <Formulario arrayTareas = {arrayTareas} onAnhadirTarea={anhadirTarea} texto= {texto} setTexto={setTexto}></Formulario> 
        <ListaTarefas arrayTareas={arrayTareas} onCambiarEstado={cambiarEstado}  onEliminarTarea={eliminarTarea} onFiltrar={ ordenarTareas} onEditar={editarTarea} ></ListaTarefas>
        </>
        
        
    )
}