import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TarjetaCurso from "../components/TarjetaCurso";
import type { Curso } from "../interfaces/Curso";
import type { Modulo } from "../interfaces/Modulo";
import { obtenerCursos } from "../services/cursoService";
import { obtenerModulos } from "../services/moduloService";
import SEO from "../components/SEO";

function Invitado() {
    const [cursos, setCursos] = useState<Curso[]>([]);
    const [modulos, setModulos] = useState<Modulo[]>([]);
    const [cursoSeleccionado, setCursoSeleccionado] = useState<Curso | null>(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        Promise.all([obtenerCursos(), obtenerModulos()])
            .then(([datosCursos, datosModulos]) => {
                setCursos(datosCursos);
                setModulos(datosModulos);
            })
            .catch(() => {
                setError("No se pudieron cargar los cursos y módulos.");
            })
            .finally(() => {
                setCargando(false);
            });
    }, []);

    const modulosCurso = modulos.filter(
        modulo => modulo.curso_id === cursoSeleccionado?.id
    );

    return (
        <>
            <SEO
                titulo="Panel del invitado"
                descripcion="Explora los cursos online de EduOnline y consulta sus módulos y contenidos."
            />
            <Navbar />

            <main className="panel">
                <h1>Panel del invitado</h1>

                <p>
                    Explora nuestros cursos y consulta sus contenidos.
                </p>

                {cargando && <p>Cargando cursos...</p>}

                {error && <p className="error" role="alert">{error}</p>}

                {!cargando && !error && (
                    <>
                        <div className="lista-cursos">
                            {cursos.map(curso => (
                                <div className="curso-invitado" key={curso.id}>
                                    <TarjetaCurso curso={curso} />

                                    <button
                                        className="boton"
                                        onClick={() => setCursoSeleccionado(curso)}
                                    >
                                        Ver módulos
                                    </button>
                                </div>
                            ))}
                        </div>

                        {cursos.length === 0 && (
                            <p>No hay cursos disponibles.</p>
                        )}

                        {cursoSeleccionado && (
                            <section className="detalle-modulos">
                                <div className="encabezado-gestion">
                                    <h2>Módulos de {cursoSeleccionado.nombre}</h2>

                                    <button
                                        className="boton-secundario"
                                        onClick={() => setCursoSeleccionado(null)}
                                    >
                                        Cerrar
                                    </button>
                                </div>

                                {modulosCurso.length === 0 ? (
                                    <p>Este curso todavía no tiene módulos.</p>
                                ) : (
                                    modulosCurso.map(modulo => (
                                        <article
                                            className="modulo"
                                            key={modulo.id}
                                        >
                                            <h3>
                                                Módulo {modulo.orden}: {modulo.titulo}
                                            </h3>

                                            <p>{modulo.contenido}</p>
                                        </article>
                                    ))
                                )}
                            </section>
                        )}
                    </>
                )}
            </main>

            <Footer />
        </>
    );
}

export default Invitado;