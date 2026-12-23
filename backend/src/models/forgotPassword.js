import mongoose from "mongoose"

const forgotSchema = new mongoose.Schema({
   forgot_id:{
     type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required:true
   },
   forgotToken:{
    type:String,
    required:true
   },
   forgotTokenExpiry:{
    type:Date,
    default:()=>new Date(Date.now()+15*60*1000)
   }
})

const ForgotPassword = mongoose.model("forgotpassword",forgotSchema)

export default ForgotPassword