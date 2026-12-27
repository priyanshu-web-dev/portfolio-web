import express from "express"
import cors from "cors"
import cookieParser from 'cookie-parser'
import connectDB from "./config/db.js"

import healthRoute from "./routes/healthRoutes.js"
import authRoutes from "./routes/authRoutes.js"
import taskRoutes from "./routes/taskRoute.js"

const app = express()

app.use(express.json())
app.use(cookieParser())

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    // console.error("DB error:", error.message);
    res.status(500).json({ success: false, message: "Database connection failed", err:error.message});
  }
});

app.use(
  cors({
    origin:process.env.Frontend_Url,
    credentials:true
  })
)

app.use("/api/health",healthRoute)
app.use("/auth",authRoutes)
app.use("/api",taskRoutes)

app.get("/",(req,res)=>{
  res.status(200).json({
    sucess:true,
    message:"portfolio web is working api is working"
  })
})


export default app