import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import PostItem from '../../components/PostItem'

const BASE_URL = import.meta.env.VITE_BACKEND_URL.replace('/api/user', '')

const AuthorPosts = () => {
  const { id } = useParams()
  const [posts, setPosts] = useState([])
  const [authorName, setAuthorName] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postsRes, userRes] = await Promise.all([
          axios.get(`${BASE_URL}/api/posts/users/${id}`),
          axios.get(`${import.meta.env.VITE_BACKEND_URL}/${id}`)
        ])
        if (postsRes.data.success) setPosts(postsRes.data.data.posts)
        if (userRes.data.success) setAuthorName(userRes.data.data.user.name)
      } catch (err) {
        console.error('Failed to fetch author posts:', err)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [id])

  if (isLoading) return <div className="container" style={{ padding: '4rem' }}><p>Loading...</p></div>

  return (
    <section className='posts'>
      {authorName && <h2 className='center' style={{ padding: '1rem' }}>Posts by {authorName}</h2>}
      {posts.length > 0 ? (
        <div className="container posts__container">
          {posts.map(post => (
            <PostItem post={post} key={post._id} />
          ))}
        </div>
      ) : (
        <h2 className='center'>No posts found</h2>
      )}
    </section>
  )
}

export default AuthorPosts
