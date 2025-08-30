import React, { useState } from 'react';
import FormularioLibro from "./components/FormularioLibro";
import ListaLibros from "./components/ListaLibros";
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import './App.css';
import { v4 as uuidv4 } from "uuid";


function App() {
  const [libros, setLibros] = useState([]);
  const agregarLibro = (libro) => {
    setLibros([{ id: uuidv4(), ...libro }, ...libros]);
  };
  const eliminarLibro = (index) => {
    const nuevaLista = [...libros];
    nuevaLista.splice(index, 1);
    setLibros(nuevaLista);
  }

  return (
    <div className="App">
      <h1>Biblioteca React</h1>
      <FormularioLibro onLibroAgregado={agregarLibro}/>
      <ListaLibros libros={libros} onEliminar={eliminarLibro}/>
      <ToastContainer position="top-right" autoClose={3000}/>
    </div>
  );
}

export default App;
