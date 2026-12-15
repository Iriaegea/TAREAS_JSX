import { useState } from "react";
import CambiarNombre from "./CambiarNombre";


export default function ListaTarefas({arrayTareas, onCambiarEstado, onEliminarTarea, onFiltrar, onEditar}){

    function handleClick(t){
        onCambiarEstado(t)        
    }


    function handleClickBorrar( index){
        onEliminarTarea( index)
    }


    function handleClickFiltrar(evento){
        const hechasAntes = evento.target.value === "1"
        onFiltrar(hechasAntes)

  
    }

    function handleClickEditar(id_tarea){
        onEditar(id_tarea)

    }

    
    


    return (
        <>
           <div className="input-group mb-3">
            <label className="input-group-text" htmlFor="inputGroupSelect01">Ordenar por</label>
            <select className="form-control" id="inputGroupSelect01" onChange={(evento) =>handleClickFiltrar(evento)}>
                <option  value="1">Hechas</option>
                <option  value="2">Sin hacer</option>
            </select>
            </div>

            <ul className="list-group">

                {arrayTareas.length === 0 ? 
                    "Non hay tarefas"
                :
                arrayTareas.map((t, index) => (
                     <li key={t.id} className="list-group-item">
                        <div className="form-field">
                           <input key={t.id} onChange={() => handleClick(t)} type="checkbox" value="" id={`box${t.id}`}  className="check" checked={t.estado}/>
                            
                        
                        <label className="stretched-link" htmlFor={`box${t.id}`}>{t.nombre}</label>
                        </div>
                        <button key={t.id} type="button" className="btn" onClick={() => handleClickBorrar(t.id)}>ELIMINAR</button>
                        <button key={t.id} type="button" className="btn" onClick={() => handleClickEditar(t.id)}>EDITAR</button>


                    </li>
                    )  
                )
                
                }

                
           
            </ul>

        </>


    )


}