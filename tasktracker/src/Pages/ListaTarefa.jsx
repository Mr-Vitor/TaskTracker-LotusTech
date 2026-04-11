import Header from "../components/Header"
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./ListaTarefa.css"

export default function ListaTarefa () {
    const [tarefas, setTarefas] = useState([]);
    const [projetos, setProjetos] = useState([]);
    const navigate = useNavigate();

    useEffect(() =>{
        document.title = "Tarefas";
    }, []);

    useEffect(() => {

        const token = localStorage.getItem("token")
        const payload = JSON.parse(atob(token));

        const project_list = JSON.parse(localStorage.getItem("projetos")) || [];
        const task_list = JSON.parse(localStorage.getItem("tarefas")) || [];
        const userProjectList = project_list.filter(
            p => p.user_id === payload.user_id
        );
        setProjetos(userProjectList)

        const userProjectIds = userProjectList.map(p => p.id)

        const userTaskList = task_list.filter(
            t => userProjectIds.includes(t.project_id)
        )
        setTarefas(userTaskList)
    }, []);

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
        <Header active={"Task"}/>
        <div className="task-page">
            <h1 className="task-title">Suas tarefas</h1>
            <button className="add-task-button" onClick={() => navigate("/tasks/create")}>Criar Tarefa</button>
            <div className="task-list">
                {tarefas.length === 0 ? (
                    <p>Nenhuma tarefa criada</p>
                ) : (
                    tarefas.map((tarefa) => (
                        <div key={tarefa.id} className="task-card">
                            <div className="top-row">
                                <h3 className="task-name">{tarefa.title}</h3>
                                <h4 className="project-reference">Projeto: {projetos.find(p => p.id === tarefa.project_id)?.name || ""}
                                </h4>
                                <p className="task-priority">Prioridade: {tarefa.priority}</p>
                                <p className="task-status">Status: {tarefa.status}</p>
                            </div>
                            <div className="mid-row">
                                <p className="task-desc">Descrição: {tarefa.description}</p>
                                {tarefa.due_date && (
                                    <p className="task-due_date">
                                        Prazo:{" "}
                                        {new Date(tarefa.due_date).toLocaleDateString()}
                                    </p>
                                )}
                            </div>
                            <div className="bottom-row">
                                <button className="task-edit" onClick={() => navigate(`/tasks/${tarefa.id}/edit`)}>Editar</button>
                                <button className="task-delete" onClick={() => handleDeleteTask(tarefa.id)}>Excluir</button>
                            </div>

                        </div>
                        ))
                )}
            </div>
        </div>
        </>
    )
}