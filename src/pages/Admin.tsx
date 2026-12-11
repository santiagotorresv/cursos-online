import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import GestionCursos from "../components/GestionCursos";
import GestionModulos from "../components/GestionModulos";
import GestionEstudiantes from "../components/GestionEstudiantes";
import SEO from "../components/SEO";

function Admin() {
    const [seccion, setSeccion] = useState("cursos");

    return (
        <>  
            <SEO
                titulo="Panel de administración"
                descripcion="Gestiona los cursos, módulos y estudiantes de EduOnline."
            />  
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

                {seccion === "modulos" && <GestionModulos />}

                {seccion === "estudiantes" && <GestionEstudiantes />}
            </main>

            <Footer />
        </>
    );
}

export default Admin;