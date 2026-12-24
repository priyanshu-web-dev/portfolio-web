import 'dotenv/config'

import app from "./src/app.js"

const port = process.env.PORT || 1400

const startServer = async()=>{
  try{
    // await connectDB()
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



