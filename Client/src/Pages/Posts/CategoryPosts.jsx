import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import PostItem from '../../components/PostItem'

const BASE_URL = import.meta.env.VITE_BACKEND_URL.replace('/api/user', '')

const CategoryPosts = () => {
  const { category } = useParams()
  const [posts, setPosts] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/posts/categories/${category}`)
        if (res.data.success) setPosts(res.data.data.posts)
      } catch (err) {
        console.error('Failed to fetch category posts:', err)
      } finally {
        setIsLoading(false)
      }
    }
    fetchPosts()
  }, [category])

  if (isLoading) return <div className="container" style={{ padding: '4rem' }}><p>Loading...</p></div>

  return (
    <section className='posts'>
      <h2 className='center' style={{ padding: '1rem' }}>{category} Posts</h2>
      {posts.length > 0 ? (
        <div className="container posts__container">
          {posts.map(post => (
            <PostItem post={post} key={post._id} />
          ))}
        </div>
      ) : (
        <h2 className='center'>No posts found in {category}</h2>
      )}
    </section>
  )
}

export default CategoryPosts
