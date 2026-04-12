import Header from "../components/Header"
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css"

export default function Dashboard () {

    const [projetosAtivos, setProjetosAtivos] = useState(0);
    const [tarefasStatus, setTarefasStatus] = useState({
        pending: 0,
        in_progress: 0,
        done: 0
    });
    const [tarefasProximas, setTarefasProximas] = useState([]);

    useEffect(() => {
        document.title = "Dashboard";
    }, []);

    const [usuario, setUsuario] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {

        const token = localStorage.getItem("token");
        const payload = JSON.parse(atob(token));
        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        const usuarioLogado = usuarios.find(u => u.id === payload.user_id);
        setUsuario(usuarioLogado);

    }, [navigate]);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const payload = JSON.parse(atob(token));

        const project_list = JSON.parse(localStorage.getItem("projetos")) || [];
        const task_list = JSON.parse(localStorage.getItem("tarefas")) || [];

        const userProjects = project_list.filter(p => p.user_id === payload.user_id);
        const userProjectId = userProjects.map(p => p.id);

        const userTasks = task_list.filter(t => userProjectId.includes(t.project_id));

        setProjetosAtivos(userProjects.length);

        const statusCount = {
            pending: 0,
            in_progress: 0,
            done: 0
        };

        userTasks.forEach(t => {
            if (statusCount[t.status] !== undefined) {
                statusCount[t.status]++;
            }
        });
        setTarefasStatus(statusCount);

        const tarefasComPrazo = userTasks
            .filter(t => t.due_date && t.status !== "done")
            .sort((a, b) => new Date(a.due_date) - new Date(b.due_date));

        setTarefasProximas(tarefasComPrazo.slice(0, 5));
    }, []);

    if (!usuario) {
        return <p>Carregando...</p>;
    }

    return (
        <>
            <Header active={"Dash"} />
            <div className="dash-content">
                <h1 className="dash-title">Bem vindo {usuario.name}!</h1>
                <div className="dash-metrics">
                    <div className="metric-top-card">
                        <p className="metric-subtitle">Projetos</p>
                        <h2 className="metric-title">Projetos ativos:</h2>
                        <p className="metric-result">{projetosAtivos}</p>
                    </div>
                    <div className="metric-top-card">
                        <p className="metric-subtitle">Tarefas</p>
                        <h2 className="metric-title">Pendentes:</h2>
                        <p className="metric-result"> {tarefasStatus.pending}</p>
                    </div>
                    <div className="metric-top-card">
                        <p className="metric-subtitle">Tarefas</p>
                        <h2 className="metric-title">Em andamento:</h2>
                        <p className="metric-result">{tarefasStatus.in_progress}</p>
                    </div>
                    <div className="metric-top-card">
                        <p className="metric-subtitle">Tarefas</p>
                        <h2 className="metric-title">Concluídas:</h2>
                        <p className="metric-result">{tarefasStatus.done}</p>
                    </div>
                    <div className="big-metric-card">
                        <p className="metric-subtitle"> Tarefas</p>
                        <h2 className="metric-title">Tarefas próximas à deadline:</h2>
                        {tarefasProximas.length === 0 ? (
                            <p></p>
                        ) : (
                            tarefasProximas.map(t => (
                                <div key={t.id} className="deadline-card">
                                    <h3 className="task-title">{t.title}</h3>
                                    <p className="task-deadline">
                                        Prazo:{" "}
                                        {new Date(t.due_date).toLocaleDateString()}
                                    </p>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
                    
        </>

    )
}
