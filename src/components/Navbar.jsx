
import { Link } from 'react-router'
import { useTheme } from '../context/ThemeContext.jsx'

function Navbar() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="site-header">
      <h1>Majiri’s Journal</h1>

      <nav aria-label="Main navigation">
        <Link to="/">Home</Link>
        <Link to="/contact">Contact</Link>

        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
        >
          {theme === 'dark' ? '☀ Light Mode' : '🌙 Dark Mode'}
        </button>
      </nav>
    </header>
  )
}

export default Navbar
