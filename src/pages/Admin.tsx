import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import GestionCursos from "../components/GestionCursos";

function Admin() {
    const [seccion, setSeccion] = useState("cursos");

    return (
        <>
            <Navbar />

            <main className="panel">
                <h1>Panel de administración</h1>

                <p>
                    Administra los cursos, módulos y estudiantes de EduOnline.
                </p>

                <div className="menu-admin">
                    <button
                        className={seccion === "cursos" ? "activo" : ""}
                        onClick={() => setSeccion("cursos")}
                    >
                        Cursos
                    </button>

                    <button
                        className={seccion === "modulos" ? "activo" : ""}
                        onClick={() => setSeccion("modulos")}
                    >
                        Módulos
                    </button>

                    <button
                        className={seccion === "estudiantes" ? "activo" : ""}
                        onClick={() => setSeccion("estudiantes")}
                    >
                        Estudiantes
                    </button>
                </div>

                {seccion === "cursos" && <GestionCursos />}

                {seccion === "modulos" && <h2>Gestión de módulos</h2>}

                {seccion === "estudiantes" && <h2>Gestión de estudiantes</h2>}
            </main>

            <Footer />
        </>
    );
}

export default Admin;