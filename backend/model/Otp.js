const mongoose = require("mongoose")

const otpSchema = new mongoose.Schema({
    user_id:{
        type:mongoose.Schema.Types.ObjectId,
        required:true
    },
    otp:{
        type:String,
        required:true
    },
    type:{
        type:String,
        enum:["register","login","forget-password"],
        required:true
    },
    expireAt:{
        type:Date,
        required:true,
        expires:0

    }

})

const Otp = mongoose.model("otps",otpSchema)

module.exports={
    Otp
}