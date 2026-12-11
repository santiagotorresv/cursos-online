import { useState } from "react";
import type { FormEvent } from "react";
import type { Curso } from "../interfaces/Curso";

interface Props {
    curso: Curso | null;
    guardar: (datos: Omit<Curso, "id">) => Promise<void>;
    cancelar: () => void;
}

function FormularioCurso({ curso, guardar, cancelar }: Props) {
    const [nombre, setNombre] = useState(curso?.nombre ?? "");
    const [descripcion, setDescripcion] = useState(curso?.descripcion ?? "");
    const [categoria, setCategoria] = useState(curso?.categoria ?? "");
    const [duracion, setDuracion] = useState(curso?.duracion.toString() ?? "");
    const [imagen, setImagen] = useState(curso?.imagen ?? "");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    const enviar = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        if (
            !nombre.trim() ||
            !descripcion.trim() ||
            !categoria.trim() ||
            !duracion ||
            !imagen.trim()
        ) {
            setError("Todos los campos son obligatorios.");
            return;
        }

        if (nombre.trim().length < 3) {
            setError("El nombre debe tener al menos 3 caracteres.");
            return;
        }

        if (descripcion.trim().length < 10) {
            setError("La descripción debe tener al menos 10 caracteres.");
            return;
        }

        if (!Number.isInteger(Number(duracion)) || Number(duracion) <= 0) {
            setError("La duración debe ser un número entero mayor a cero.");
            return;
        }

        if (!imagen.startsWith("/imagenes/")) {
            setError("Selecciona una imagen válida.");
            return;
        }

        setCargando(true);

        try {
            await guardar({
                nombre: nombre.trim(),
                descripcion: descripcion.trim(),
                categoria: categoria.trim(),
                duracion: Number(duracion),
                imagen
            });
        } catch {
            setError("No se pudo guardar el curso.");
        } finally {
            setCargando(false);
        }
    };

    return (
        <form className="formulario formulario-crud" onSubmit={enviar}>
            <h2>{curso ? "Editar curso" : "Nuevo curso"}</h2>

            <label htmlFor="nombre">Nombre</label>
            <input
                id="nombre"
                value={nombre}
                onChange={e => setNombre(e.target.value)}
                maxLength={100}
                required
            />

            <label htmlFor="descripcion">Descripción</label>
            <textarea
                id="descripcion"
                value={descripcion}
                onChange={e => setDescripcion(e.target.value)}
                rows={4}
                required
            />

            <label htmlFor="categoria">Categoría</label>
            <input
                id="categoria"
                value={categoria}
                onChange={e => setCategoria(e.target.value)}
                maxLength={50}
                required
            />

            <label htmlFor="duracion">Duración en horas</label>
            <input
                id="duracion"
                type="number"
                min={1}
                step={1}
                value={duracion}
                onChange={e => setDuracion(e.target.value)}
                required
            />

            <label htmlFor="imagen">Imagen</label>
            <select
                id="imagen"
                value={imagen}
                onChange={e => setImagen(e.target.value)}
                required
            >
                <option value="">Selecciona una imagen</option>
                <option value="/imagenes/react.png">React</option>
                <option value="/imagenes/javascript.png">JavaScript</option>
                <option value="/imagenes/htmlcss.png">HTML y CSS</option>
                <option value="/imagenes/python.png">Python</option>
                <option value="/imagenes/sql.jpg">Bases de datos</option>
                <option value="/imagenes/diseno.jpg">Diseño UX/UI</option>
            </select>

            {error && <p className="error" role="alert">{error}</p>}

            <div className="acciones-formulario">
                <button
                    type="submit"
                    className="boton"
                    disabled={cargando}
                >
                    {cargando ? "Guardando..." : "Guardar"}
                </button>

                <button
                    type="button"
                    className="boton-secundario"
                    onClick={cancelar}
                    disabled={cargando}
                >
                    Cancelar
                </button>
            </div>
        </form>
    );
}

export default FormularioCurso;