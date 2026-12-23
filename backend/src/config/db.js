import mongoose from "mongoose"

const connectDB  = async() =>{
  try{
      await mongoose.connect(process.env.MONGO_URL)
       console.log("database have connected")
  }
  catch(error){
    console.error(error.message)
  }
}

export default connectDB