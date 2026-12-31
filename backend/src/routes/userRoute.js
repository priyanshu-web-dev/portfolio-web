
import express from "express";

import {  getUser } from "../controllers/userController.js";

import { authFunc } from "../middlewares/authentication.js";


const router = express.Router();


router.get("/getUser",authFunc,getUser)
// router.patch("/updateTask",authFunc,updateTask)
// router.delete("/deleteTask",authFunc,deleteTask)


export default router;
