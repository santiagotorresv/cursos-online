import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";

const preguntas = [
    {
        pregunta: "¿Qué es este sistema y para qué sirve?",
        respuesta: "Este sistema es una plataforma web diseñada para facilitar la consulta, organización y gestión de información, ofreciendo a los usuarios una experiencia sencilla, rápida y accesible."
    },
    {
        pregunta: "¿Necesito registrarme para utilizar el sistema?",
        respuesta: "No necesariamente. Algunas funcionalidades están disponibles para todos los visitantes, mientras que otras requieren iniciar sesión con una cuenta de usuario autorizada."
    },
    {
        pregunta: "¿Cómo puedo acceder a las funcionalidades exclusivas?",
        respuesta: "Debes iniciar sesión utilizando tus credenciales. Una vez autenticado, podrás acceder a las opciones habilitadas según los permisos asignados a tu cuenta."
    },
    {
        pregunta: "¿Puedo utilizar el sistema desde mi celular?",
        respuesta: "Sí. La plataforma cuenta con un diseño responsivo que permite visualizar y utilizar sus funcionalidades desde computadoras, tablets y teléfonos móviles."
    },
    {
        pregunta: "¿Qué hago si tengo problemas para utilizar el sistema?",
        respuesta: "Puedes comunicarte con el administrador mediante el formulario de contacto o los canales de atención habilitados para recibir asistencia."
    }
];

function FAQ() {
    const [abierta, setAbierta] = useState<number | null>(null);

    return (
        <>
            <SEO
                titulo="Preguntas frecuentes"
                descripcion="Resuelve tus dudas sobre EduOnline."
            />

            <Navbar />

            <main className="panel">
                <h1>Preguntas frecuentes</h1>

                <p>Encuentra respuestas a las dudas más comunes.</p>

                <div className="faq">
                    {preguntas.map((item, index) => (
                        <article className="faq-item" key={index}>
                            <button
                                className="faq-pregunta"
                                aria-expanded={abierta === index}
                                onClick={() =>
                                    setAbierta(abierta === index ? null : index)
                                }
                            >
                                {item.pregunta}

                                <span>{abierta === index ? "−" : "+"}</span>
                            </button>

                            {abierta === index && (
                                <p className="faq-respuesta">
                                    {item.respuesta}
                                </p>
                            )}
                        </article>
                    ))}
                </div>
            </main>

            <Footer />
        </>
    );
}

export default FAQ;