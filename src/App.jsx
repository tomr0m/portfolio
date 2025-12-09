import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import AboutPage from './pages/AboutPage'
import PortfolioHome from './pages/PortfolioHome'
import BallGamePage from './pages/BallGamePage'
import PokeMarketPage from './pages/PokeMarketPage'
import FakePage from './pages/FakePage'
import TaskFlowPage from './pages/TaskFlowPage'
import ContactPage from './pages/ContactPage'

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="main-header">
          <nav className="header-nav">
            <Link to="/" className="nav-link">About</Link>
            <Link to="/projects" className="nav-link">Projects</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
          </nav>
        </header>
        <main className="app-main">
          <Routes>
            <Route path="/" element={<AboutPage />} />
            <Route path="/projects" element={<PortfolioHome />} />
            <Route path="/projects/ball" element={<BallGamePage />} />
            <Route path="/projects/pokemarket" element={<PokeMarketPage />} />
            <Route path="/projects/fake" element={<FakePage />} />
            <Route path="/projects/taskflow" element={<TaskFlowPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <footer className="main-footer">
          <p>© 2025 Ilan Keselman</p>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
