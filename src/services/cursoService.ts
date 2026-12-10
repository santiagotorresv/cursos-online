import api from "./api";
import type { Curso } from "../interfaces/Curso";

export async function obtenerCursos(): Promise<Curso[]> {
    const response = await api.get("/rest/v1/cursos?select=*&order=id.asc");
    return response.data;
}