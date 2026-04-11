import Dashboard from './pages/Dashboard'
import ListaProjeto from './pages/ListaProjeto';
import EditaProjeto from './pages/EditaProjeto';
import CriaProjeto from './pages/CriaProjeto';
import ListaTarefaProjeto from './pages/ListaTarefaProjeto';
import Cadastro from './pages/Cadastro';
import Login from './pages/Login';
import PrivateRoute from './routes/PrivateRoute';
import ListaTarefa from './pages/ListaTarefa';
import EditaTarefa from './pages/EditaTarefa';
import CriaTarefa from './pages/CriaTarefa';
import NotFound from './pages/NotFound';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; 
import './App.css'

export default function App() {
  return(
    <>
        <Router>
          <Routes>

            <Route path="/" element={<PrivateRoute> <Dashboard /> </PrivateRoute>}/>

            <Route path="/sign-up" element={<Cadastro/>}/>
            <Route path='/sign-in' element={<Login/>}/>

            <Route path="/projects" element={<PrivateRoute> <ListaProjeto/> </PrivateRoute>}/>
            <Route path='/projects/create' element={<PrivateRoute> <CriaProjeto/> </PrivateRoute>}/>
            <Route path='/projects/:id/edit' element={<PrivateRoute> <EditaProjeto/> </PrivateRoute>}/>

            <Route path='/projects/:id/project-tasks' element={<PrivateRoute> <ListaTarefaProjeto/> </PrivateRoute>}/>

            <Route path='/tasks' element={<PrivateRoute> <ListaTarefa/> </PrivateRoute>}/>
            <Route path='/tasks/create' element={<PrivateRoute> <CriaTarefa/> </PrivateRoute>}/>
            <Route path='/tasks/:id/edit' element={<PrivateRoute> <EditaTarefa/> </PrivateRoute>}/>

            <Route path="*" element={<NotFound/>}/>

          </Routes>
        </Router>
    </>
  )
}