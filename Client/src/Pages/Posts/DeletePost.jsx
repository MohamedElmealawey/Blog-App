import React, { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useSelector } from 'react-redux'

const BASE_URL = import.meta.env.VITE_BACKEND_URL.replace('/api/user', '')

const DeletePost = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const user = useSelector(state => state.user)

  useEffect(() => {
    if (!user?._id) {
      toast.error('You must be logged in.')
      navigate('/')
      return
    }

    const deletePost = async () => {
      try {
        const token = JSON.parse(localStorage.getItem('user'))?.token
        const response = await axios.delete(`${BASE_URL}/api/posts/${id}`, {
          withCredentials: true,
          headers: token ? { Authorization: `Bearer ${token}` } : {}
        })

        if (response.data.success) {
          toast.success('Post deleted successfully.')
          navigate(`/myposts/${user._id}`)
        } else {
          toast.error(response.data.message || 'Failed to delete post.')
          navigate(`/post/${id}`)
        }
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to delete post.')
        navigate(`/post/${id}`)
      }
    }

    deletePost()
  }, [id, user, navigate])

  return (
    <div className="container" style={{ textAlign: 'center', paddingTop: '4rem' }}>
      <p>Deleting post...</p>
    </div>
  )
}

export default DeletePost
