import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Admin from "../pages/Admin";
import Invitado from "../pages/Invitado";
import NotFound from "../pages/NotFound";
import RutaProtegida from "./RutaProtegida";

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/login" element={<Login />} />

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

            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default AppRoutes;