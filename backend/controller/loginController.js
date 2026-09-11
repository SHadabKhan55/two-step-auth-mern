const { User } = require("../model/User")
const bcrypt = require("bcrypt")
const { otpGen } = require("../services/otpGenerate")
const { Otp } = require("../model/Otp")
const { emailSend } = require("../services/emailSending")
const { setUser } = require("../services/auth")

async function register(req, res) {
    try {
        const { name, email, password } = req.body

        const userExist = await User.findOne({ email })
        if (userExist) {
            return res.status(400).json({
                success: false,
                msg: "user already registered"
            })
        }

        const hashPassword = await bcrypt.hash(password, 10)

        req.body.password = hashPassword
        const user = await User.create(req.body)

        const otp = otpGen()
        await Otp.deleteMany({
            user_id: user._id,
            type: "register"
        })

        await Otp.create({
            user_id: user._id,
            otp,
            type: "register",
            expireAt: Date.now() + 15 * 60 * 1000
        })

        await emailSend(email, "Verify Register OTP", otp)

        return res.status(201).json({
            success: true,
            msg: "account created successfull",
            user: user
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            msg: "internal server error"
        })
    }
}

async function otpVerify(req, res) {
    try {
        const { otp, userId, type } = req.body
        
        const user = await User.findById({ _id: userId })
        if (!user) {
            return res.status(404).json({
                success: false,
                msg: "user not found"
            })
        }

        const otpVerify = await Otp.findOne({
            user_id: userId,
            otp,
            type
        })

        if (!otpVerify) {
            return res.status(400).json({
                success: false,
                msg: "invalid otp"
            })
        }

        if (otpVerify.expireAt < Date.now()) {
            return res.status(400).json({
                success: false,
                msg: "otp expire"
            })
        }

        if (type === "register") {
            user.emailVarified = true
            await user.save()
        }

        if (type === "forget-password") {

            user.passwordResetAllowed = true
            await user.save()
        }

        if (type === "login") {

            const token = setUser(user)

            res.cookie("uid", token, {
                httpOnly: true,
                maxAge: 7 * 60 * 60 * 1000 // 7 hr
            });
        }

        await Otp.deleteMany({
            user_id: userId,
            type
        })

        return res.status(200).json({
            success: true,
            msg: "otp verify"
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            msg: "internal server"
        })
    }

}

async function resendOtp(req, res) {
    try {
        const { userId, type } = req.body

        const user = await User.findById({ _id: userId })
        if (!user) {
            return res.status(404).json({
                success: false,
                msg: "user not found"
            })
        }
        await Otp.deleteMany({
            _id: userId,
            type
        })

        const otp = otpGen()

        await Otp.create({
            user_id: user._id,
            otp,
            type: "register",
            expireAt: Date.now() + 15 * 60 * 1000
        })

        await emailSend(user.email, "Resend Register OTP", otp)

        return res.status(200).json({
            success: true,
            msg: "resend otp successfull"
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            msg: "internal server error"
        })

    }
}

async function forgotPassword(req, res) {
    try {
        const { email } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                msg: "user not found"
            });
        }

        await Otp.deleteMany({
            user_id: user._id,
            type: "forget-password"
        });

        const otp = otpGen();

        await Otp.create({
            user_id: user._id,
            otp,
            type: "forget-password",
            expireAt: Date.now() + 15 * 60 * 1000
        });

        await emailSend(
            email,
            "Reset Password OTP",
            otp
        );

        return res.status(200).json({
            success: true,
            msg: "otp sent successfully",
            user
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            msg: "internal server error"
        });
    }
}

async function resetPassword(req, res) {
    try {
        const { userId, newPassword } = req.body;

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                msg: "user not found"
            });
        }

        if (!user.passwordResetAllowed) {
            return res.status(400).json({
                success: false,
                msg: "OTP verification required"
            });

        }
        const hashPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashPassword;
        user.passwordResetAllowed = false

        await user.save();

        return res.status(200).json({
            success: true,
            msg: "password reset successfully"
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            msg: "internal server error"
        });
    }
}

async function login(req, res) {
    try {
        const { email, password } = req.body

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "invalid email"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "wrong password"
            })
        }

        const otp = otpGen()
        await Otp.deleteMany({
            user_id: user._id,
            type: "login"
        })
        await Otp.create({
            user_id: user._id,
            otp,
            type: "login",
            expireAt: Date.now() + 15 * 60 * 1000
        })

        await emailSend(email, "Verify login OTP", otp)

        return res.status(200).json({
            success: true,
            msg: "login successfull",
            user: user
        })



    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            msg: "internal server error",

        })

    }
}

function isUserLogin(req, res) {
    console.log(req.user)
    return res.status(200).json({
        success: true,
        message: "login successfull"
    })
}

function logout(req,res) {
    
    res.clearCookie("uid");

    return res.status(200).json({
        success: true,
        message: "Logout successful"
    });
}

module.exports = {
    register,
    otpVerify,
    resendOtp,
    login,
    forgotPassword,
    resetPassword,
    isUserLogin,
    logout,
}