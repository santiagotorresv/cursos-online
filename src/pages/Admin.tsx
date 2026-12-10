import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Admin() {
    return (
        <>
            <Navbar />

            <main className="panel">
                <h1>Panel de administración</h1>

                <p>
                    Administra los cursos, módulos y estudiantes
                    de EduOnline.
                </p>
            </main>

            <Footer />
        </>
    );
}

export default Admin;