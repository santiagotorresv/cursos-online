import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import estadistica1 from "../assets/estadisticas/estadistica1.avif";
import estadistica2 from "../assets/estadisticas/estadistica2.avif";
import estadistica3 from "../assets/estadisticas/estadistica3.avif";

function Estadisticas() {
    return (
        <>
            <SEO
                titulo="Estadísticas"
                descripcion="Panel de estadísticas de EduOnline."
            />

            <Navbar />

            <main className="panel">
                <h1>Estadísticas</h1>

                <div className="estadisticas">
                    <img src={estadistica1} alt="Cuadro estadístico de inversión" />

                    <img src={estadistica2} alt="Gráficos estadísticos de colores" />

                    <img src={estadistica3} alt="Elementos gráficos e infografías" />
                </div>
            </main>

            <Footer />
        </>
    );
}

export default Estadisticas;