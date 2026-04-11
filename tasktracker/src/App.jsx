import { useState } from 'react'
import Dashboard from './pages/Dashboard'
import ListaProjeto from './pages/ListaProjeto';
import EditaProjeto from './pages/EditaProjeto';
import CriaProjeto from './pages/CriaProjeto';
import Cadastro from './pages/Cadastro';
import Login from './pages/Login';
import PrivateRoute from './auth/PrivateRoute';
import ListaTarefa from './pages/ListaTarefa';
import EditaTarefa from './pages/EditaTarefa';
import CriaTarefa from './pages/CriaTarefa';
import NotFound from './pages/NotFound';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'; 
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
            {/* <Route path="/Projetos/:id" element={<PrivateRoute> <ListaProjeto/> </PrivateRoute>}/> */}

            <Route path='/projects/:id' element={<PrivateRoute> <ListaTarefa/> </PrivateRoute>}/>
            <Route path='/projects/:id/tasks/create' element={<PrivateRoute> <CriaTarefa/> </PrivateRoute>}/>
            <Route path='/tasks/:id/tasks/edit' element={<PrivateRoute> <EditaTarefa/> </PrivateRoute>}/>
            {/* <Route path="/Tarefas/:id" element={<PrivateRoute> <ListaTarefas/> </PrivateRoute>}/> */}

            <Route path="*" element={<NotFound/>}/>

          </Routes>
        </Router>
    </>
  )
}