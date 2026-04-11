import { useNavigate } from "react-router-dom";
import SharedIcon from "../assets/SharedIcon.png"
import Header from "../components/Header"
import { useEffect, useState } from "react";
import "./ListaProjeto.css"

export default function ListaProjeto() {

    const [projetos, setProjetos] = useState([])
    const navigate = useNavigate();

    useEffect(() =>{
        document.title = "Projetos";
    }, []);

    useEffect(() => {
        
        const token = localStorage.getItem("token")
        const payload = JSON.parse(atob(token));

        const project_list = JSON.parse(localStorage.getItem("projetos")) || [];
        const userProjectList = project_list.filter(
            p => p.user_id === payload.user_id
        );
        setProjetos(userProjectList)
    }, []);

    const handleDeleteProject = (projId) => {
    const confirmar = window.confirm("Tem certeza que deseja excluir esse projeto?");
    if (!confirmar) return;

    const project_list = JSON.parse(localStorage.getItem("projetos")) || [];
    const updatedProjects = project_list.filter(t => t.id !== projId);
    localStorage.setItem("projetos", JSON.stringify(updatedProjects));
    setProjetos(prev => prev.filter(p => p.id !== projId));
};
    
    return(
        <>
        <Header active={"Project"}/>
        <div className="project-page">
            <h1 className="project-title">Seus projetos</h1>
            <button className="add-project-button" onClick={() => navigate("/projects/create")}>Adicionar Projeto</button>
            <div className="project-list">
                {projetos.length === 0 ? (
                    <p>Nenhum projeto criado</p>
                ) : (
                    projetos.map((projeto) => (
                        <div key={projeto.id} className="project-card">
                            <div className="top-row">
                                <h3 className="project-name">{projeto.name}</h3>
                                <p className="project-shared">
                                    {projeto.shared
                                        ? <img src={SharedIcon} alt="shared-project" className="shared-icon"/>
                                        : null}
                                </p>
                            </div>
                            <div className="mid-row">
                                <p className="project-desc">{projeto.description}</p>

                                {projeto.deadline && (
                                    <p className="project-deadline">
                                        Prazo:{" "}
                                        {new Date(projeto.deadline).toLocaleDateString()}
                                    </p>
                                )}
                            </div>
                            <div className="bottom-row">
                                <button className="project-details" onClick={() => navigate(`/projects/${projeto.id}/project-tasks`)}>Detalhes</button>
                                <button className="project-delete" onClick={() => handleDeleteProject(projeto.id)}>Excluir</button>
                            </div>

                        </div>
                    ))
                )}
            </div>
        </div>
        </>
    )
}