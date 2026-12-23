import mongoose from "mongoose"

const refreshSchema = new mongoose.Schema({
  refreshId:{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required:true
  },
  refreshToken:{
    type:String,
    required:true,
    unique:true
  },
  refreshExpiry:{
    type:Date,
    required:true
  },
  device_id:{
    type:String,
    required:true
   },
  device_name:{
    type:String,
    required:true
   },
  ip_address:{
    type:String,
    required:true
   }
})

const Refresh = mongoose.model("refresh",refreshSchema)

export default Refresh