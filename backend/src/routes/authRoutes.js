import express from "express"
import { resendVarificationMail, userRegister, userVarify } from "../controllers/userRegister.js"
import { userForgotPassword, userLogin, userResetPassword } from "../controllers/userLogin.js"

const router = express.Router()

router.post("/register",userRegister)
router.get("/varify",userVarify)
router.post("/resendMail",resendVarificationMail)

router.post("/login",userLogin)
router.post("/forgot",userForgotPassword)
router.post("/reset",userResetPassword)

export default router