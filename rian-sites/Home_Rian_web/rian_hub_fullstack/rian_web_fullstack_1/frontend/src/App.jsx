import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Financas from './pages/Financas';
import Roadmap from './pages/Roadmap';
import Rotina from './pages/Rotina';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/financas" element={<Financas />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/rotina" element={<Rotina />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}