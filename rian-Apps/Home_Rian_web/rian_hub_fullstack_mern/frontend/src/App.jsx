import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Routine from './pages/Routine.jsx'
import Roadmap from './pages/Roadmap.jsx'
import Finance from './pages/Finance.jsx'
import HobbiesPage from './pages/Hobbies.jsx'
import Rian from './pages/Rian.jsx'
import Escola from './pages/School.jsx'
import Desenvolvimento from './pages/Desenvolvimento.jsx'
import Work from './pages/Work.jsx'
import Concursos from './pages/Concursos.jsx'


// HashRouter: funciona em qualquer hospedagem estática e também no Electron (file://)
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rotina/:tab?" element={<Routine />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/financas" element={<Finance />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/rian" element={<Rian />} />
        <Route path="/hobbies" element={<HobbiesPage />} />
        <Route path="/escola" element={<Escola />} />
        <Route path="/desenvolvimento" element={<Desenvolvimento />} />
        <Route path="/work" element={<Work />} />
        <Route path="/concursos" element={<Concursos />} />
      </Routes>
    </HashRouter>
  )
}
