const express = require("express")
const { register, otpVerify, resendOtp } = require("../controller/loginController")
const router = express.Router()

router.post("/register",register)
router.post("/otp-verify",otpVerify)
router.post("/otp-resend",resendOtp)


module.exports={
    router
}