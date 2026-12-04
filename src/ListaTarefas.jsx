import { useState } from "react";


export default function ListaTarefas({arrayTareas, setArrayTareas}){

    function handleClick(t){
        const nuevoArray = [...arrayTareas]

        nuevoArray.map((tar) => {
    
          if (tar.nombre === t.nombre) {
            tar.estado = !t.estado
           }
          
        }
        )
        setArrayTareas(nuevoArray)
        
    }
    


    return (
        <>
           <div className="input-group mb-3">
            <label className="input-group-text" htmlFor="inputGroupSelect01">Ordenar por</label>
            <select className="form-control" id="inputGroupSelect01">
                <select >Sin hacer</select>
                <option value="1">Hechas</option>
            </select>
            </div>

            <ul className="list-group">

                {arrayTareas.length === 0 ? 
                    "Non hay tarefas"
                :
                arrayTareas.map((t, index) => (
                     <li key={index} className="list-group-item">
                        <div className="form-field">
                            {t.estado && <input onChange={() => handleClick(t)} type="checkbox" value="" id="firstCheckboxStretched"  className="check" checked/>}
                            {!t.estado && <input onChange={() => handleClick(t)} type="checkbox" value="" id= "checkDisabled" className="check"/>}
                        
                        <label className="stretched-link" htmlFor="firstCheckboxStretched">{t.nombre}</label>
                        </div>
                    </li>
                    )  
                )
                
                }

                
           
            </ul>

        </>


    )


}