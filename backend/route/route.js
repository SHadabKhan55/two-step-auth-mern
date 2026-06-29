const express = require("express")
const {
    register,
    otpVerify,
    resendOtp,
    login,
    forgotPassword,
    resetPassword
} = require("../controller/loginController")

const router = express.Router()

router.post("/register", register)
router.post("/otp-verify", otpVerify)
router.post("/otp-resend", resendOtp)
router.post("/login", login)
router.post("/forgot-password", forgotPassword)
router.post("/reset-password", resetPassword)


module.exports = {
    router
}