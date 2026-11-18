import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Routine from './pages/Routine.jsx'
import Roadmap from './pages/Roadmap.jsx'
import Finance from './pages/Finance.jsx'
import HobbiesPage from './pages/Hobbies.jsx'
import Rian from './pages/Rian.jsx'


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
      </Routes>
    </HashRouter>
  )
}
