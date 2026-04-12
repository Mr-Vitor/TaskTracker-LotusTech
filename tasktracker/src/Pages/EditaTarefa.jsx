import Header from "../components/Header"
import { useState, useEffect, useRef } from "react"
import { useNavigate, useParams } from "react-router-dom"
import "./CriaTarefa.css"

export default function EditaTarefa () {

    const { id } = useParams();
    const navigate = useNavigate();
    const textareaRef = useRef(null);

    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    const [status, setStatus] = useState("pending");
    const [priority, setPriority] = useState("low");
    const [limit, setLimit] = useState("")
    const [projects, setProjects] = useState([]);
    const [projectId, setProjectId] = useState("");

    useEffect(() => {
        document.title = "Editar Tarefa";
    }, []);

    useEffect(() => {
        const storedProjects = JSON.parse(localStorage.getItem("projetos")) || [];
        setProjects(storedProjects);

        if (storedProjects.length > 0) {
            setProjectId(storedProjects[0].id);
        }
    }, []);

        function handleTextarea (e){
        setDesc(e.target.value);

        const ta = textareaRef.current;
        ta.style.height = "auto";
        ta.style.height = ta.scrollHeight + "px";

    };

    useEffect(() => {
        const task_list = JSON.parse(localStorage.getItem("tarefas")) || [];
        const tarefa = task_list.find(t => t.id === id);

        if(!tarefa) {
            navigate("/tasks");
            return;
        }

        setTitle(tarefa.title);
        setDesc(tarefa.description);
        setStatus(tarefa.status);
        setPriority(tarefa.priority);
        setLimit(
            tarefa.due_date 
                ? new Date(tarefa.due_date).toISOString().split("T")[0] 
                : ""
        );
        setProjectId(tarefa.projectId)
    }, [id, navigate]);

    const handleUpdateTask = (e) => {
        e.preventDefault();

        if (!title){
            alert("Nome inválido!")
            return;
        };

        const task_list = JSON.parse(localStorage.getItem("tarefas")) || [];

        const updatedTask = task_list.map(t => {
            if (t.id === id){
                return {
                    ...t,
                    title: title,
                    projectId: projectId,
                    description: desc,
                    status: status,
                    priority: priority,
                    due_date: limit ? new Date(limit).toISOString() : null,
                    updated_at: new Date().toISOString()
                };
            }
            return t;
        });

        localStorage.setItem("tarefas", JSON.stringify(updatedTask));

        navigate("/tasks");

    }

    return(
        <>
        <Header active={"Task"}/>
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
                    <div id="bottom-container-create-task-card">
                        <div>
                            <label for="prazo" className="select-label">Data limite:</label>
                            <input
                                id="prazo-input" type="date" name="prazo"
                                placeholder="" className="input-field" value={limit}
                                onChange={(e) => setLimit(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="select-label">Projeto:</label>
                            <select
                                value={projectId}
                                onChange={(e) => setProjectId(e.target.value)}
                                className="select-project" required
                            >
                                {projects.length === 0 ? (
                                    <option value={""}>Nenhum projeto encontrado</option>
                                ) : (
                                    projects.map(project => (
                                        <option key={project.id} value={project.id}>
                                            {project.name}
                                        </option>
                                    ))
                                )}
                            </select>
                        </div>    
                    </div>
                    <button 
                        className="cadastro-button"
                        onClick={handleUpdateTask}
                    >
                        Salvar
                    </button>
                </div>
            </div>
        </>
    )
}