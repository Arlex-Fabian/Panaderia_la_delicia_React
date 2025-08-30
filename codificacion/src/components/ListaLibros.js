import React from "react";
import { FaTrash } from "react-icons/fa";

export default function ListaLibros({ Libros, onEliminar }){

<div className="Lista">
    <h2>Lista de Libros</h2>
    {Libros.length === 0 ? (
        <p>No hay libros registrados</p>
    ) : (
        Libros.map((Libro, index) => (
            <div key={index} className="card">
                <h3> {Libro.titulo}</h3>
                <p><b>Autor:</b> {Libro.autor} </p>
                <p><b>Año:</b> {Libro.año} </p>
                <button onClick={() => onEliminar}>
                    <FaTrash/> Eliminar
                </button>
             </div>   
            ))
        )}
      </div>  
}