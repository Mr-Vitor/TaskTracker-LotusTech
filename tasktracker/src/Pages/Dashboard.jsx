import Header from "../components/Header"
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard () {
    useEffect(() => {
        document.title = "Dashboard";
    }, []);

    const [usuario, setUsuario] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {

        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/Login");
            return;
        }

        try {
            const payload = JSON.parse(atob(token));

            // Verifica validade do token
            if (Date.now() > payload.exp) {
                localStorage.removeItem("token");
                navigate("/Login");
                return;
            }

            const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

            const usuarioLogado = usuarios.find(u => u.id === payload.user_id);

            if (!usuarioLogado) {
                navigate("/Login");
                return;
            }

            setUsuario(usuarioLogado);

        } catch (error) {
            navigate("/Login");
        }

    }, [navigate]);

    if (!usuario) {
        return <p>Carregando...</p>;
    }
    return (
        <>
            <Header active={"Dash"} />
            <h1>Bem vindo {usuario.name}!</h1>        
        </>

    )
}
