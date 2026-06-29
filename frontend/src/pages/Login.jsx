import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState({

    email: "",
    password: "",
  })
  function handleChange(e) {
    const { name, value } = e.target
    setUser({
      ...user,
      [name]: value
    })

  }

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      alert("login successfull")
    } catch (error) {
      console.log(error)
    }

  }

  function handleForgetPassword() {
    try {

    } catch (error) {
      console.log(error)

    }
  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="">Email</label><br />
        <input type="email" name="email" id="" onChange={handleChange} /><br />
        <label htmlFor="">Password</label><br />
        <input type="password" name="password" id="" onChange={handleChange} /><br />
        <button>Login</button>
      </form>
      <br />
      <Link to="/">create account</Link><br />
      <Link to="/forget-password">Forget Password</Link><br />
      
    </div>
  )
}

export default Login