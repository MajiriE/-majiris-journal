
import { BrowserRouter, Routes, Route } from 'react-router'
import { ThemeProvider } from './context/ThemeContext.jsx'
import Navbar from './components/Navbar'
import PrivateRoute from './components/PrivateRoute'
import BlogPostsPage from './pages/BlogPostsPage'
import IndividualPostPage from './pages/IndividualPostPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import './App.css'

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />

            <Route path="/login" element={<LoginPage />} />

            <Route
              path="/posts"
              element={
                <PrivateRoute>
                  <BlogPostsPage />
                </PrivateRoute>
              }
            />

            <Route
              path="/posts/:postId"
              element={<IndividualPostPage />}
            />

            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>

        <footer>© 2026 Majiri's Journal</footer>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
