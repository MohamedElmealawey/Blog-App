import React, { useState, useEffect } from 'react'
import PostItem from './PostItem'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_BACKEND_URL.replace('/api/user', '')

const Posts = () => {
  const [posts, setPosts] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/posts`)
        if (res.data.success) setPosts(res.data.data.posts)
      } catch (err) {
        console.error('Failed to fetch posts:', err)
      } finally {
        setIsLoading(false)
      }
    }
    fetchPosts()
  }, [])

  if (isLoading) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}><p>Loading posts...</p></div>

  return (
    <section className='posts'>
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

export default Posts
