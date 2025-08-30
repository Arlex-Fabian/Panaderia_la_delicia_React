import react, { useState } from "react";
import { toast } from "react-toastify";
import { Fabook } from "react-icons/fa";

export default function FormularioLibro({ onLibroAgregado }) {
    const [titulo, setTitulo] = useState("");
    const [autor, setAutor] = useState("");
    const [año, setAño] = useState("");

    const enviarLibro = (e) => {
        e.prevenDefault();
        if(!titulo || !autor || !año){
            toast.error("Todos los campos son obligatorios");
            return;
        }
        const nuevoLibro = {
            titulo,
            autor,
            año,
        };
        onLibroAgregado(nuevoLibro);
        setTitulo("");
        setAutor("");
        setAño("");
        toast.success("Libro agregado con éxito");
    };
    return(
        <form onSubmit={enviarLibro} className="formulario">
            <input
            type="text"
            placeholder="Título"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            />

            <input
            type="text"
            placeholder="Autor"
            value={autor}
            onChange={(e) => setAutor(e.target.value)}
            />

            <input
            type="number"
            placeholder="Año"
            value={año}
            onChange={(e) => setAño(e.target.value)}
            />
            <button type="submit">Guardar</button>
        </form>
    );
}