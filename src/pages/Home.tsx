import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ListaCursos from "../components/ListaCursos";
import SEO from "../components/SEO";

function Home() {
    return (
        <>
            <SEO
                titulo="Plataforma de cursos online"
                descripcion="Aprende programación, desarrollo web, bases de datos y diseño UX/UI con los cursos online de EduOnline."
            />
            
            <Navbar />

            <main>
                <section className="hero">
                    <h1>Aprende a tu propio ritmo</h1>

                    <p>
                        Desarrolla nuevas habilidades y amplía tus
                        conocimientos con nuestros cursos online.
                    </p>

                    <a href="#cursos" className="boton">
                        Explorar cursos
                    </a>
                </section>

                <section id="cursos" className="seccion">
                    <h2>Cursos disponibles</h2>

                    <p>
                        Explora nuestra oferta de cursos y encuentra
                        el que mejor se adapte a tus intereses.
                    </p>

                    <ListaCursos />
                </section>

                <section className="nosotros">
                    <h2>Sobre nosotros</h2>

                    <p>
                        EduOnline es una plataforma educativa que
                        facilita el aprendizaje mediante cursos online.
                    </p>

                    <div className="beneficios">
                        <article>
                            <h3>Aprendizaje flexible</h3>
                            <p>Estudia a tu propio ritmo desde cualquier lugar.</p>
                        </article>

                        <article>
                            <h3>Contenido organizado</h3>
                            <p>Accede a cursos estructurados en diferentes módulos.</p>
                        </article>

                        <article>
                            <h3>Formación tecnológica</h3>
                            <p>Desarrolla conocimientos en programación, diseño y tecnología.</p>
                        </article>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}

export default Home;