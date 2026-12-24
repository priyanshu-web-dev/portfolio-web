import 'dotenv/config'
import {connectDB} from "./src/config/db.js"
import app from "./src/app.js"

const port = process.env.PORT || 1400

const startServer = async()=>{
  try{
    // connect database first
    // await connectDB()

    try {
    await connectDB();
    next();
  } catch (error) {
    console.error("DB error:", error.message);
    res.status(500).json({ success: false, message: "Database connection failed" });
  }

    // start Express Server
   app.listen(port,()=>{
  console.log(`server is running on : ${port}`)
     })
  }
  catch(error){
    console.error("server start failed :",error.message)

    process.exit(1)
  }
}

startServer()



