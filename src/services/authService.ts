import api from "./api";
import type { Sesion, Usuario } from "../interfaces/Usuario";

export async function iniciarSesion(
    email: string,
    password: string
): Promise<Sesion> {
    const response = await api.post(
        "/auth/v1/token?grant_type=password",
        {
            email,
            password
        }
    );

    return response.data;
}

export async function verificarUsuario(token: string): Promise<Usuario> {
    const response = await api.get("/auth/v1/user", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
}

export function guardarSesion(sesion: Sesion) {
    localStorage.setItem("token", sesion.access_token);
    localStorage.setItem("usuario", JSON.stringify(sesion.user));
}

export function obtenerToken() {
    return localStorage.getItem("token");
}

export function obtenerUsuario(): Usuario | null {
    const usuario = localStorage.getItem("usuario");

    if (!usuario) {
        return null;
    }

    try {
        return JSON.parse(usuario);
    } catch {
        eliminarSesion();
        return null;
    }
}
export function eliminarSesion() {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
}
export async function cerrarSesion() {
    const token = obtenerToken();

    try {
        if (token) {
            await api.post("/auth/v1/logout", null, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
        }
    } finally {
        eliminarSesion();
    }
}