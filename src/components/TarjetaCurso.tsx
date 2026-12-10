import type { Curso } from "../interfaces/Curso";

interface Props {
    curso: Curso;
}

function TarjetaCurso({ curso }: Props) {
    return (
        <article className="tarjeta-curso">
            <img
                src={curso.imagen}
                alt={curso.nombre}
            />

            <div className="contenido-curso">
                <span className="categoria">
                    {curso.categoria}
                </span>

                <h3>{curso.nombre}</h3>

                <p>{curso.descripcion}</p>

                <p>
                    <strong>Duración:</strong> {curso.duracion} horas
                </p>
            </div>
        </article>
    );
}

export default TarjetaCurso;