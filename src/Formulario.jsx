import { useState } from "react";


export default function Formulario({arrayTarefas, setTexto}){

    return (
        <>
        <nav className ="navbar bg-1 fg-2">
        <div className="container-fluid">
            <form className="d-flex" role="search">
            <input className="form-control me-2" type="search" placeholder="Escribe la tarea" aria-label="Search" onChange={(evento) => setTexto(evento.target.value)}/>
            <button className="btn-outline theme-success" type="submit" onClick={}>Engadir</button>
            </form>
        </div>
        </nav>
        </>
    )
}