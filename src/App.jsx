import { useEffect } from 'react'
import './index.css'
import { Routes, Route, BrowserRouter } from 'react-router-dom'

import MainPage from './pages/MainPage'
import ProjectsPage from './pages/ProjectsPage'

function App() {
  useEffect(() => {
    // Desabilita restauração automática de scroll
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // Força scroll no topo
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  return (
    <BrowserRouter>
      <RoutesWrapper />
    </BrowserRouter>
  )
}

function RoutesWrapper() {
  return (
    <Routes>
      <Route path='/' element={<MainPage />} />
      <Route path='/projetos' element={<ProjectsPage />} />
    </Routes>
  )
}

export default App
