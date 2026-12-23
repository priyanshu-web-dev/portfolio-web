import crypto from "crypto"

// export const generateToken = ()=>{
//   const token = crypto.randomBytes(32).toString("hex");

//   const hashedToken = crypto .createHash("sha256").update(token).digest("hex");

//   return {token,hashedToken};
// }

export const token = crypto.randomBytes(32).toString("hex");

export const hashedToken =(token)=>{
   const hashToken = crypto.createHash("sha256").update(token).digest("hex");
   return hashToken
} 