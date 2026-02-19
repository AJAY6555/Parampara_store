import express from "express"
import dotenv from "dotenv"
dotenv.config()
import cors from "cors"
import connectDB from "../config/Db.js"
import authRouters from "../routes/authRoutes.js"
import cookieParser from "cookie-parser"

const PORT = process.env.PORT

const app = express()
app.use(express.json())
app.use(cookieParser())

app.use(cors(
     {
   origin: ["http://localhost:3000", "http://localhost:5173"],
  credentials: true
 }
))

connectDB()

app.get("/",(req,res)=>{
    res.json({message: "server is start"})
})

app.use("/api/auth",authRouters)

app.listen(PORT,()=>{
    console.log(`server is start on port ${PORT}`)
})