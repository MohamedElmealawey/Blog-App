import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FaCheck, FaEdit } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { updateProfile } from '../../redux/userSlice'
import axios from 'axios'
import { toast } from 'react-toastify'

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL

const UserProfile = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const currentUser = useSelector(state => state.user)

  const [avatar, setAvatar] = useState(null)
  const [avatarPreview, setAvatarPreview] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmNewPassword, setConfirmNewPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`${BACKEND_URL}/${id}`)
        if (res.data.success) {
          const u = res.data.data.user
          setName(u.name || '')
          setEmail(u.email || '')
          setAvatarPreview(u.image || '')
        }
      } catch (err) {
        setError('Failed to load profile.')
      }
    }
    fetchUser()
  }, [id])

  const handleAvatarChange = (e) => {
    const file = e.target.files[0]
    setAvatar(file)
    if (file) setAvatarPreview(URL.createObjectURL(file))
  }

  const handleAvatarSubmit = async (e) => {
    e.preventDefault()
    if (!avatar) return
    setIsLoading(true)
    try {
      const token = JSON.parse(localStorage.getItem('user'))?.token
      const formData = new FormData()
      formData.append('avatar', avatar)
      const res = await axios.patch(`${BACKEND_URL}/${id}`, formData, {
        withCredentials: true,
        headers: {
          'Content-Type': 'multipart/form-data',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        }
      })
      if (res.data.success) {
        dispatch(updateProfile({ image: res.data.data.user.image }))
        toast.success('Avatar updated!')
        setAvatar(null)
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update avatar.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDetailsSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (newPassword && newPassword !== confirmNewPassword) {
      return setError('New passwords do not match.')
    }

    setIsLoading(true)
    try {
      const token = JSON.parse(localStorage.getItem('user'))?.token
      const formData = new FormData()
      if (name) formData.append('name', name)
      if (email) formData.append('email', email)
      if (currentPassword) formData.append('currentPassword', currentPassword)
      if (newPassword) formData.append('newPassword', newPassword)
      if (confirmNewPassword) formData.append('confirmNewPassword', confirmNewPassword)

      const res = await axios.patch(`${BACKEND_URL}/${id}`, formData, {
        withCredentials: true,
        headers: {
          'Content-Type': 'multipart/form-data',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        }
      })

      if (res.data.success) {
        const updatedUser = res.data.data.user
        dispatch(updateProfile({ name: updatedUser.name, email: updatedUser.email }))
        // Update localStorage
        const stored = JSON.parse(localStorage.getItem('user'))
        if (stored) {
          stored.user = { ...stored.user, name: updatedUser.name, email: updatedUser.email }
          localStorage.setItem('user', JSON.stringify(stored))
        }
        toast.success('Profile updated successfully!')
        setCurrentPassword('')
        setNewPassword('')
        setConfirmNewPassword('')
      } else {
        setError(res.data.message || 'Update failed.')
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className='profile'>
      <div className="container profile__container">
        <Link to={`/myposts/${id}`} className='btn'>My Posts</Link>

        <div className="profile__details">
          <div className="avatar__wrapper">
            <div className="profile__avatar">
              <img src={avatarPreview || 'https://via.placeholder.com/150'} alt="Avatar" />
            </div>
            <form className='avatar__form' onSubmit={handleAvatarSubmit}>
              <input
                type="file"
                name='avatar'
                id='avatar'
                onChange={handleAvatarChange}
                accept='image/png,image/jpg,image/jpeg'
              />
              <label htmlFor="avatar"><FaEdit /></label>
              {avatar && (
                <button type='submit' className='profile__avatar-btn' disabled={isLoading}>
                  <FaCheck />
                </button>
              )}
            </form>
          </div>
          <h1>{name}</h1>

          <form className='form profile__form' onSubmit={handleDetailsSubmit}>
            {error && <p className='error-message'>{error}</p>}
            <input
              type="text"
              placeholder='Full Name'
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="email"
              placeholder='Email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder='Current Password'
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
            <input
              type="password"
              placeholder='New Password'
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <input
              type="password"
              placeholder='Confirm New Password'
              value={confirmNewPassword}
              onChange={(e) => setConfirmNewPassword(e.target.value)}
            />
            <button type='submit' className='btn primary' disabled={isLoading}>
              {isLoading ? 'Updating...' : 'Update Details'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default UserProfile
