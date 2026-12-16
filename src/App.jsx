import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import ASME from './pages/ASME'
import NDT from './pages/NDT'
import Metallurgy from './pages/Metallurgy'
import Calculators from './pages/Calculators'
import CertPrep from './pages/CertPrep'
import Search from './pages/Search'

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/asme" element={<ASME />} />
            <Route path="/ndt" element={<NDT />} />
            <Route path="/metallurgy" element={<Metallurgy />} />
            <Route path="/calculators" element={<Calculators />} />
            <Route path="/certification" element={<CertPrep />} />
            <Route path="/search" element={<Search />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
