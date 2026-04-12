import './Cadastro.css';
import { useState, useEffect } from "react"
import { useNavigate, Link } from "react-router-dom";

export default function Cadastro () {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmarsenha, setConfirmarSenha] = useState("");

    useEffect(() => {
            document.title = "Cadastro";
        }, []);

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!name || !email || !password || !confirmarsenha ) {
           
            alert("Complete o Formulário");
            return;
        };

        if (!email.endsWith("@gmail.com")) {
            
            alert("Email no formato errado, experimente '@gmail.com'");
            return;
        };

        if (password !== confirmarsenha) {
            alert("Senhas não Coincidem");
            return;
        };

        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        
        const usuarioExistente = usuarios.find(u => u.email === email);

        if (usuarioExistente) {
            alert("Email já cadastrado");
            navigate("/sign-up")
        } else {

            const newUser = {
                id: crypto.randomUUID(),
                name: name,
                email: email,
                password: btoa(password),
                created_at: new Date().toISOString()
            };

            usuarios.push(newUser);

            localStorage.setItem("usuarios", JSON.stringify(usuarios));

            handleLogin(newUser.email, newUser.password);
        }
    }
    function handleLogin(email, senha) {
        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        const usuario = usuarios.find(u => u.email === email);

        if (!usuario) {
            alert("Usuário não encontrado");
            return;
        }

        if (usuario.password !== senha) {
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
                <div className="cadastro-div">
                    <div className="form-cadastro">
                        <h1>Cadastro</h1>
                        <div className="formulario-cadastro">
                            <div className="input-container">
                                <input type="text" placeholder=" " id="nome" className="input-field" onChange={(e)=>setName(e.target.value)} value={name} required/>  
                                <label htmlFor="nome" className="input-label">Nome</label> 
                            </div>
                            <div className="input-container">
                                <input type="email" placeholder="" id="email" className="input-field" onChange={(e)=>setEmail(e.target.value)} value={email} required/>
                                <label htmlFor="email" className="input-label">Email</label>
                            </div>
                            <div className="input-container">
                                <input id="senha" type="password" placeholder="" className="input-field" onChange={(e)=>setPassword(e.target.value)} value={password} required/>
                                <label htmlFor="senha" className="input-label">Senha</label>
                            </div>
                            <div className="input-container">
                                <input type="password" placeholder="" id="senhaC" className="input-field" onChange={(e)=>setConfirmarSenha(e.target.value)} value={confirmarsenha} required 
                                onInput={(e) => {
                                    const senhaValue = document.getElementById("senha").value;
                                    e.target.setCustomValidity(
                                    e.target.value !== senhaValue ? "As senhas não combinam" : ""
                                            );
                                        }}/>
                                <label htmlFor="senhaC" className="input-label">Confirmar Senha</label>
                            </div>
                        </div>
                        <button className="button-entrar" type="submit" onClick={handleSubmit}>Cadastrar</button>
                        <div className="link-login">
                            <p>Já possui uma conta?</p>
                            <p><Link to="/sign-in" className='link-word'>Entrar</Link></p>
                        </div>
                    </div>
                </div>
        </>
    )
}
