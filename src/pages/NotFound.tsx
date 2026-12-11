import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function NotFound() {
    return (
        <>
            <Navbar />

            <main className="pagina-404">
                <h1>404</h1>

                <h2>Página no encontrada</h2>

                <p>
                    La página que estás buscando no existe.
                </p>

                <Link to="/" className="boton">
                    Volver al inicio
                </Link>
            </main>

            <Footer />
        </>
    );
}

export default NotFound;