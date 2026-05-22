import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useSelector } from 'react-redux'

const CATEGORIES = [
  "Agriculture", "Business", "Education", "Entertainment", "Art",
  "Investment", "Uncategorized", "Weather", "Technology", "Travel",
  "Food", "Fitness", "Lifestyle", "Music", "Gaming", "Photography", "Health"
]

const BASE_URL = import.meta.env.VITE_BACKEND_URL.replace('/api/user', '')

const EditPost = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const user = useSelector(state => state.user)

  const [postData, setPostData] = useState({ title: '', category: 'Uncategorized', description: '' })
  const [thumbnail, setThumbnail] = useState(null)
  const [thumbnailPreview, setThumbnailPreview] = useState(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isFetching, setIsFetching] = useState(true)

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/posts/${id}`)
        if (res.data.success) {
          const { title, category, description, thumbnail: thumb, creator } = res.data.data.post
          if (creator._id !== user._id) {
            setError('Not authorized to edit this post.')
            setIsFetching(false)
            return
          }
          setPostData({ title, category, description })
          setThumbnailPreview(thumb)
        }
      } catch (err) {
        setError('Failed to load post.')
      } finally {
        setIsFetching(false)
      }
    }
    fetchPost()
  }, [id, user._id])

  const handleChange = (e) => {
    setPostData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleThumbnailChange = (e) => {
    const file = e.target.files[0]
    setThumbnail(file)
    if (file) setThumbnailPreview(URL.createObjectURL(file))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    try {
      const token = JSON.parse(localStorage.getItem('user'))?.token
      const formData = new FormData()
      formData.append('title', postData.title)
      formData.append('category', postData.category)
      formData.append('description', postData.description)
      if (thumbnail) formData.append('thumbnail', thumbnail)

      const response = await axios.patch(
        `${BASE_URL}/api/posts/${id}`,
        formData,
        {
          withCredentials: true,
          headers: {
            'Content-Type': 'multipart/form-data',
            ...(token ? { Authorization: `Bearer ${token}` } : {})
          }
        }
      )

      if (response.data.success) {
        toast.success('Post updated successfully!')
        navigate(`/post/${id}`)
      } else {
        setError(response.data.message || 'Failed to update post.')
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update post.')
      toast.error('Failed to update post.')
    } finally {
      setIsLoading(false)
    }
  }

  if (isFetching) return <div className="container"><p>Loading post...</p></div>

  return (
    <section className='create-post'>
      <div className="container">
        <h2>Edit Post</h2>
        {error && <p className='error-message'>{error}</p>}

        <form className='form create-post__form' onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder='Title'
            value={postData.title}
            onChange={handleChange}
          />

          <select name="category" value={postData.category} onChange={handleChange}>
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <textarea
            name="description"
            placeholder="Write your post content here..."
            value={postData.description}
            onChange={handleChange}
            rows={10}
          />

          <div className='create-post__thumbnail'>
            <label htmlFor="thumbnail"><strong>Change Thumbnail</strong></label>
            <input
              type="file"
              id="thumbnail"
              name="thumbnail"
              accept="image/png,image/jpg,image/jpeg"
              onChange={handleThumbnailChange}
            />
            {thumbnailPreview && (
              <img src={thumbnailPreview} alt="Thumbnail Preview" style={{ maxWidth: '100%', marginTop: '0.5rem', borderRadius: '8px' }} />
            )}
          </div>

          <button type='submit' className='btn primary' disabled={isLoading}>
            {isLoading ? 'Saving...' : 'Update Post'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default EditPost
