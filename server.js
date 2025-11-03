import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import connectDB from './MODELS/db.js'
import userRoutes from './ROUTES/userRoutes.js'
import shopRoutes from './ROUTES/shopRoutes.js'
import cookieParser from "cookie-parser";


dotenv.config()
connectDB()
const app = express()

app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173",   // ✅ frontend ka URL
    credentials: true                   // ✅ agar cookies / tokens bhejne ho
}));
app.use(express.json()) 

app.use('/api/users', userRoutes)
app.use('/api/shop', shopRoutes)



const PORT = process.env.PORT || 5000
app.listen(PORT, ()=>{
    console.log(`Server running on PORT ${PORT}`)
})