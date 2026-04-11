import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {

    const token = localStorage.getItem("token");

    if (!token) {
        return <Navigate to="/sign-in" replace />;
    }

    try {
        const payload = JSON.parse(atob(token));

        // Verifica expiração
        if (Date.now() > payload.exp) {
            localStorage.removeItem("token");
            alert("Sessão expirada!")
            return <Navigate to="/sign-in" replace />;
        }

        return children;

    } catch (error) {
        return <Navigate to="/sign-in" replace />;
    }
}