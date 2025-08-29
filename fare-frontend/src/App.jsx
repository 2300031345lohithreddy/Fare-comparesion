import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Results from './pages/Results.jsx'

export default function App() {
  return (
    <div className="container">
      <header className="topbar">
        <Link to="/" className="brand">Fare Compare</Link>
      </header>

      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/results" element={<Results />} />
        </Routes>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Fare Compare</span>
      </footer>
    </div>
  )
}
