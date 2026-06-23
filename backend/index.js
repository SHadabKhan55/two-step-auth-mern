require("dotenv").config()
const express = require("express")
const { router } = require("./route/route")
const { connect } = require("./config/dbcon")
const cors = require("cors")
const app = express()
app.use(cors({
    origin:"*"
}))
app.use(express.json())
app.use(router)
connect()
const port = process.env.PORT
app.listen(port,() => console.log(`server run on port ${port}`))