import jwt from "jsonwebtoken"

export const getRefreshToken = (id) =>{
   const token = jwt.sign(
    {id},
    process.env.refreshKey,
    {expiresIn:"7d"}
   )
   return token
}