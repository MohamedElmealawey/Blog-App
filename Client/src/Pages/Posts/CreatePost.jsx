import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useSelector } from 'react-redux'

const CATEGORIES = [
  "Agriculture", "Business", "Education", "Entertainment", "Art",
  "Investment", "Uncategorized", "Weather", "Technology", "Travel",
  "Food", "Fitness", "Lifestyle", "Music", "Gaming", "Photography", "Health"
]

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL

const CreatePost = () => {
  const navigate = useNavigate()
  const user = useSelector(state => state.user)

  const [postData, setPostData] = useState({
    title: '',
    category: 'Uncategorized',
    description: ''
  })
  const [thumbnail, setThumbnail] = useState(null)
  const [thumbnailPreview, setThumbnailPreview] = useState(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  if (!user?._id) {
    return (
      <section className='create-post'>
        <div className="container">
          <p className='error-message'>You must be logged in to create a post.</p>
        </div>
      </section>
    )
  }

  const handleChange = (e) => {
    setPostData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleThumbnailChange = (e) => {
    const file = e.target.files[0]
    setThumbnail(file)
    if (file) {
      setThumbnailPreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!postData.title || !postData.category || !postData.description) {
      setError('Please fill in all required fields.')
      return
    }

    setIsLoading(true)
    try {
      const token = JSON.parse(localStorage.getItem('user'))?.token
      const formData = new FormData()
      formData.append('title', postData.title)
      formData.append('category', postData.category)
      formData.append('description', postData.description)
      if (thumbnail) formData.append('thumbnail', thumbnail)

      const response = await axios.post(
        `${BACKEND_URL.replace('/api/user', '')}/api/posts`,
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
        toast.success('Post created successfully!')
        navigate(`/myposts/${user._id}`)
      } else {
        setError(response.data.message || 'Failed to create post.')
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post. Please try again.')
      toast.error('Failed to create post.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className='create-post'>
      <div className="container">
        <h2>Create Post</h2>
        <p className='form__error-message'>{error}</p>

        <form className='form create-post__form' onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder='Title'
            value={postData.title}
            onChange={handleChange}
            autoFocus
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
            <label htmlFor="thumbnail">
              <strong>Upload Thumbnail</strong>
            </label>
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
            {isLoading ? 'Creating...' : 'Create Post'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default CreatePost
