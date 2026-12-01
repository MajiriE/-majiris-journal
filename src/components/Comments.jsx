
import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { useUser } from '../context/UserContext.jsx'

function Comments({ postId }) {
  const { isAuthenticated } = useUser()

  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [commentName, setCommentName] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function fetchComments() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${postId}/comments`
        )

        if (!response.ok) {
          throw new Error('Failed to fetch comments')
        }

        const data = await response.json()

        if (!cancelled) {
          setComments(data)
        }
      } catch (error) {
        console.error('Error fetching comments:', error)
        if (!cancelled) {
          setError('Unable to load comments.')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchComments()

    return () => {
      cancelled = true
    }
  }, [postId])

  async function handleSubmit(event) {
    event.preventDefault()

    if (!isAuthenticated) return

    const text = newComment.trim()
    const name = commentName.trim()

    if (!text || !name || submitting) return

    try {
      setSubmitting(true)
      setSubmitError('')

      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${postId}/comments`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            postId: Number(postId),
            name: name,
            email: 'visitor@example.com',
            body: text,
          }),
        }
      )

      if (!response.ok) {
        throw new Error('Failed to submit comment')
      }

      const savedComment = await response.json()

      setComments((previousComments) => [
        ...previousComments,
        {
          ...savedComment,
          id: `local-${Date.now()}`,
          body: text,
        },
      ])

      setNewComment('')
      setCommentName('')
    } catch (error) {
      console.error('Error submitting comment:', error)
      setSubmitError('Unable to submit comment. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="comments">
      <h4>Comments</h4>

      {isAuthenticated ? (
        <form onSubmit={handleSubmit}>
          <label htmlFor="comment-name">Your Name</label>

          <input
            id="comment-name"
            type="text"
            value={commentName}
            onChange={(event) => setCommentName(event.target.value)}
            placeholder="Enter your name"
            required
          />

          <label htmlFor="new-comment">Add a comment</label>

          <textarea
            id="new-comment"
            value={newComment}
            onChange={(event) => setNewComment(event.target.value)}
            placeholder="Write your comment here..."
            rows="3"
            required
          />

          <button type="submit" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit'}
          </button>

          {submitError && <p role="alert">{submitError}</p>}
        </form>
      ) : (
        <div className="comment-login-message">
          <p>
            Please <Link to="/login">log in</Link> to leave a comment
            and join the conversation.
          </p>
        </div>
      )}

      <h5>Existing Comments:</h5>

      {loading ? (
        <p>Loading comments...</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : comments.length === 0 ? (
        <p>No comments yet.</p>
      ) : (
        <ul>
          {comments.map((comment) => (
            <li key={comment.id}>
              <strong>{comment.name}</strong>
              <p>{comment.body}</p>
              <small>{comment.email}</small>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default Comments
