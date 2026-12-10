import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ListaCursos from "../components/ListaCursos";

function Invitado() {
    return (
        <>
            <Navbar />

            <main className="panel">
                <h1>Panel del invitado</h1>

                <p>Explora los cursos disponibles en EduOnline.</p>

                <ListaCursos />
            </main>

            <Footer />
        </>
    );
}

export default Invitado;