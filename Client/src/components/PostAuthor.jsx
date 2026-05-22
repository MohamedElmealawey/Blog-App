import React from 'react'
import { Link } from 'react-router-dom'

const PostAuthor = ({ authorId, createdAt, authorName, authorImage }) => {
  const displayName = authorName || 'Unknown Author'
  const displayImage = authorImage || 'https://via.placeholder.com/50'

  const formatDate = (dateStr) => {
    if (!dateStr) return ''
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
  }

  return (
    <Link to={authorId ? `/posts/users/${authorId}` : '#'} className='post__author'>
      <div className="post__author-avatar">
        <img src={displayImage} alt={displayName} />
      </div>
      <div className="post__author-details">
        <h5>By: {displayName}</h5>
        <small>{formatDate(createdAt)}</small>
      </div>
    </Link>
  )
}

export default PostAuthor
