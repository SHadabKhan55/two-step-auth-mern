import React from 'react'
import Register from './pages/Register'

import { createBrowserRouter, Router, RouterProvider } from 'react-router-dom'
import OtpVerify from './pages/OtpVerify'
import Login from './pages/Login'
import ForgetPassword from './pages/ForgetPassword'
import ResetPassword from './pages/ResetPassword'
import Home from './pages/Home'
import ProtectedRoute from './components/ProtectedRoute'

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
    {
      path:"/forget-password",
      element:<ForgetPassword/>
    },
    {
      path:"/reset-password",
      element:<ResetPassword/>
    },
    {
      path:"/home",
      element:(
        <ProtectedRoute>
          <Home/>
        </ProtectedRoute>
      )
    },
  ])
  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App