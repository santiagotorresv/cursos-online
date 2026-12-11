import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { iniciarSesion, guardarSesion } from "../services/authService";
import SEO from "../components/SEO";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);
    const navigate = useNavigate();
    const [mostrarPassword, setMostrarPassword] = useState(false);

    const ingresar = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        if (!email.trim() || !password.trim()) {
            setError("Todos los campos son obligatorios.");
            return;
        }

        if (password.length < 6) {
            setError("La contraseña debe tener al menos 6 caracteres.");
            return;
        }

        setCargando(true);

        try {
            const sesion = await iniciarSesion(email.trim(), password);
            const rol = sesion.user.app_metadata.rol;

            if (rol !== "admin" && rol !== "invitado") {
                setError("El usuario no tiene un rol válido.");
                return;
            }

            guardarSesion(sesion);

            if (rol === "admin") {
                navigate("/admin");
            } else {
                navigate("/invitado");
            }
        } catch (error) {
            if (
                axios.isAxiosError(error) &&
                error.response?.data?.error_code === "invalid_credentials"
            ) {
                setError("Correo electrónico o contraseña incorrectos.");
            } else {
                setError("No se pudo iniciar sesión.");
            }
        } finally {
            setCargando(false);
        }
    };

    return (
        <>
            <SEO
                titulo="Iniciar sesión"
                descripcion="Accede a tu cuenta de EduOnline y consulta los cursos disponibles."
            />  
            <Navbar />

            <main className="login">
                <form className="formulario" onSubmit={ingresar}>
                    <h1>Iniciar sesión</h1>

                    <p>Ingresa a tu cuenta de EduOnline.</p>

                    <label htmlFor="email">Correo electrónico</label>

                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="correo@ejemplo.com"
                        autoComplete="username"
                        required
                    />

                <label htmlFor="password">Contraseña</label>

                <div className="campo-password">
                <input
                    id="password"
                    type={mostrarPassword ? "text" : "password"}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Ingresa tu contraseña"
                    autoComplete="current-password"
                    required
                />

                <button
                    type="button"
                    className="ver-password"
                    onClick={() => setMostrarPassword(!mostrarPassword)}
                    aria-label={mostrarPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                >
                    {mostrarPassword ? (
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path d="M3 3l18 18" />
                            <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                            <path d="M9.9 5.2A11 11 0 0 1 12 5c7 0 10 7 10 7a15 15 0 0 1-2 3" />
                            <path d="M6.5 6.5C3.5 8.5 2 12 2 12s3 7 10 7a11 11 0 0 0 5-1.2" />
                        </svg>
                    ) : (
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                            <circle cx="12" cy="12" r="3" />
                        </svg>
                    )}
                </button>
            </div>

                    {error && (
                        <p className="error" role="alert">{error}</p>
                    )}

                    <button
                        type="submit"
                        className="boton"
                        disabled={cargando}
                    >
                        {cargando ? "Ingresando..." : "Ingresar"}
                    </button>
                </form>
            </main>

            <Footer />
        </>
    );
}

export default Login;