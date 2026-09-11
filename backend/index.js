require("dotenv").config()

const express = require("express")
const cors = require("cors")
const cookieParser = require("cookie-parser")

const { router } = require("./route/route")
const { connect } = require("./config/dbcon")

const app = express()

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

app.use(cookieParser())
app.use(express.json())

app.use(router)

connect()

const port = process.env.PORT

app.listen(port, () => {
    console.log(`server run on port ${port}`)
})