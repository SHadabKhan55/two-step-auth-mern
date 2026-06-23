import React from 'react'
import Register from './pages/Register'

import { createBrowserRouter, Router, RouterProvider } from 'react-router-dom'
import OtpVerify from './pages/OtpVerify'
import Login from './pages/Login'

const App = () => {
  const router = createBrowserRouter([
    {
      path:"/",
      element:<Register/>
    },
    {
      path:"/otp-verify",
      element:<OtpVerify/>
    },
    {
      path:"/login",
      element:<Login/>
    },
  ])
  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App