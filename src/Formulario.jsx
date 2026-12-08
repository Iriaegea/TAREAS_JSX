import { useState } from "react";





export default function Formulario({arrayTareas, onAnhadirTarea, texto, setTexto}){


    function handleClick(texto){
        onAnhadirTarea(texto)
                          
            
    }

    return (
        <>
         <nav className ="navbar bg-1 fg-2">
        <div className="container-fluid">
          
            <input  className="form-control me-2" type="search" placeholder="Escribe la tarea" aria-label="Search" onChange={(evento) => setTexto(evento.target.value)}/>
            <button className="btn-outline theme-success" type="button" onClick={() => handleClick(texto)}>Engadir</button> 
            
         </div>
        </nav> 
        </> 
    )
}