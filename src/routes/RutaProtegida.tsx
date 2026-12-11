import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import {
    obtenerToken,
    verificarUsuario,
    eliminarSesion
} from "../services/authService";

interface Props {
    children: ReactNode;
    rol?: "admin" | "invitado";
}

function RutaProtegida({ children, rol }: Props) {
    const [permitido, setPermitido] = useState<boolean | null>(null);

    useEffect(() => {
        const token = obtenerToken();
        let activo = true;

        if (!token) {
            setPermitido(false);
            return;
        }

        setPermitido(null);

        verificarUsuario(token)
            .then(usuario => {
                if (activo) {
                    setPermitido(!rol || usuario.app_metadata.rol === rol);
                }
            })
            .catch(() => {
                if (activo) {
                    eliminarSesion();
                    setPermitido(false);
                }
            });

        return () => {
            activo = false;
        };
    }, [rol]);

    if (permitido === null) {
        return <p className="mensaje-carga">Verificando sesión...</p>;
    }

    if (!permitido) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default RutaProtegida;