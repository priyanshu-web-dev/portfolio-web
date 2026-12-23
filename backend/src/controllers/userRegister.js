import User from "../models/user.js"
import Varification from "../models/varification.js"
import bcrypt from "bcrypt"
import {hashedToken, token } from "../utils/generateToken.js"
import {sendVarificationEmail} from "../services/varificationMail.js"

export const userRegister = async(req,res)=>{
  try{
    const {name,email,password,role} = req.body

    if(!name || !email || !password || !role){
      return res.status(400).json({
        sucess:false,
        msg:"all fields are required!"
      })
    }

     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email address",
      });
    }

    const existingUser = await User.findOne({email:email})

    if(existingUser){
      return res.status(404).json({
        sucess:false,
        msg:"email is already registered!"
      })
    }

    const hashedPassword =  await bcrypt.hash(password,12)

    const user = await User.create({
      name:name,
      email:email,
      password:hashedPassword,
      role:role
    })

    // const {token,hashedToken} =  generateToken()
    const hashToken = hashedToken(token)

    await Varification.create({
      varificationId:user._id,
      varificationToken:hashToken
    })

    const varification_url = `${process.env.CLIENT_URL}/auth/varify?token=${token}`

    await sendVarificationEmail({varification_url,
      name,email})

    res.status(201).json({
      sucess:true,
      msg:"the user have createdsucessfully!"
    })
  }
  catch(error){
    return res.status(500).json({
      sucess:false,
      msg:error.message
    })
  }
}

export const userVarify = async(req,res)=>{
  try{
    const{token} = req.query

    if(!token){
      return res.status(400).json({
          sucess:false,
          msg:"token is missing!"
      })
    }

    const varifyHashToken = hashedToken(token)

    const varifyUser = await Varification.findOne({varificationToken:varifyHashToken})

    if(!varifyUser){
      return res.status(400).json({
         sucess:false,
         msg:"the something went wrong!"
      })
    }

    if(varifyUser.emailIsVarify){
      return res.status(400).json({
        sucess:false,
        msg:"user is already varified!"
      })
    }

    if(!varifyUser.varificationTokenExpiry || varifyUser.varificationTokenExpiry<new Date()){
         varifyUser.varificationToken = null,
         varifyUser.varificationTokenExpiry = null,
         await varifyUser.save()

         return res.status(400).json({
          sucess:false,
          msg:"varification token have expired!"
         })
    }
    varifyUser.emailIsVarify=true,
    varifyUser.varificationToken=null,
    varifyUser.varificationTokenExpiry = null,
    await varifyUser.save()


    res.status(200).json({
      sucess:true,
      msg:"the user varification have sucessfully!"
    })
  }
  catch(error){
    return res.status(500).json({
      sucess:false,
      msg:error.message
    })
  }
}

export const resendVarificationMail = async(req,res) =>{
  try{
    const{email} = req.body

    if(!email){
      return res.status(400)({
        sucess:false,
        msg:"email is missing!"
      })
    }

    const user = await User.findOne({email:email})
    
    if(!user){
      return res.status(400).json({
        sucess:false,
        msg:"something went wrong to find user for the resend varificationMail"
      })
    }

    const varificationUser = await Varification.findOne({varificationId:user._id})

    if(!varificationUser){
      return res.status(400).json({
        sucess:false,
        msg:"something went wrong to find varification User!"
      })
    }

    if(varificationUser.emailIsVarify){
      return res.status(400).json({
        sucess:false,
        msg:"user is already varified!"
      })
    }

    const hashToken = hashedToken(token)
    const tokenExpiry = new Date(Date.now()+15*60*1000)

     await Varification.findOneAndUpdate({varificationId:user._id},{varificationToken:hashToken,varificationTokenExpiry:tokenExpiry})

     const varification_url = `${process.env.CLIENT_URL}/auth/varify?token=${token}`

     await sendVarificationEmail({varification_url,name:user.name,email:user.email})

     res.status(200).json({
      sucess:true,
      msg:"If everything is good then varification email have send in your email!"
     })
  }
  catch(error){
    return res.status(500).json({
      sucess:false,
      msg:error.message
    })
  }
}