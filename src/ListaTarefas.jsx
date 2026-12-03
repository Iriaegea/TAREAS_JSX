import { useState } from "react";


export default function ListaTarefas({arrayTareas}){
    return (
        <>
           <div className="input-group mb-3">
            <label className="input-group-text" for="inputGroupSelect01">Ordenar por</label>
            <select className="form-control" id="inputGroupSelect01">
                <option selected>Sin hacer</option>
                <option value="1">Hechas</option>
            </select>
            </div>


            <ul>
                {arrayTareas.length === 0 ?
                "Non hai tarefas gardadas" : 
                arrayTareas.map((t) => <li>
                t 
               </li>)}
              
            </ul>
        </>


    )


}