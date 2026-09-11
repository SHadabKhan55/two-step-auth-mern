import axios from 'axios'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate()
  async function handleLogout() {
    try {
      const res = await axios.post("http://localhost:500/logout",{},{
        withCredentials:true
      })
      if(res.data.success){
        navigate("/login")
      }
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <div>
      <button onClick={handleLogout}>Logout</button>
      Home
      </div>
  )
}

export default Home