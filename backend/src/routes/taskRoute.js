
import express from "express";

import { createTask, deleteTask, getAllTasks, getTask, updateTask } from "../controllers/taskController.js";

import { authFunc } from "../middlewares/authentication.js";

// import { validate } from "../middleware/validateMiddleware.js";

// import { createTaskSchema } from "../validators/taskValidator.js";

const router = express.Router();

// Create a new task
router.post("/createTask",authFunc,createTask)
router.get("/getAllTasks",authFunc,getAllTasks)
router.get("/getTask",authFunc,getTask)
router.patch("/updateTask",authFunc,updateTask)
router.delete("/deleteTask",authFunc,deleteTask)


export default router;
