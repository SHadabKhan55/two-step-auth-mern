const express = require("express")
const {
    register,
    otpVerify,
    resendOtp,
    login,
    forgotPassword,
    resetPassword,
    isUserLogin,
    logout
} = require("../controller/loginController")
const { checkUserLogin } = require("../middleware/checkLogin")

const router = express.Router()

router.post("/register", register)
router.post("/otp-verify", otpVerify)
router.post("/otp-resend", resendOtp)
router.post("/login", login)
router.post("/forgot-password", forgotPassword)
router.post("/reset-password", resetPassword)
router.get("/check-login",checkUserLogin, isUserLogin)
router.post("/logout", logout)


module.exports = {
    router
}