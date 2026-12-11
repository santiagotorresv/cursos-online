import { useEffect, useState } from "react";
import type { Curso } from "../interfaces/Curso";
import {
    obtenerCursos,
    crearCurso,
    actualizarCurso,
    eliminarCurso
} from "../services/cursoService";
import FormularioCurso from "./FormularioCurso";

function GestionCursos() {
    const [cursos, setCursos] = useState<Curso[]>([]);
    const [cursoEditado, setCursoEditado] = useState<Curso | null>(null);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [cargando, setCargando] = useState(true);
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");

    const cargarCursos = async () => {
        try {
            const datos = await obtenerCursos();
            setCursos(datos);
        } catch {
            setError("No se pudieron cargar los cursos.");
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarCursos();
    }, []);

    const nuevo = () => {
        setCursoEditado(null);
        setMostrarFormulario(true);
        setMensaje("");
        setError("");
    };

    const editar = (curso: Curso) => {
        setCursoEditado(curso);
        setMostrarFormulario(true);
        setMensaje("");
        setError("");
    };

    const guardar = async (datos: Omit<Curso, "id">) => {
        setError("");
        setMensaje("");

        if (cursoEditado) {
            await actualizarCurso({
                id: cursoEditado.id,
                ...datos
            });

            setMensaje("Curso actualizado correctamente.");
        } else {
            await crearCurso(datos);
            setMensaje("Curso creado correctamente.");
        }

        setMostrarFormulario(false);
        setCursoEditado(null);
        await cargarCursos();
    };

    const eliminar = async (id: number) => {
        const confirmado = window.confirm(
            "¿Deseas eliminar este curso y sus módulos y estudiantes asociados?"
        );

        if (!confirmado) {
            return;
        }

        setError("");
        setMensaje("");

        try {
            await eliminarCurso(id);
            setMensaje("Curso eliminado correctamente.");

            if (cursoEditado?.id === id) {
                setMostrarFormulario(false);
                setCursoEditado(null);
            }

            await cargarCursos();
        } catch {
            setError("No se pudo eliminar el curso.");
        }
    };

    return (
        <section>
            <div className="encabezado-gestion">
                <h2>Gestión de cursos</h2>

                <button className="boton" onClick={nuevo}>
                    + Nuevo curso
                </button>
            </div>

            {mensaje && (
                <p className="exito" role="status">{mensaje}</p>
            )}

            {error && (
                <p className="error" role="alert">{error}</p>
            )}

            {mostrarFormulario && (
                <FormularioCurso
                    key={cursoEditado?.id ?? "nuevo"}
                    curso={cursoEditado}
                    guardar={guardar}
                    cancelar={() => setMostrarFormulario(false)}
                />
            )}

            {cargando ? (
                <p>Cargando cursos...</p>
            ) : cursos.length === 0 ? (
                <p>No hay cursos registrados.</p>
            ) : (
                <div className="tabla-contenedor">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nombre</th>
                                <th>Categoría</th>
                                <th>Duración</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>
                            {cursos.map(curso => (
                                <tr key={curso.id}>
                                    <td>{curso.id}</td>
                                    <td>{curso.nombre}</td>
                                    <td>{curso.categoria}</td>
                                    <td>{curso.duracion} horas</td>

                                    <td>
                                        <div className="acciones">
                                            <button
                                                className="boton-editar"
                                                onClick={() => editar(curso)}
                                            >
                                                Editar
                                            </button>

                                            <button
                                                className="boton-eliminar"
                                                onClick={() => eliminar(curso.id)}
                                            >
                                                Eliminar
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}

export default GestionCursos;