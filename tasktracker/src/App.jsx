import { useState } from 'react'
import Dashboard from './pages/Dashboard'
import ListaProjeto from './pages/ListaProjeto';
import Cadastro from './pages/Cadastro';
import Login from './pages/Login';
import PrivateRoute from './auth/PrivateRoute';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'; 
import './App.css'

export default function App() {
  return(
    <>
        <Router>
          <Routes>

            <Route path="/" element={<PrivateRoute> <Dashboard /> </PrivateRoute>}/>
            <Route path="/Projetos" element={<PrivateRoute> <ListaProjeto/> </PrivateRoute>}/>
            <Route path="/Cadastro" element={<Cadastro/>}/>
            <Route path='/Login' element={<Login/>}/>

          </Routes>
        </Router>
    </>
  )
}