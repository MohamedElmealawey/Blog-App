import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'
import { useSelector } from 'react-redux'

const BASE_URL = import.meta.env.VITE_BACKEND_URL.replace('/api/user', '')

const Dashboard = () => {
  const { id } = useParams()
  const user = useSelector(state => state.user)
  const [posts, setPosts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/posts/users/${id}`)
        if (res.data.success) {
          setPosts(res.data.data.posts)
        }
      } catch (err) {
        setError('Failed to load posts.')
      } finally {
        setIsLoading(false)
      }
    }
    fetchPosts()
  }, [id])

  const handleDelete = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return
    try {
      const token = JSON.parse(localStorage.getItem('user'))?.token
      const res = await axios.delete(`${BASE_URL}/api/posts/${postId}`, {
        withCredentials: true,
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      })
      if (res.data.success) {
        setPosts(prev => prev.filter(p => p._id !== postId))
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete post.')
    }
  }

  if (isLoading) return <div className="container" style={{ padding: '4rem' }}><p>Loading...</p></div>

  return (
    <section className='dashboard'>
      <div className="container dashboard__container">
        <h2>My Posts</h2>
        {error && <p className='error-message'>{error}</p>}

        {posts.length === 0 ? (
          <p>No posts yet. <Link to="/create" className='btn sm primary'>Create your first post</Link></p>
        ) : (
          <table className='dashboard__table'>
            <thead>
              <tr>
                <td>Title</td>
                <td>Category</td>
                <td>Edit</td>
                <td>Delete</td>
              </tr>
            </thead>
            <tbody>
              {posts.map(post => (
                <tr key={post._id}>
                  <td>
                    <Link to={`/post/${post._id}`}>{post.title}</Link>
                  </td>
                  <td>{post.category}</td>
                  <td>
                    <Link to={`/posts/${post._id}/edit`} className='btn sm primary'>Edit</Link>
                  </td>
                  <td>
                    <button
                      className='btn sm danger'
                      onClick={() => handleDelete(post._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  )
}

export default Dashboard
