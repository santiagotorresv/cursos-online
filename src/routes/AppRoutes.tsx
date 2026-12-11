import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Admin from "../pages/Admin";
import Invitado from "../pages/Invitado";
import NotFound from "../pages/NotFound";
import RutaProtegida from "./RutaProtegida";
import FAQ from "../pages/FAQ";
import Estadisticas from "../pages/Estadisticas";

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/login" element={<Login />} />
            
            <Route path="/faq" element={<FAQ />} />

            <Route path="/admin" element={
                <RutaProtegida key="admin" rol="admin">
                    <Admin />
                </RutaProtegida>
            } />

            <Route path="/invitado" element={
                <RutaProtegida key="invitado" rol="invitado">
                    <Invitado />
                </RutaProtegida>
            } />
            
            <Route path="/estadisticas" element={
                <RutaProtegida key="estadisticas">
                    <Estadisticas />
                </RutaProtegida>
            } />

            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default AppRoutes;