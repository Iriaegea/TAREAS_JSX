import { useState } from "react";


export default function ListaTarefas({arrayTareas, onCambiarEstado, onEliminarTarea, onFiltrar}){

    function handleClick(t){
        onCambiarEstado(t)        
    }


    function handleClickBorrar( index){
        onEliminarTarea( index)
    }


    function handleClickFiltrar(estadoBuscado){
        onFiltrar(estadoBuscado)
  
    }
    


    return (
        <>
           <div className="input-group mb-3">
            <label className="input-group-text" htmlFor="inputGroupSelect01">Ordenar por</label>
            <select className="form-control" id="inputGroupSelect01">
                <select >Filtrar</select>
                <option onSelect={() =>handleClickFiltrar(true)} value="1">Hechas</option>
                <option onSelect={()=>handleClickFiltrar(false)} value="2">Sin hacer</option>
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
                    </li>
                    )  
                )
                
                }

                
           
            </ul>

        </>


    )


}