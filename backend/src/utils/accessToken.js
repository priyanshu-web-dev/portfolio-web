import jwt from "jsonwebtoken"

export const getAccessToken = (id) =>{
   const token = jwt.sign(
    {id},
    process.env.accessKey,
    {expiresIn:"15m"}
   )
   return token
}