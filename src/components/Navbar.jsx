
import { Link, useNavigate } from 'react-router'
import { useTheme } from '../context/ThemeContext.jsx'
import { useUser } from '../context/UserContext.jsx'

function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { user, isAuthenticated, logout } = useUser()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="site-header">
      <h1>Majiri's Journal</h1>

      <nav aria-label="Main navigation">
        <Link to="/">Home</Link>
        <Link to="/posts">Blog Posts</Link>
        <Link to="/contact">Contact</Link>

        {isAuthenticated ? (
          <>
            <span className="nav-username">
              Hi, {user.username}!
            </span>

            <button
              type="button"
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}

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
