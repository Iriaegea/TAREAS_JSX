import { useState } from "react";


export default function Formulario(){

    return (
        <>
        <nav className ="navbar bg-1 fg-2">
        <div className="container-fluid">
            <form className="d-flex" role="search">
            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
            <button className="btn-outline theme-success" type="submit">Search</button>
            </form>
        </div>
        </nav>
        </>
    )
}