
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router'
import Comments from '../components/Comments'

function IndividualPostPage() {
  const { postId } = useParams()

  const [post, setPost] = useState(null)
  const [author, setAuthor] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchPost() {
      try {
        setLoading(true)
        setError('')

        const postResponse = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${postId}`
        )

        if (!postResponse.ok) {
          throw new Error('Failed to fetch post')
        }

        const postData = await postResponse.json()

        if (!postData.id) {
          throw new Error('Post not found')
        }

        setPost(postData)

        const authorResponse = await fetch(
          `https://jsonplaceholder.typicode.com/users/${postData.userId}`
        )

        if (!authorResponse.ok) {
          throw new Error('Failed to fetch author')
        }

        const authorData = await authorResponse.json()
        setAuthor(authorData)

      } catch (error) {
        console.error('Error fetching post:', error)
        setError('Unable to load this blog post.')
      } finally {
        setLoading(false)
      }
    }

    fetchPost()
  }, [postId])

  if (loading) {
    return <p>Loading blog post...</p>
  }

  if (error) {
    return (
      <section>
        <h2>Error</h2>
        <p>{error}</p>
        <Link to="/">Back to Blog Posts</Link>
      </section>
    )
  }

  return (
    <section className="blog-post">
      <h2>{post.title}</h2>

      <p>{post.body}</p>

      <p className="post-details">
        <strong>Author:</strong> {author.name}
      </p>

      <p className="post-details">
        <strong>Email:</strong> {author.email}
      </p>

      <Comments key={post.id} postId={post.id} />

      <Link to="/">← Back to Blog Posts</Link>
    </section>
  )
}

export default IndividualPostPage
