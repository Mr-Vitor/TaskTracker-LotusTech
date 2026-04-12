import "./NotFound.css";
import Header from "../components/Header"
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

export default function NotFound() {
      useEffect(() => {
        document.title = "Error - 404";
    }, []);

  const navigate = useNavigate();
    return (
    <>
      <Header />
        <div className="notfound-container">
          <h1 className="notfound-code">404</h1>
          <p className="notfound-text">Página não encontrada</p>

          <a href="/" className="notfound-button">
            Voltar ao início
          </a>
        </div>
    </>
  );
}