
import { useState, useEffect } from 'react'
import { Link } from 'react-router'

function BlogPostsPage() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch posts')
        }
        return response.json()
      })
      .then((data) => {
        setPosts(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error('Error fetching posts:', error)
        setError('Unable to load blog posts.')
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <p>Loading blog posts...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  return (
    <section>
      <h2>Latest Posts</h2>

      {posts.map((post) => (
        <article className="blog-post" key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body.substring(0, 100)}...</p>

          <Link to={`/posts/${post.id}`}>
            Read Full Post
          </Link>
        </article>
      ))}
    </section>
  )
}

export default BlogPostsPage
