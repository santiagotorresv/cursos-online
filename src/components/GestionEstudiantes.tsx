import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { Estudiante } from "../interfaces/Estudiante";
import type { Curso } from "../interfaces/Curso";
import { obtenerCursos } from "../services/cursoService";
import {
    obtenerEstudiantes,
    crearEstudiante,
    actualizarEstudiante,
    eliminarEstudiante
} from "../services/estudianteService";

function GestionEstudiantes() {
    const [estudiantes, setEstudiantes] = useState<Estudiante[]>([]);
    const [cursos, setCursos] = useState<Curso[]>([]);
    const [id, setId] = useState<number | null>(null);
    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [cursoId, setCursoId] = useState("");
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);

    const cargarDatos = async () => {
        try {
            setEstudiantes(await obtenerEstudiantes());
            setCursos(await obtenerCursos());
        } catch {
            setError("No se pudieron cargar los datos.");
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarDatos();
    }, []);

    const nuevo = () => {
        setId(null);
        setNombre("");
        setCorreo("");
        setCursoId("");
        setMensaje("");
        setError("");
        setMostrarFormulario(true);
    };

    const editar = (estudiante: Estudiante) => {
        setId(estudiante.id);
        setNombre(estudiante.nombre);
        setCorreo(estudiante.correo);
        setCursoId(String(estudiante.curso_id));
        setMensaje("");
        setError("");
        setMostrarFormulario(true);
    };

    const guardar = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setMensaje("");

        if (nombre.trim().length < 3) {
            setError("El nombre debe tener al menos 3 caracteres.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) {
            setError("Introduce un correo electrónico válido.");
            return;
        }

        if (!cursoId) {
            setError("Debes seleccionar un curso.");
            return;
        }

        const datos = {
            nombre: nombre.trim(),
            correo: correo.trim(),
            curso_id: Number(cursoId)
        };

        setGuardando(true);

        try {
            if (id !== null) {
                await actualizarEstudiante({ id, ...datos });
                setMensaje("Estudiante actualizado correctamente.");
            } else {
                await crearEstudiante(datos);
                setMensaje("Estudiante registrado correctamente.");
            }

            setMostrarFormulario(false);
            await cargarDatos();
        } catch {
            setError("No se pudo guardar el estudiante.");
        } finally {
            setGuardando(false);
        }
    };

    const eliminar = async (idEstudiante: number) => {
        if (!window.confirm("¿Deseas eliminar este estudiante?")) {
            return;
        }

        setError("");
        setMensaje("");

        try {
            await eliminarEstudiante(idEstudiante);

            if (id === idEstudiante) {
                setMostrarFormulario(false);
            }

            setMensaje("Estudiante eliminado correctamente.");
            await cargarDatos();
        } catch {
            setError("No se pudo eliminar el estudiante.");
        }
    };

    return (
        <section>
            <div className="encabezado-gestion">
                <h2>Gestión de estudiantes</h2>

                <button className="boton" onClick={nuevo} disabled={guardando}>
                    + Nuevo estudiante
                </button>
            </div>

            {mensaje && <p className="exito" role="status">{mensaje}</p>}
            {error && <p className="error" role="alert">{error}</p>}

            {mostrarFormulario && (
                <form
                    className="formulario formulario-crud"
                    onSubmit={guardar}
                >
                    <h2>
                        {id !== null ? "Editar estudiante" : "Nuevo estudiante"}
                    </h2>

                    <label htmlFor="nombreEstudiante">Nombre completo</label>
                    <input
                        id="nombreEstudiante"
                        value={nombre}
                        onChange={e => setNombre(e.target.value)}
                        maxLength={100}
                        required
                    />

                    <label htmlFor="correoEstudiante">Correo electrónico</label>
                    <input
                        id="correoEstudiante"
                        type="email"
                        value={correo}
                        onChange={e => setCorreo(e.target.value)}
                        maxLength={150}
                        required
                    />

                    <label htmlFor="cursoEstudiante">Curso</label>
                    <select
                        id="cursoEstudiante"
                        value={cursoId}
                        onChange={e => setCursoId(e.target.value)}
                        required
                    >
                        <option value="">Selecciona un curso</option>

                        {cursos.map(curso => (
                            <option key={curso.id} value={curso.id}>
                                {curso.nombre}
                            </option>
                        ))}
                    </select>

                    <div className="acciones-formulario">
                        <button type="submit" className="boton" disabled={guardando}>
                            {guardando ? "Guardando..." : "Guardar"}
                        </button>

                        <button
                            type="button"
                            className="boton-secundario"
                            onClick={() => setMostrarFormulario(false)}
                            disabled={guardando}
                        >
                            Cancelar
                        </button>
                    </div>
                </form>
            )}

            {cargando ? (
                <p>Cargando estudiantes...</p>
            ) : estudiantes.length === 0 ? (
                <p>No hay estudiantes registrados.</p>
            ) : (
                <div className="tabla-contenedor">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nombre</th>
                                <th>Correo electrónico</th>
                                <th>Curso</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>
                            {estudiantes.map(estudiante => (
                                <tr key={estudiante.id}>
                                    <td>{estudiante.id}</td>
                                    <td>{estudiante.nombre}</td>
                                    <td>{estudiante.correo}</td>
                                    <td>
                                        {cursos.find(
                                            curso => curso.id === estudiante.curso_id
                                        )?.nombre}
                                    </td>
                                    <td>
                                        <div className="acciones">
                                            <button
                                                className="boton-editar"
                                                onClick={() => editar(estudiante)}
                                                disabled={guardando}
                                            >
                                                Editar
                                            </button>

                                            <button
                                                className="boton-eliminar"
                                                onClick={() => eliminar(estudiante.id)}
                                                disabled={guardando}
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

export default GestionEstudiantes;