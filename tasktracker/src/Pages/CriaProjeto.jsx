import Header from "../components/Header"
import { useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";

import "./CriaProjeto.css"

export default function CriaProjeto () {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [shared, setShared] = useState(false);
    const [deadline, setDeadline] = useState("");

    const textareaRef = useRef(null);

    useEffect(() => {
            document.title = "Criar Projeto";
        }, []);

    function handleTextarea (e){
        setDescription(e.target.value);

        const ta = textareaRef.current;
        ta.style.height = "auto";
        ta.style.height = ta.scrollHeight + "px";

    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name) {
           
            alert("Complete o Formulário");
            return;
        };

        if (deadline && new Date(deadline) < new Date()) {

            alert("Data inserida inválida");
            return;

        };

        const projetos = JSON.parse(localStorage.getItem("projetos")) || [];

        const token = localStorage.getItem("token");
        const payload = JSON.parse(atob(token));
        
        const newProject = {
                id: crypto.randomUUID(),
                user_id: payload.user_id,
                name: name,
                description: description,
                shared: shared,
                deadline: deadline ? new Date (deadline).toISOString() : null,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            };
        projetos.push(newProject);

        localStorage.setItem("projetos", JSON.stringify(projetos));

        navigate("/projects")
    }
    return(
        <>
            <Header active={"Project"}/>
            <div className="adicionando">
                <div className="form">
                    <div className="input-container">
                        <input 
                            id="name" type="text" name="name"
                            placeholder="" className="input-field" value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <label for="name" className="input-label">Nome do projeto:</label>
                    </div>
                    
                    <div className="input-container">
                        <textarea 
                            id="desc" name="desc"
                            placeholder="" className="input-field" value={description}
                            ref={textareaRef} onChange={handleTextarea}
                        />
                        <label for="desc" className="input-label">Descrição:</label>
                    </div>
                    <div className="last-box">
                        <div className="input-container">
                            <label for="prazo" id="prazo-label">Data limite:</label>
                            <input
                                id="prazo" type="date" name="deadline"
                                placeholder="" className="input-field" value={deadline}
                                onChange={(e) => setDeadline(e.target.value)}
                            />
                        
                        </div>
                        <div className="switch-container">
                                <label htmlFor="share" className="switch-label">
                                    Compartilhar projeto?
                                </label>

                                <label className="switch">
                                    <input
                                        id="share" type="checkbox" checked={shared}
                                        onChange={(e) => setShared(e.target.checked)}
                                    />
                                    <span className="slider"></span>
                                </label>
                        </div>
                    </div>

                    

                    <button 
                        className="cadastro-button"
                        onClick={handleSubmit}
                    >
                        Cadastrar
                    </button>
                </div>
            </div>
        </>
    )
}