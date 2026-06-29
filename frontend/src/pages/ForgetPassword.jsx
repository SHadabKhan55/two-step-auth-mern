import React, { useState } from 'react'
import axios from "axios"
import { useLocation, useNavigate } from 'react-router-dom'
const ForgetPassword = () => {
    const [email,setEmail] = useState("")
    const navigate = useNavigate()
   
    async function handleSubmit(e) {
      e.preventDefault()
      try {
        const res = await axios.post("http://localhost:500/forgot-password",{email})
    if(res.data.success){
        navigate("/otp-verify",{
            state:{
               userId:res.data.user._id,
               type:"forget-password" 
            }
        })
    }
      } catch (error) {
        console.log(error)
      }
    }
  
  return (
    <div>
        
        <form onSubmit={handleSubmit}>
            <h2>Forget password</h2>
            <input
             type="email"
              name="email"
              onChange={e => setEmail(e.target.value)}
              value={email} 
              placeholder='example@gmail.com'
             />
             <button>send</button>
        </form>
       
    </div>
  )
}

export default ForgetPassword