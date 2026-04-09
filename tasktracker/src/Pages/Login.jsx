import { useNavigate } from "react-router-dom";
import { useState } from "react";
import './Login.css'

export default function Login () {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    
    function handleLogin(email, senha) {
        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        const usuario = usuarios.find(u => u.email === email);

        if (!usuario) {
            alert("Usuário não encontrado");
            return;
        }

        if (usuario.password !== btoa(senha)) {
            alert("Senha incorreta");
            return;
        }

        const token = btoa(JSON.stringify({
            user_id: usuario.id,
            exp: Date.now() + 1000 * 60 * 30
        }));

        localStorage.setItem("token", token);

        alert("Login realizado com sucesso!");
        navigate("/");
    }

    return(
        <>
            <div className="login-div">
                <form className="form-login">
                    <h1>Login</h1>
                    <div className="formulario-login">
                        <div className="input-container">
                            <label for="email" className="input-label">Email</label>
                            <input type="email" id="email" placeholder="" className="input-field" onChange={(e) => setEmail(e.target.value)} value={email}/>
                        </div>
                        <div className="input-container">
                            <label for="senha" className="input-label">Senha</label>
                            <input type="password" id="senha" placeholder="" className="input-field" onChange={(e) => setPassword(e.target.value)} value={password}/> 
                        </div>    
                    </div>
                    <button className="button-entrar" onClick={() => handleLogin(email, password)}>Entrar</button>
                </form>
            </div>
        </>
    )
}