import Header from "../components/Header";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import SharedIcon from "../assets/SharedIcon.png"
import "./ListaTarefaProjeto.css"

export default function ListaTarefaProjeto () {
    const { id } = useParams();

    const [tarefas, setTarefas] = useState([]);
    const [project, setProject] = useState(null);
    const navigate = useNavigate();

    // useEffect(() =>{
    //     document.title = projetos.find(p => p.id === tarefa.project_id)?.name || "";
    // }, []);

    useEffect(() => {

        const token = localStorage.getItem("token")
        const payload = JSON.parse(atob(token));

        const project_list = JSON.parse(localStorage.getItem("projetos")) || [];
        const task_list = JSON.parse(localStorage.getItem("tarefas")) || [];

        const selectedProject = project_list.find(
            p => p.id === id && p.user_id === payload.user_id
        );

        setProject(selectedProject)

        const projectTasks = task_list.filter(
            t => t.project_id === id
        )
        setTarefas(projectTasks)
    }, [id]);

    if (!project) {
        return <p>Projeto não encontrado</p>;
    }

    const handleDeleteProject = (projId) => {
        const confirmar = window.confirm("Tem certeza que deseja excluir esse projeto?");
        if (!confirmar) return;

        const project_list = JSON.parse(localStorage.getItem("projetos")) || [];
        const updatedProjects = project_list.filter(t => t.id !== projId);
        localStorage.setItem("projetos", JSON.stringify(updatedProjects));
        setProject(prev => prev.filter(p => p.id !== projId));
        navigate("/projects")
    };
    const handleDeleteTask = (taskId) => {
        const confirmar = window.confirm("Tem certeza que deseja excluir essa tarefa?");
        if (!confirmar) return;

        const task_list = JSON.parse(localStorage.getItem("tarefas")) || [];
        const updatedTasks = task_list.filter(t => t.id !== taskId);
        localStorage.setItem("tarefas", JSON.stringify(updatedTasks));
        setTarefas(prev => prev.filter(t => t.id !== taskId));
    };

    return(
        <>
        <Header active={"Project"}/>
        <div className="info-page">
            <div className="project-info-esq">
                <div className="project-info-card">
                    <div className="top-row">
                        <div className="top-row-info">
                            <h1 className="project-info-card-title">{project.name}</h1>
                            <p className="project-info-created-at">Criado em: {new Date(project.created_at).toLocaleDateString()}</p>
                            <p className="project-info-updated-at">Atualizado em: {new Date(project.updated_at).toLocaleDateString()}</p>
                            {project.deadline && (
                                <p className="project-info-deadline">
                                    Prazo:{" "}
                                    {new Date(project.deadline).toLocaleDateString()}
                                </p>
                            )}
                        </div>
                        <div className="top-row-icon">
                            <p className="project-info-shared">
                                {project.shared ? <img src={SharedIcon} alt="shared-project" className="shared-icon"/> : null}
                            </p>
                        </div>
                        
                    </div>
                    <div className="mid-row">
                        <p className="project-info-desc">Descrição: {project.description}</p>
                    </div>
                    <div className="bottom-row">
                        <button className="project-edit" onClick={() => navigate(`/projects/${id}/edit`)}>Editar</button>
                        <button className="project-delete" onClick={() => handleDeleteProject(project.id)}>Excluir</button>
                    </div>
                </div>
            </div>
            <div className="assigned-tasks-dir">
                <h1 className="assigned-tasks-h1">Tarefas designadas:</h1>
                <div className="assigned-tasks-list">
                    {tarefas.length === 0 ? (
                        <p className="notfound">Nenhuma tarefa criada para este projeto.</p>
                    ) : (
                        tarefas.map(tarefa => (
                            <div key={tarefa.id} className="assigned-task-card">
                                <div className="assigned-task-card-esq">
                                    <h1>{tarefa.title}</h1>
                                    <p>Status: {tarefa.status}</p>
                                    <p>Prioridade: {tarefa.priority}</p>
                                    {tarefa.due_date && (
                                        <p className="assigned-task-card-deadline">
                                            Prazo: {new Date(tarefa.due_date).toLocaleDateString()}
                                        </p>
                                    )}
                                </div>
                                <div className="assigned-task-card-dir">
                                    <button className="task-edit" onClick={() => navigate(`/tasks/${tarefa.id}/edit`)}>Editar</button>
                                    <button className="task-delete" onClick={() => handleDeleteTask(tarefa.id)}>Excluir</button>
                                </div>
                                
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
        </>
    )
}