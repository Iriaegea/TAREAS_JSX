import { useState } from "react";
import Cabeceira from "./Cabeceira";



export default function AplicacionTareas(){
    return (
        <>
        <Cabeceira></Cabeceira>
        <div>AÑADIR TAREA</div>
        <div>Nombre de la tarea</div>
        <Formulario></Formulario>
        </>
        
        
    )
}