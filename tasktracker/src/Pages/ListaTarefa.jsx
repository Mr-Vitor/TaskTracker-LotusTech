import Header from "../components/Header"

export default function ListaTarefa () {

    

    return(
        <>
        <Header active={"Project"}/>
        <div className="tasks-page">
            <h1 className="project-title">{projetos.name}</h1>
            <button className="add-tasks-button" onClick={() => navigate("/projects/:id/tasks/create")}>Adicionar Tarefa</button>
            <div className="task-list">
                {projetos.length === 0 ? (
                    <p>Nenhum projeto criado.</p>
                ) : (
                    projetos.map((projeto) => (
                        <div key={projeto.id} className="task-card">
                            <div className="top-row">
                                <h3 className="task-name">{projeto.name}</h3>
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