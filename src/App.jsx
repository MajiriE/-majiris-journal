
import { BrowserRouter, Routes, Route } from 'react-router'
import { ThemeProvider } from './context/ThemeContext.jsx'
import Navbar from './components/Navbar'
import BlogPostsPage from './pages/BlogPostsPage'
import IndividualPostPage from './pages/IndividualPostPage'
import ContactPage from './pages/ContactPage'
import './App.css'

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<BlogPostsPage />} />
            <Route path="/posts/:postId" element={<IndividualPostPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>

        <footer>© 2026 Majiri’s Journal</footer>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
