import { Link } from "react-router-dom";
import logo from "../assets/logo.svg";

function Navbar() {
    return (
        <header className="navbar">
            <Link to="/" className="marca">
                <img src={logo} alt="Logotipo de EduOnline" />
                <span>EduOnline</span>
            </Link>

            <nav>
                <Link to="/">Inicio</Link>
                <a href="/#cursos">Cursos</a>
                <Link to="/login" className="boton">
                    Iniciar sesión
                </Link>
            </nav>
        </header>
    );
}

export default Navbar;