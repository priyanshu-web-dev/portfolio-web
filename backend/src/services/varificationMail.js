import {transporter} from "../config/transporter.js"
import {varificationTemplate } from "../templates/varificationTemplate.js"


export const sendVarificationEmail = async({varification_url,name,email})=>{
const varificationTemplateUser = await varificationTemplate({varification_url,name})

const options = {
  from :process.env.SMTP_USER,
  to:email,
  subject:varificationTemplateUser.subject,
  text:varificationTemplateUser.text,
  html:varificationTemplateUser.html
}

const varifyEmail = await transporter.sendMail(options)

  return varifyEmail
}