import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useDispatch } from 'react-redux';
import { login } from '../../redux/userSlice';

const Login = ({ url, setUser }) => {
  const dispatch = useDispatch();
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        dispatch(login(parsedUser));
      } catch (err) {
        console.error("Error parsing stored user:", err);
        localStorage.removeItem('user');
      }
    }
  }, [dispatch])

  const [userData, setUserData] = useState({
    email: "",
    password: "",
  })
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const changeInputHandler = (e) => {
    setUserData(prev => {
      return { ...prev, [e.target.name]: e.target.value }
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    if (!userData.email || !userData.password) {
      setError("Please fill in all fields")
      setIsLoading(false)
      return
    }

    try {
      const response = await axios.post(`${url}/login`, userData, {
        withCredentials: true
      })

      if (response.data && response.data.success) {
        toast.success(response.data.message || "Login successful!")
        
        if (response.data.data) {
          localStorage.setItem('user', JSON.stringify(response.data.data))
          console.log(response.data.data)
          dispatch(login(response.data.data.user))
          
          if (setUser) {
            setUser(response.data.data)
          }
        }
        
        navigate("/")
      } else {
        const errorMsg = response.data?.message || "Login failed"
        setError(errorMsg)
        toast.error(errorMsg)
      }

    } catch (err) {
      let errorMessage = "Login failed. Please try again."
      setError(errorMessage)
      toast.error(errorMessage)
      console.error("Login error:", err)

    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className='login'>
      <h2>Sign In</h2>

      <form onSubmit={handleSubmit} className='form register__form'>
        {error && <p className='error-message'>{error}</p>}

        <div className="form-group">
          <input
            type="email"
            name="email"
            value={userData.email}
            placeholder='Email'
            onChange={changeInputHandler}
            required
            disabled={isLoading}
          />
        </div>

        <div className="form-group">
          <input
            type="password"
            name="password"  // Fixed: changed from "pass" to "password"
            value={userData.password}
            placeholder='Password'
            onChange={changeInputHandler}
            required
            disabled={isLoading}
          />
        </div>

        <button
          type='submit'
          className='btn primary'
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <div className='loader-spinner'></div>
              <span style={{ marginLeft: '8px' }}>Logging in...</span>
            </>
          ) : "Login"}
        </button>

        <div className="form-links">
          <Link to="/forgot-password" className="forgot-password">
            Forgot Password?
          </Link>
        </div>

      </form>

      <small>
        Don't have an account? <Link to="/register">Register</Link>
      </small>
    </section>
  )
}

export default Login