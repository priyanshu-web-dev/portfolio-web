import bcrypt from "bcrypt"

import User from "../models/user.js"
import Refresh from "../models/refreshSession.js"
import { hashedToken, token } from "../utils/generateToken.js"
import { getDeviceName } from "../utils/getDevice.js"
import { getRefreshToken } from "../utils/refreshToken.js"
import { getAccessToken } from "../utils/accessToken.js"
import ForgotPassword from "../models/forgotPassword.js"
import { sendForgotPasswordMail } from "../services/forgotMail.js"

export const userLogin = async(req,res)=>{
  try{
       const{email,password} = req.body

       if(!email || !password){
        return res.status(400).json({
          sucess:false,
          msg:"email and password is now defiend!"
        })
       }

       const user = await User.findOne({email:email}).select("+password")

       if(!user){
        return res.status(400).json({
          sucess:false,
          msg:"something went wrong to find userLogin!"
        })
       }

       const matchPassword = await bcrypt.compare(password,user.password)

       if(!matchPassword){
        return res.status(400).json({
          sucess:false,
          msg:"user password not mached!"
        })
       }

       const refreshTokenExpiry = new Date(Date.now()+7*24*60*60*1000)
       
      //  const hashRefreshToken = hashedToken(token)
      const deviceName = getDeviceName(req.headers["user-agent"])
      const ipAddress = req.ip

       const userRefresh = new Refresh({
        refreshId:user._id,
        refreshExpiry:refreshTokenExpiry,
        device_id:token,
        device_name:deviceName,
        ip_address:ipAddress
       })

      //  await userRefresh.save()

      const accessToken = getAccessToken(user._id)
      const refreshToken = getRefreshToken()

      const hashedRefreshToken = hashedToken(refreshToken)

      userRefresh.refreshToken = hashedRefreshToken,
      await userRefresh.save()

      res.cookie("refreshToken",refreshToken,{
        httpOnly:true,
        secure:true,
        sameSite:"lax",
        maxAge:7*24*60*60*1000
      })

      res.status(200).json({
        sucess:true,
        msg:"the user have logged in sucessfully!",
        token:accessToken
      })
  }
  catch(error){
    return res.status(500).json({
      sucess:false,
      msg:error.message
    })
  }
}

export const userForgotPassword = async(req,res) =>{
  try{
       const{email}=req.body

       if(!email ){
        return res.status(400).json({
           sucess:false,
           msg:"email  is missing!"
        })
       }

       const normalizedEmail = email.trim().toLowerCase()

       const user = await User.findOne({email:normalizedEmail})

       if(!user){
        return res.status(400)({
          sucess:false,
          msg:"something went wrong to find user!"
        })
       }

       await ForgotPassword.deleteMany({forgot_id:user._id})

       const forgotHashToken = hashedToken(token)

       await ForgotPassword.create({
        forgot_id:user._id,
        forgotToken:forgotHashToken
       })

       const  forgot_url = `${process.env.CLIENT_URL}/auth/reset?token=${token}`

       await sendForgotPasswordMail({forgot_url,name:user.name,email:user.email})

       res.status(200).json({
        sucess:false,
        msg:"if everthing is good then forgot Mail have sent on your email!"
       })
  }
  catch(error){
    return res.status(500).json({
      sucess:false,
      msg:error.message
    })
  }
}

export const userResetPassword = async(req,res) =>{
  try{
    const {token}=req.query
    const{password}=req.body

    if(!token || !password){
      return res.status(400).json({
        sucess:false,
        msg:"token and password is missing!"
      })
    }

    const hashResetToken = hashedToken(token)

    const resetUser = await ForgotPassword.findOne({forgotToken:hashResetToken})

    if(!resetUser){
      return res.status(400).json({
        sucess:false,
        msg:"something went wrong to find resetUser!"
      })
    }

    if(!resetUser.forgotTokenExpiry || resetUser.forgotTokenExpiry<new Date()){
     
      await ForgotPassword.deleteOne(resetUser._id)

      return res.status(400).json({
        sucess:false,
        msg:"forgot token have expired so plese send again!"
      })
    }

    const user = await User.findOne({_id:resetUser.forgot_id})

    if(!user){
      return res.status(400).json({
        sucess:false,
        msg:"something went wrong to find user!"
      })
    }

    const HashPassword = await bcrypt.hash(password,12)

    await User.findByIdAndUpdate(user._id,{password:HashPassword},{new:true})

    await ForgotPassword.deleteMany(resetUser._id)

    res.status(200).json({
      sucess:false,
      msg:"user password have changed sucessfully!"
    })
  }
  catch(error){
    return res.status(500).json({
      sucess:false,
      msg:error.message
    })
  }
}
