import express from "express"
import dotenv from "dotenv"
dotenv.config()
import cors from "cors"
import connectDB from "../config/Db.js"
import authRouters from "../routes/authRoutes.js"

const PORT = process.env.PORT

const app = express()
app.use(express.json())

app.use(cors())

connectDB()

app.get("/",(req,res)=>{
    res.json({message: "server is start"})
})

app.use("/api/auth",authRouters)

app.listen(PORT,()=>{
    console.log(`server is start on port ${PORT}`)
})