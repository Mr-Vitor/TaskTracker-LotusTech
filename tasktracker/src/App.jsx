import { useState } from 'react'
import Dashboard from './Pages/Dashboard'
import ListaProjeto from './Pages/ListaProjeto';
import Cadastro from './Pages/Cadastro';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'; 
import './App.css'

export default function App() {
  return(
    <>
        <Router>
          <Routes>

            <Route path="/" element={<Dashboard />}/>
            <Route path="/Projetos" element={<ListaProjeto/>}/>
            <Route path="/Cadastro" element={<Cadastro/>}/>

          </Routes>
        </Router>
    </>
  )
}