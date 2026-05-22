import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL

const Authors = () => {
  const [authors, setAuthors] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchAuthors = async () => {
      try {
        const res = await axios.get(BACKEND_URL)
        if (res.data.success) {
          setAuthors(res.data.data.authors)
        }
      } catch (err) {
        console.error('Failed to fetch authors:', err)
      } finally {
        setIsLoading(false)
      }
    }
    fetchAuthors()
  }, [])

  if (isLoading) return <div className="container" style={{ padding: '4rem' }}><p>Loading authors...</p></div>

  return (
    <div className='authors'>
      {authors.length > 0 ? (
        <div className="container authors_container">
          {authors.map(author => (
            <Link key={author._id} to={`/posts/users/${author._id}`} className="author">
              <div className='author_avatar'>
                <img
                  src={author.image || 'https://via.placeholder.com/150'}
                  alt={author.name}
                />
              </div>
              <div className="author_info">
                <h4>{author.name}</h4>
                <p>{author.role}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className='container' style={{ textAlign: 'center', padding: '4rem' }}>No Authors found</div>
      )}
    </div>
  )
}

export default Authors
