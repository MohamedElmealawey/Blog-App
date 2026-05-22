import React, { useState } from 'react'
import {Link, useNavigate} from "react-router-dom"
import axios from "axios"
import {toast} from "react-toastify"

const Register = ({url}) => {
  const [error,setError]=useState("");
  const [isLoading,setIsLoading]=useState(false);
  const navigate=useNavigate();
  const [userData,setUserData]=useState({
    name:"",
    email:"",
    password:"",
    confirmPassword:""
  })

  const changeInputHandler=(e)=>{
    setUserData(prev=>{
      return {...prev,[e.target.name]:e.target.value}
    })
  }

  const handleSubmit=async(e)=>{
    e.preventDefault();
    setError("");
    setIsLoading(true);
    
    // Basic validation
    if(userData.password !== userData.confirmPassword) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }
    
    if(userData.password.length < 6) {
      setError("Password must be at least 6 characters");
      setIsLoading(false);
      return;
    }
    
    try{
      const response=await axios.post(`${url}/register`,{
        name: userData.name,
        email: userData.email,
        password: userData.password
      });

      if(response.data && response.data.success) {
        toast.success(response.data.message || "Registration successful!");
        navigate("/login");
      } else {
        const errorMsg = response.data?.message || "Registration failed";
        setError(errorMsg);
        toast.error(errorMsg);
      }
      
    }catch(err){
      setError(err.message);
      toast.error(err.message);
      console.error("Registration error:", err);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className='register'>
        <h2>Sign Up</h2>

        <form onSubmit={handleSubmit} className='form register__form'>
          {error && <p className='error-message'>{error}</p>}
          
          <div className="form-group">
            <input 
              type="text" 
              name="name" 
              value={userData.name} 
              placeholder='Full Name' 
              onChange={changeInputHandler} 
              required
              disabled={isLoading}
            />
          </div>
          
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
              name="password" 
              value={userData.password} 
              placeholder='Password' 
              onChange={changeInputHandler} 
              required 
              minLength={6}
              disabled={isLoading}
            />
          </div>
          
          <div className="form-group">
            <input 
              type="password" 
              name="confirmPassword" 
              value={userData.confirmPassword} 
              placeholder='Confirm Password' 
              onChange={changeInputHandler} 
              required 
              minLength={6}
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
                <span style={{marginLeft: '8px'}}>Registering...</span>
              </>
            ) : "Register"}
          </button>

        </form>
        
        <small>
          Already have an account? <Link to={"/login"}>Sign in</Link>
        </small>
    </section>
  )
}

export default Register