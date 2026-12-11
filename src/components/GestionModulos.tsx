import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { Modulo } from "../interfaces/Modulo";
import type { Curso } from "../interfaces/Curso";
import { obtenerCursos } from "../services/cursoService";
import {
    obtenerModulos,
    crearModulo,
    actualizarModulo,
    eliminarModulo
} from "../services/moduloService";

function GestionModulos() {
    const [modulos, setModulos] = useState<Modulo[]>([]);
    const [cursos, setCursos] = useState<Curso[]>([]);
    const [id, setId] = useState<number | null>(null);
    const [cursoId, setCursoId] = useState("");
    const [titulo, setTitulo] = useState("");
    const [contenido, setContenido] = useState("");
    const [orden, setOrden] = useState("");
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);

    const cargarDatos = async () => {
        try {
            setModulos(await obtenerModulos());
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
        setCursoId("");
        setTitulo("");
        setContenido("");
        setOrden("");
        setMensaje("");
        setError("");
        setMostrarFormulario(true);
    };

    const editar = (modulo: Modulo) => {
        setId(modulo.id);
        setCursoId(String(modulo.curso_id));
        setTitulo(modulo.titulo);
        setContenido(modulo.contenido);
        setOrden(String(modulo.orden));
        setMensaje("");
        setError("");
        setMostrarFormulario(true);
    };

    const guardar = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setMensaje("");

        if (
            !cursoId ||
            titulo.trim().length < 3 ||
            contenido.trim().length < 10 ||
            !Number.isInteger(Number(orden)) ||
            Number(orden) <= 0
        ) {
            setError("Completa correctamente todos los campos.");
            return;
        }

        const datos = {
            curso_id: Number(cursoId),
            titulo: titulo.trim(),
            contenido: contenido.trim(),
            orden: Number(orden)
        };

        setGuardando(true);

        try {
            if (id !== null) {
                await actualizarModulo({ id, ...datos });
                setMensaje("Módulo actualizado correctamente.");
            } else {
                await crearModulo(datos);
                setMensaje("Módulo creado correctamente.");
            }

            setMostrarFormulario(false);
            await cargarDatos();
        } catch {
            setError("No se pudo guardar el módulo.");
        } finally {
            setGuardando(false);
        }
    };

    const eliminar = async (idModulo: number) => {
        if (!window.confirm("¿Deseas eliminar este módulo?")) {
            return;
        }

        setError("");
        setMensaje("");

        try {
            await eliminarModulo(idModulo);

            if (id === idModulo) {
                setMostrarFormulario(false);
            }

            setMensaje("Módulo eliminado correctamente.");
            await cargarDatos();
        } catch {
            setError("No se pudo eliminar el módulo.");
        }
    };

    return (
        <section>
            <div className="encabezado-gestion">
                <h2>Gestión de módulos</h2>

                <button className="boton" onClick={nuevo} disabled={guardando}>
                    + Nuevo módulo
                </button>
            </div>

            {mensaje && <p className="exito" role="status">{mensaje}</p>}
            {error && <p className="error" role="alert">{error}</p>}

            {mostrarFormulario && (
                <form
                    className="formulario formulario-crud"
                    onSubmit={guardar}
                >
                    <h2>{id !== null ? "Editar módulo" : "Nuevo módulo"}</h2>

                    <label htmlFor="cursoModulo">Curso</label>
                    <select
                        id="cursoModulo"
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

                    <label htmlFor="titulo">Título</label>
                    <input
                        id="titulo"
                        value={titulo}
                        onChange={e => setTitulo(e.target.value)}
                        maxLength={100}
                        required
                    />

                    <label htmlFor="contenido">Contenido</label>
                    <textarea
                        id="contenido"
                        value={contenido}
                        onChange={e => setContenido(e.target.value)}
                        rows={4}
                        required
                    />

                    <label htmlFor="orden">Número de módulo</label>
                    <input
                        id="orden"
                        type="number"
                        min={1}
                        step={1}
                        value={orden}
                        onChange={e => setOrden(e.target.value)}
                        required
                    />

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
                <p>Cargando módulos...</p>
            ) : modulos.length === 0 ? (
                <p>No hay módulos registrados.</p>
            ) : (
                <div className="tabla-contenedor">
                    <table>
                        <thead>
                            <tr>
                                <th>Curso</th>
                                <th>Título</th>
                                <th>Contenido</th>
                                <th>Orden</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>
                            {modulos.map(modulo => (
                                <tr key={modulo.id}>
                                    <td>
                                        {cursos.find(
                                            curso => curso.id === modulo.curso_id
                                        )?.nombre}
                                    </td>
                                    <td>{modulo.titulo}</td>
                                    <td>{modulo.contenido}</td>
                                    <td>{modulo.orden}</td>
                                    <td>
                                        <div className="acciones">
                                            <button
                                                className="boton-editar"
                                                onClick={() => editar(modulo)}
                                                disabled={guardando}
                                            >
                                                Editar
                                            </button>

                                            <button
                                                className="boton-eliminar"
                                                onClick={() => eliminar(modulo.id)}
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

export default GestionModulos;