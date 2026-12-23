import jwt from "jsonwebtoken"
import User from "../models/user.js"

export const authFunc = async(req,res,next) =>{
  try{
    const authHeader = req.headers.authorization

    if(!authHeader){
      return res.status(400).json({
        sucess:false,
        msg:"authorization header is missing !"
      })
    }
    const token = authHeader.split(" ")[1]

    if(!token){
      return res.status(400).json({
        sucess:false,
        msg:"the token is  missing from the authHeader"
      })
    }

    const decoded =  jwt.verify(
      token,
      process.env.accessKey
    )

    const user = await User.findOne({_id:decoded.id})

    if(!user){
      return res.status(401).json({
        sucess:false,
        msg:"user not found for this token!"
      })
    }

    req.user = user

    next()
  }
  catch(error){
    return res.status(400).json ({
      sucess:false,
      msg:error.message
    })
  }
}