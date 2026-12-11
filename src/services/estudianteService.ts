import api from "./api";
import type { Estudiante } from "../interfaces/Estudiante";
import { obtenerToken } from "./authService";

export async function obtenerEstudiantes(): Promise<Estudiante[]> {
    const response = await api.get(
        "/rest/v1/estudiantes?select=*&order=id.asc",
        {
            headers: {
                Authorization: `Bearer ${obtenerToken()}`
            }
        }
    );

    return response.data;
}

export async function crearEstudiante(estudiante: Omit<Estudiante, "id">) {
    await api.post("/rest/v1/estudiantes", estudiante, {
        headers: {
            Authorization: `Bearer ${obtenerToken()}`
        }
    });
}

export async function actualizarEstudiante(estudiante: Estudiante) {
    await api.put(
        `/rest/v1/estudiantes?id=eq.${estudiante.id}`,
        estudiante,
        {
            headers: {
                Authorization: `Bearer ${obtenerToken()}`
            }
        }
    );
}

export async function eliminarEstudiante(id: number) {
    const response = await api.delete(
        `/rest/v1/estudiantes?id=eq.${id}`,
        {
            headers: {
                Authorization: `Bearer ${obtenerToken()}`,
                Prefer: "return=representation"
            }
        }
    );

    if (response.data.length === 0) {
        throw new Error("No se pudo eliminar el estudiante.");
    }
}