import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.svg";
import {
    obtenerToken,
    obtenerUsuario,
    cerrarSesion
} from "../services/authService";

function Navbar() {
    const navigate = useNavigate();
    const token = obtenerToken();
    const usuario = obtenerUsuario();

    const salir = async () => {
        try {
            await cerrarSesion();
        } catch {
            console.error("No se pudo cerrar la sesión en Supabase.");
        } finally {
            navigate("/login", { replace: true });
        }
    };

    return (
        <header className="navbar">
            <Link to="/" className="marca">
                <img src={logo} alt="Logotipo de EduOnline" />
                <span>EduOnline</span>
            </Link>

            <nav>
                <Link to="/">Inicio</Link>

                <a href="/#cursos">Cursos</a>

                <Link to="/faq">FAQ</Link>

                {token && usuario ? (
                    <>
                        <Link to="/estadisticas">Estadísticas</Link>
                        
                        <Link to={
                            usuario.app_metadata.rol === "admin"
                                ? "/admin"
                                : "/invitado"
                        }>
                            Mi panel
                        </Link>

                        <span className="rol-usuario">
                            {usuario.app_metadata.rol === "admin"
                                ? "Administrador"
                                : "Invitado"}
                        </span>

                        <button
                            type="button"
                            className="boton"
                            onClick={salir}
                        >
                            Cerrar sesión
                        </button>
                    </>
                ) : (
                    <Link to="/login" className="boton">
                        Iniciar sesión
                    </Link>
                )}
            </nav>
        </header>
    );
}

export default Navbar;