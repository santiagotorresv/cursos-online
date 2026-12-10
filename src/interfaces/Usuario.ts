export interface Usuario {
    id: string;
    email: string;
    app_metadata: {
        rol: "admin" | "invitado";
    };
}

export interface Sesion {
    access_token: string;
    refresh_token: string;
    expires_in: number;
    user: Usuario;
}