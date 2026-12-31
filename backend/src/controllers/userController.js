
// export const getAllTasks = async(req,res)=>{
//   try{
//     // console.log(req.user)
//     const id = req.user._id



//     const userTasks = await Task.find({owner:id})

//         if(!userTasks){
//       return res.status(404)({
//         sucess:false,
//         msg:"something went wrong to find the user tasks!"
//       })
//     }

//     res.status(200).json({
//       sucess:true,
//       allTasks:userTasks
//     })
//   }
//   catch(error){
//     return res.status(500).json({
//       sucess:false,
//       msg:error.message
//     })
//   }
// }

import User from "../models/user.js"

export const getUser = async(req,res)=>{
   try{
    const  id = req.user._id

    console.log(req.user)
    const findUser = await User.findById(id)

       if(!findUser){
      return res.status(404).json({
        sucess:false,
        msg:"something went wrong to find the user task!"
      })
    }

    res.status(200).json({
      sucess:true,
      user:findUser
    })
   }
   catch(error){
    return res.status(500).json({
      sucess:false,
      msg:error.message
    })
   }
}

// export const updateTask = async(req,res) =>{
//   try{
//     const {id} = req.query
//     const{title,description,status,priority} = req.body

//     const userTask = await Task.findOne({
//       _id:id,
//       owner:req.user._id
//     })

//        if(!userTask){
//       return res.status(404).json({
//         sucess:false,
//         msg:"something went wrong to find the user task!"
//       })
//     }

//      if(title !== undefined){ userTask.title = title}
//      if(description !== undefined){ userTask.description = description}
//      if(status !== undefined){ userTask.status = status}
//      if(priority !== undefined){ userTask.priority = priority}

//      await userTask.save()
 
//      res.status(200).json({
//       sucess:true,
//       msg:"user task have updated sucessfully!",
//       updatedTask:userTask
//      })
//   }
//   catch(error){
//     return res.status(500).json({
//       sucess:false,
//       msg:error.message
//     })
//   }
// }

// export const deleteTask = async(req,res) =>{
//   try{
//     const{id}=req.query

//     if(!id){
//       return res.status(400).json({
//         sucess:false,
//         msg:"task id is not defiend!"
//       })
//     }
    
//     const task = await Task.findOne({
//       _id:id,
//       owner:req.user._id
//     })

//     if(!task){
//       return res.status(404).json({
//         sucess:false,
//         msg:'something went wrong to find task!'
//       })
//     }

//     await Task.findByIdAndDelete(id)

//     res.status(200).json({
//       sucess:true,
//       msg:"tast have deleted sucessfully!",
//       deletedTask:task
//     })
//   }
//   catch(error){
//     return res.status(500).json({
//       sucess:false,
//       msg:error.message
//     })
//   }
// }