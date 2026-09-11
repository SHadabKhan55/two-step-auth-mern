import React, { useState } from 'react'
import axios from "axios"
import { useLocation, useNavigate } from 'react-router-dom'
const OtpVerify = () => {
  const [otp, setOtp] = useState("")
  const navigate = useNavigate()
  const location = useLocation()
  const { userId, type } = location.state
  
  async function handleSubmit(e) {
    e.preventDefault()
    try {
      const res = await axios.post(
        "http://localhost:500/otp-verify",
        {
          otp,
          userId,
          type
        },
        {
          withCredentials: true
        }
      )
      if (type === "register") {

        if (res.data.success) {
          navigate("/login")
        }
      } else if (type === "forget-password") {
        if (res.data.success) {
          navigate("/reset-password", {
            state: {
              userId
            }
          })
        }
      }
      else if (type === "login") {
        if (res.data.success) {
          navigate("/home")
        }
      }
    } catch (error) {
      console.log(error)
    }
  }
  async function handleResendOtp() {
    try {
      const res = await axios.post("http://localhost:500/otp-resend", {
        userId,
        type
      })
      if (res.data.success) {

        alert("otp resend")
      }

    } catch (error) {
      console.log(error)
    }
  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="otp"
          onChange={e => setOtp(e.target.value)}
          value={otp}
        />
        <button>verify</button>
      </form>
      <button onClick={handleResendOtp}>Resend OTP</button>
    </div>
  )
}

export default OtpVerify