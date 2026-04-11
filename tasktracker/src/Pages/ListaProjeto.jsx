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

        if (!token) {
            navigate("/sign-in");
            return;
        }
        const payload = JSON.parse(atob(token));

        try {
            if (Date.now() > payload.exp) {
                localStorage.removeItem("token");
                alert("Sessão expirada!")
                navigate("/sign-in");
                return;
            }

        } catch (error) {
            navigate("/sign-in");
        }

        const project_list = JSON.parse(localStorage.getItem("projetos")) || [];
        const userProjectList = project_list.filter(
            p => p.user_id === payload.user_id
        );
        setProjetos(userProjectList)
    }, [navigate]);
    
    
    return(
        <>
        <Header active={"Project"}/>
        <div className="project-page">
            <h1 className="project-title">Seus projetos</h1>
            <button className="add-project-button" onClick={() => navigate("/projects/create")}>Adicionar Projeto</button>
            <div className="project-list">
                {projetos.length === 0 ? (
                    <p>Nenhum projeto criado.</p>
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
                                <button className="project-details" onClick={() => navigate(`/projects/${projeto.id}`)}>Detalhes</button>
                                <button className="project-delete">Excluir</button>
                            </div>

                        </div>
                    ))
                )}
            </div>
        </div>
        </>
    )
}