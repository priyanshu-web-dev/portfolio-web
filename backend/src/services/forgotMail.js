import { transporter } from "../config/transporter.js";
import { forgotTemplate } from "../templates/forgotTemplate.js";

export const sendForgotPasswordMail = ({forgot_url,name,email})=>{
   const ForgotTemplate = forgotTemplate({forgot_url,name})

   const options = {
    from :process.env.SMTP_USER,
    to:email,
    subject:ForgotTemplate.subject,
    text:ForgotTemplate.text,
    html:ForgotTemplate.html
   }

   const forgotMail = transporter.sendMail(options)

   return forgotMail
}