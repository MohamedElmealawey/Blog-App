import React, { useEffect, useState } from 'react'
import PostAuthor from '../../components/PostAuthor'
import { Link, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_BACKEND_URL.replace('/api/user', '')

const PostDetail = () => {
  const { id } = useParams()
  const user = useSelector(state => state.user)
  const [post, setPost] = useState(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/posts/${id}`)
        if (res.data.success) {
          setPost(res.data.data.post)
        } else {
          setError('Post not found.')
        }
      } catch (err) {
        setError('Failed to load post.')
      } finally {
        setIsLoading(false)
      }
    }
    fetchPost()
  }, [id])

  if (isLoading) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}><p>Loading post...</p></div>
  if (error) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}><p className='error-message'>{error}</p></div>

  return (
    <section className='post-detail'>
      <div className="container post-detail__container">
        <div className="post-detail__header">
          <PostAuthor authorId={post.creator?._id} createdAt={post.createdAt} />

          {user?._id === post.creator?._id && (
            <div className="post-detail__buttons">
              <Link to={`/posts/${post._id}/edit`} className='btn sm primary'>Edit</Link>
              <Link to={`/posts/${post._id}/delete`} className='btn sm danger'>Delete</Link>
            </div>
          )}
        </div>

        <h2>{post.title}</h2>

        {post.thumbnail && (
          <div className="post-detail__thumbnail">
            <img src={post.thumbnail} alt={post.title} />
          </div>
        )}

        <p style={{ whiteSpace: 'pre-wrap' }}>{post.description}</p>
      </div>
    </section>
  )
}

export default PostDetail
