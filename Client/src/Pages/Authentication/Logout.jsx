import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { logout } from '../../redux/userSlice'
import axios from 'axios'

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL

const Logout = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    const performLogout = async () => {
      try {
        await axios.get(`${BACKEND_URL}/logout`, { withCredentials: true })
      } catch (err) {
        // Logout locally even if server call fails
      }
      dispatch(logout())
      localStorage.removeItem('user')
      navigate('/login')
    }
    performLogout()
  }, [dispatch, navigate])

  return (
    <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>
      <p>Logging out...</p>
    </div>
  )
}

export default Logout
