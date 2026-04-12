import Header from "../components/Header"
import { useState, useEffect, useRef } from "react"
import { useNavigate, useParams } from "react-router-dom"
import "./CriaProjeto.css"

export default function EditaProjeto () {

    const { id } = useParams();
    const navigate = useNavigate();
    const textareaRef = useRef(null);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [shared, setShared] = useState(false);
    const [deadline, setDeadline] = useState("");

    function handleTextarea (e){
        setDescription(e.target.value);

        const ta = textareaRef.current;
        ta.style.height = "auto";
        ta.style.height = ta.scrollHeight + "px";

    };
    useEffect(() => {
        document.title = "EditarProjeto";
    }, []);

    useEffect(() => {
        const project_list = JSON.parse(localStorage.getItem("projetos")) || [];
        const projeto = project_list.find(t => t.id === id);

        if(!projeto) {
            navigate("/projects");
            return;
        }

        setName(projeto.name);
        setDescription(projeto.description);
        setShared(projeto.shared);
        setDeadline(
            projeto.deadline 
                ? new Date(projeto.deadline).toISOString().split("T")[0] 
                : ""
        );
        
    }, [id, navigate]);

    const handleUpdateProject = (e) => {
        e.preventDefault();

        if (!name){
            alert("Nome inválido!")
            return;
        };

        const project_list = JSON.parse(localStorage.getItem("projetos")) || [];

        const updatedProject = project_list.map(p => {
            if (p.id === id){
                return{
                    ...p,
                    name: name,
                    description: description,
                    shared: shared,
                    deadline: deadline ? new Date(deadline).toISOString() : null,
                    updated_at: new Date().toISOString()
                };
            }
            return p;
        });

        localStorage.setItem("projetos", JSON.stringify(updatedProject));

        navigate(`/projects/${id}/project-tasks`)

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
                        onClick={handleUpdateProject}
                    >
                        Salvar
                    </button>
                </div>
            </div>
        </>
    )
}