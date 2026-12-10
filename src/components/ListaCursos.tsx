import { useEffect, useState } from "react";
import type { Curso } from "../interfaces/Curso";
import { obtenerCursos } from "../services/cursoService";
import TarjetaCurso from "./TarjetaCurso";

function ListaCursos() {
    const [cursos, setCursos] = useState<Curso[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        obtenerCursos()
            .then(datos => {
                setCursos(datos);
            })
            .catch(() => {
                setError("No se pudieron cargar los cursos.");
            })
            .finally(() => {
                setCargando(false);
            });
    }, []);

    if (cargando) {
        return <p>Cargando cursos...</p>;
    }

    if (error) {
        return <p className="error" role="alert">{error}</p>;
    }

    if (cursos.length === 0) {
        return <p>No hay cursos disponibles.</p>;
    }

    return (
        <div className="lista-cursos">
            {cursos.map(curso => (
                <TarjetaCurso
                    key={curso.id}
                    curso={curso}
                />
            ))}
        </div>
    );
}

export default ListaCursos;