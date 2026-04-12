import { useNavigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import './Login.css'

export default function Login () {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

        useEffect(() => {
            document.title = "Login";
        }, []);
    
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
            exp: Date.now() + 1000 * 60 * 60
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
                            <input type="email" id="email" placeholder="" className="input-field" onChange={(e) => setEmail(e.target.value)} value={email}/>
                            <label for="email" className="input-label">Email</label>
                        </div>
                        <div className="input-container">
                            <input type="password" id="senha" placeholder="" className="input-field" onChange={(e) => setPassword(e.target.value)} value={password}/> 
                            <label for="senha" className="input-label">Senha</label>
                        </div>    
                    </div>
                    <button className="button-entrar" onClick={() => handleLogin(email, password)}>Entrar</button>
                    <div className="link-cadastro">
                        <p>Ainda não tem uma conta?</p>
                        <p><Link to="/sign-up" className="link-word">Cadastre-se</Link></p>
                    </div>
                </form> 
            </div>
        </>
    )
}