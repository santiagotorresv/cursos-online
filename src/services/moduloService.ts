import api from "./api";
import type { Modulo } from "../interfaces/Modulo";
import { obtenerToken } from "./authService";

export async function obtenerModulos(): Promise<Modulo[]> {
    const response = await api.get(
        "/rest/v1/modulos?select=*&order=orden.asc",
        {
            headers: {
                Authorization: `Bearer ${obtenerToken()}`
            }
        }
    );

    return response.data;
}

export async function crearModulo(modulo: Omit<Modulo, "id">) {
    await api.post("/rest/v1/modulos", modulo, {
        headers: {
            Authorization: `Bearer ${obtenerToken()}`
        }
    });
}

export async function actualizarModulo(modulo: Modulo) {
    await api.put(
        `/rest/v1/modulos?id=eq.${modulo.id}`,
        modulo,
        {
            headers: {
                Authorization: `Bearer ${obtenerToken()}`
            }
        }
    );
}

export async function eliminarModulo(id: number) {
    const response = await api.delete(
        `/rest/v1/modulos?id=eq.${id}`,
        {
            headers: {
                Authorization: `Bearer ${obtenerToken()}`,
                Prefer: "return=representation"
            }
        }
    );

    if (response.data.length === 0) {
        throw new Error("No se pudo eliminar el módulo.");
    }
}