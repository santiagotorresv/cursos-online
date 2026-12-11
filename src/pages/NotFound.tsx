import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";

function NotFound() {
    return (
        <>
            <SEO
                titulo="Página no encontrada"
                descripcion="La página que buscas no está disponible en EduOnline."
            />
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