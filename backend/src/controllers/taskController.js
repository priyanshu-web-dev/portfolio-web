
import Task from "../models/task.js";

export const createTask = async (req, res) => {
  try {
    // Get task information from the validated request body
    const {title, description, status, priority, dueDate, tags } = req.body;

    if( !title || !description || !status || !priority || !dueDate || !tags ){
      return res.status(400).json({
        sucess:false,
        msg:"something is missing to create task!"
      })
    }

    // Get the logged-in user's ID from authentication middleware
    const userId = req.user.id;

    // Create a new task in MongoDB
    const task = await Task.create({
      title,
      description,
      status,
      priority,
      dueDate,
      tags,
      owner: userId,
    });

    // Send successful response
    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: {
        task,
      },
    });

  } catch (error) {
    return res.status(500).json({
      sucess:false,
      msg:error.message
    })
  }
};

export const getAllTasks = async(req,res)=>{
  try{
    // console.log(req.user)
    const id = req.user._id

    const userTasks = await Task.find({owner:id})

        if(!userTasks){
      return res.status(404)({
        sucess:false,
        msg:"something went wrong to find the user tasks!"
      })
    }

    res.status(200).json({
      sucess:true,
      allTasks:userTasks
    })
  }
  catch(error){
    return res.status(500).json({
      sucess:false,
      msg:error.message
    })
  }
}

export const getTask = async(req,res)=>{
   try{
    const {id} = req.query

    const userTask = await Task.findOne({_id:id})

       if(!userTask){
      return res.status(404)({
        sucess:false,
        msg:"something went wrong to find the user task!"
      })
    }

    res.status(200).json({
      sucess:true,
      task:userTask
    })
   }
   catch(error){
    return res.status(500).json({
      sucess:false,
      msg:error.message
    })
   }
}

export const updateTask = async(req,res) =>{
  try{
    const {id} = req.query
    const{title,description,status,priority} = req.body

    const userTask = await Task.findOne({
      _id:id,
      owner:req.user._id
    })

       if(!userTask){
      return res.status(404).json({
        sucess:false,
        msg:"something went wrong to find the user task!"
      })
    }

     if(title !== undefined){ userTask.title = title}
     if(description !== undefined){ userTask.description = description}
     if(status !== undefined){ userTask.status = status}
     if(priority !== undefined){ userTask.priority = priority}

     await userTask.save()
 
     res.status(200).json({
      sucess:true,
      msg:"user task have updated sucessfully!",
      updatedTask:userTask
     })
  }
  catch(error){
    return res.status(500).json({
      sucess:false,
      msg:error.message
    })
  }
}

export const deleteTask = async(req,res) =>{
  try{
    const{id}=req.query

    if(!id){
      return res.status(400).json({
        sucess:false,
        msg:"task id is not defiend!"
      })
    }
    
    const task = await Task.findOne({
      _id:id,
      owner:req.user._id
    })

    if(!task){
      return res.status(404).json({
        sucess:false,
        msg:'something went wrong to find task!'
      })
    }

    await Task.findByIdAndDelete(id)

    res.status(200).json({
      sucess:true,
      msg:"tast have deleted sucessfully!",
      deletedTask:task
    })
  }
  catch(error){
    return res.status(500).json({
      sucess:false,
      msg:error.message
    })
  }
}