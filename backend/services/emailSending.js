const nodemailer = require("nodemailer")

const transporter = nodemailer.createTransport({
    service:process.env.SERVICE,
    auth:{
     user:process.env.SYSTEM_EMAIL,
    pass:process.env.SYSTEM_PASS
    }
})

async function emailSend(email,subject,otp){
    await transporter.sendMail({
        from:process.env.SYSTEM_EMAIL,
        to:email,
        subject,
        html:`<h1>verify OTP ${otp} it will expire in 15 min</h1>`
    })
}

module.exports={
    emailSend
}