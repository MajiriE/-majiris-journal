
import { useState } from 'react'

function BlogPost({ title, content, author, date }) {
  const [liked, setLiked] = useState(false)

  return (
    <article className="blog-post">
      <h3>{title}</h3>

      <p>{content}</p>

      <p className="post-details">
        <strong>Author:</strong> {author}
        <br />
        <strong>Date:</strong> {date}
      </p>

      <button
        type="button"
        className="like-button"
        aria-pressed={liked}
        onClick={() => setLiked(!liked)}
      >
        {liked ? '♥ Liked' : '♡ Like'}
      </button>
    </article>
  )
}

export default BlogPost
