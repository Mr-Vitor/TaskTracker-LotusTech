import Header from "../components/Header"
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./ListaTarefa.css"

export default function ListaTarefa () {
    const [tarefas, setTarefas] = useState([]);
    const [projetos, setProjetos] = useState([]);
    const navigate = useNavigate();

    const [filterPriority, setFilterPriority] = useState("");
    const [filterStatus, setFilterStatus] = useState("");
    const [filterProject, setFilterProject] = useState("");
    const [filterDeadline, setFilterDeadline] = useState("");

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

    const tarefasFiltradas = tarefas.filter(tarefa => {

        if (filterPriority && tarefa.priority !== filterPriority)
            return false;

        if (filterStatus && tarefa.status !== filterStatus)
            return false;

        if (filterProject && tarefa.project_id !== filterProject)
            return false;

        if (filterDeadline) {
            if (!tarefa.due_date) return false;

            const taskDate = new Date(tarefa.due_date).toISOString().split("T")[0];
            if (taskDate > filterDeadline)
                return false;
        }

        return true;
    });

    const handleStatusChange = (taskId, newStatus) => {
    const task_list = JSON.parse(localStorage.getItem("tarefas")) || [];

    const updatedTasks = task_list.map(t => {
        if (t.id === taskId) {
            return {...t, status: newStatus, updated_at: new Date().toISOString() };
        }
        return t;
    });

    localStorage.setItem("tarefas", JSON.stringify(updatedTasks));

    // Atualiza apenas as tarefas do usuário
    setTarefas(prev =>
        prev.map(t =>
            t.id === taskId
                ? { ...t, status: newStatus, updated_at: new Date().toISOString() }
                : t
                )
            );
    };

    return(
        <>
        <Header active={"Task"}/>
        <div className="task-page">
            <h1 className="task-title">Suas tarefas</h1>

            <div className="task-filters">
                <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)} className="filter-select">
                    <option value="">Todas as prioridade</option>
                    <option value="low">Baixa</option>
                    <option value="medium">Média</option>
                    <option value="high">Alta</option>
                </select>

                <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="filter-select">
                    <option value="">Todos os status</option>
                    <option value="pending">Pendente</option>
                    <option value="in_progress">Em andamento</option>
                    <option value="done">Concluída</option>
                </select>

                <select value={filterProject} onChange={(e) => setFilterProject(e.target.value)} className="filter-select">
                    <option value="">Todos os projetos</option>
                    {projetos.map(proj => (
                        <option key={proj.id} value={proj.id}>
                            {proj.name}
                        </option>
                    ))}
                </select>

                <input
                    type="date"
                    value={filterDeadline}
                    onChange={(e) => setFilterDeadline(e.target.value)}
                    className="filter-date"
                />

                <button onClick={() => {
                    setFilterPriority("");
                    setFilterStatus("");
                    setFilterProject("");
                    setFilterDeadline("");
                }} className="filter-button">
                    Limpar Filtros
                </button>

            </div>

            <button className="add-task-button" onClick={() => navigate("/tasks/create")}>Criar Tarefa</button>

            <div className="task-list">
                {tarefasFiltradas.length === 0 ? (
                    <p>Nenhuma tarefa criada</p>
                ) : (
                    tarefasFiltradas.map((tarefa) => (
                        <div key={tarefa.id} className="task-card">
                            <div className="top-row">
                                <h3 className="task-name">{tarefa.title}</h3>
                                <h4 className="project-reference">Projeto: {projetos.find(p => p.id === tarefa.project_id)?.name || ""}
                                </h4>
                                <p className="task-priority">Prioridade: {tarefa.priority}</p>
                                <select
                                    className="task-status"
                                    value={tarefa.status}
                                    onChange={(e) => handleStatusChange(tarefa.id, e.target.value)}
                                >
                                    <option value="pending">Pendente</option>
                                    <option value="in_progress">Em andamento</option>
                                    <option value="done">Concluída</option>
                                </select>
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