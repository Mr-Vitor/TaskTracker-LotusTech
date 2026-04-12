import { Link, useNavigate } from 'react-router-dom';
import './Header.css';
import TaskTrackerLogo from '../assets/tasktracker_logo.png'

export default function Header({active}) {
    const navigate = useNavigate();
    function handleLogout() {
        localStorage.removeItem("token");
        navigate("/sign-in");
    }

    return(
        <>
        <header className='header'>
            <Link to="/"><img src={TaskTrackerLogo} alt="TaskTracker_logo" className='icon-tasktracker-esquerda'/></Link>
            <nav>
                <ul className='nav-list'>
                    <li><Link to="/" className={active=== "Dash"? 'nav-link active-nav-button': 'nav-link'}>Dashboard</Link></li>
                    <li><Link to="/projects" className={active=== "Project"? 'nav-link active-nav-button': 'nav-link'}>Projetos</Link></li>
                    <li><Link to="/tasks" className={active=== "Task"? 'nav-link active-nav-button': 'nav-link'}>Tarefas</Link></li>
                    <li><a onClick={handleLogout} className='nav-link'>Logout</a></li>
                </ul>
            </nav>
        </header>
                   
        </>
    )
}
