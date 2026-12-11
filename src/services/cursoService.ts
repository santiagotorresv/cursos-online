import api from "./api";
import type { Curso } from "../interfaces/Curso";
import { obtenerToken } from "./authService";

export async function obtenerCursos(): Promise<Curso[]> {
    const response = await api.get(
        "/rest/v1/cursos?select=*&order=id.asc"
    );

    return response.data;
}

export async function crearCurso(curso: Omit<Curso, "id">) {
    const response = await api.post("/rest/v1/cursos", curso, {
        headers: {
            Authorization: `Bearer ${obtenerToken()}`,
            Prefer: "return=representation"
        }
    });

    return response.data;
}

export async function actualizarCurso(curso: Curso) {
    const response = await api.put(
        `/rest/v1/cursos?id=eq.${curso.id}`,
        curso,
        {
            headers: {
                Authorization: `Bearer ${obtenerToken()}`,
                Prefer: "return=representation"
            }
        }
    );

    return response.data;
}

export async function eliminarCurso(id: number) {
    const response = await api.delete(
        `/rest/v1/cursos?id=eq.${id}`,
        {
            headers: {
                Authorization: `Bearer ${obtenerToken()}`,
                Prefer: "return=representation"
            }
        }
    );

    if (response.data.length === 0) {
        throw new Error("No se pudo eliminar el curso.");
    }

    return response.data;
}