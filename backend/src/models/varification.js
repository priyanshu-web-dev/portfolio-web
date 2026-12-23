import mongoose from "mongoose";

const varificationSchema = new mongoose.Schema({
  varificationId:{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required:true
  },
  emailIsVarify:{
    type:Boolean,
    required:true,
    default:false
  },
  varificationToken:{
    type: String
  },
  varificationTokenExpiry:{
    type:Date,
    default:()=>new Date(Date.now()+15*60*1000)
  }
})

const Varification = mongoose.model("varification",varificationSchema) 

export default Varification