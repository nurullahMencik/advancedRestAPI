const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const app = express()
const dbConnect = require("./config/db")



dotenv.config()
app.use(cors())
app.use(express.json())



const PORT = process.env.PORT || 5000

//routes
const authRoute=require("./routes/authRoute")
const postRoute=require("./routes/postRoute")

app.use("/api/auth",authRoute)
app.use("/api/post",postRoute)


app.listen(PORT,()=>{
    console.log(`server ${PORT} portunda çalışıyor`)
    dbConnect()
})