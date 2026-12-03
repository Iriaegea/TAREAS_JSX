import { useState } from "react";


export default function Formulario({arrayTareas, setArrayTareas, texto, setTexto}){

    return (
        <>
        <nav className ="navbar bg-1 fg-2">
        <div className="container-fluid">
            <form className="d-flex" role="search" onSubmit={ (evento) =>{
                evento.preventDefault()
                if (texto.trim().length > 0  ){
                    setArrayTareas([...arrayTareas, texto])
                }                
            }}>
            <input className="form-control me-2" type="search" placeholder="Escribe la tarea" aria-label="Search" onChange={(evento) => setTexto(evento.target.value)}/>
            <button className="btn-outline theme-success" type="submit">Engadir</button>
            </form>
        </div>
        </nav>
        </>
    )
}