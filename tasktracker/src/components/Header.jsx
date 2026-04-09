import { Link } from 'react-router-dom';
import './Header.css';

export default function Header({active}) {
    const handleLogout = () => {
        localStorage.removeItem("token_loja");
        localStorage.removeItem("refresh_token_loja");
        localStorage.removeItem("token");
        localStorage.removeItem("refresh_token");
        navigate("/Login")
    }

    return(
        <>
        <header className='header'>
            <img src="" alt="TaskTrack_logo" className='icon-tasktrack-esquerda'/>
            <nav>
                <ul className='nav-list'>
                    <li><Link to="/" className={active=== "Dash"? 'nav-link active-nav-button': 'nav-link'}>Dashboard</Link></li>
                    <li><Link to="/Projetos" className={active=== "Project"? 'nav-link active-nav-button': 'nav-link'}>Projetos</Link></li>
                    <li><a className={active === "Sair da Conta" ? 'nav-link active-nav-button': 'nav-link'} onClick={() => { handleLogout() }}>Logout</a></li>
                </ul>
            </nav>
        </header>
                   
        </>
    )
}
