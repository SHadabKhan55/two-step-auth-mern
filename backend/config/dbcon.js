const mongoose = require("mongoose")
async function connect() {
    try {
        
        await mongoose.connect("mongodb://127.0.0.1:27017/auth-2402e")
        console.log("db connect")
    } catch (error) {
        console.log("db connect failed: ",error)
        
    }
}

module.exports={
    connect
}