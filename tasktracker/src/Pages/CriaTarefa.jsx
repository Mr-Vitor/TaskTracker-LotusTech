import Header from "../components/Header"
import { useNavigate, useParams } from "react-router-dom";
import { useState, useRef } from "react";
import "./CriaTarefa.css"

export default function CriaTarefa () {
    const navigate = useNavigate();
    const [title, setTitle] = useState("");
    const { id } = useParams();
    const [desc, setDesc] = useState("");
    const [status, setStatus] = useState("pending");
    const [priority, setPriority] = useState("low");
    const [limit, setLimit] = useState("")

    const textareaRef = useRef(null);

    function handleTextarea (e){
        setDesc(e.target.value);

        const ta = textareaRef.current;
        ta.style.height = "auto";
        ta.style.height = ta.scrollHeight + "px";

    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title){
            alert("Complete o Formlário")
            return;
        };

        const tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
        const newTask = {
                id: crypto.randomUUID(),
                project_id: id,
                title: title,
                description: desc,
                status: status,
                priority: priority,
                due_date: limit ? new Date(limit).toISOString() : null,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            };
        tarefas.push(newTask);

        localStorage.setItem("tarefas", JSON.stringify(tarefas));

        if (!id) {
            alert("Projeto inválido");
            return;
        }else{
            navigate(`/projects/${id}`, { replace: true})
        }
        
    }

    return(
        <>
        <Header active={"Project"}/>
            <div className="adicionando">
                <div className="form">
                    <div className="input-container">
                        <input 
                            id="title" type="text" name="title"
                            placeholder="" className="input-field" value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                        <label for="name" className="input-label">Título da tarefa:</label>
                    </div>
                    
                    <div className="input-container">
                        <textarea 
                            id="desc" name="desc"
                            placeholder="" className="input-field" value={desc}
                            ref={textareaRef} onChange={handleTextarea}
                        />
                        <label for="desc" className="input-label">Descrição:</label>
                    </div>
                    <div className="selects">
                        <div className="input-container">
                            <label for="status" className="select-label">Status da tarefa:</label>
                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className="select-status"
                            >
                                <option value="pending">Pendente</option>
                                <option value="in_progress">Em andamento</option>
                                <option value="done">Concluído</option>
                            </select>
                        </div>
                        <div className="input-container">
                            <label for="priority" className="select-label">Prioridade da tarefa:</label>
                            <select
                                name="priority"
                                value={priority}
                                onChange={(e) => setPriority(e.target.value)}
                                className="select-priority"
                            >
                                <option value="low">Baixo</option>
                                <option value="medium">Médio</option>
                                <option value="high">Alto</option>
                            </select>
                        </div>
                    </div>
                    <div className="input-container">
                            <label for="prazo" id="prazo-label">Data limite:</label>
                            <input
                                id="prazo-input" type="date" name="prazo"
                                placeholder="" className="input-field" value={limit}
                                onChange={(e) => setLimit(e.target.value)}
                            />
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