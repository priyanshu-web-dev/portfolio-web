import mongoose from "mongoose"

const taskSchema = new mongoose.Schema({
  title:{
    type:String,
    required:[true,"task title is required"],
    trim:true,
    minlength:3,
    maxlength:100
  },
  description:{
    type:String,
    trim:true,
    maxlength:1000,
    default:""
  },
  status:{
    type:String,
    enum:["todo","in-progress","completed"],
    default:"todo"
  },
  priority:{
    type:String,
    enum:["low","medium","high"],
    default:"medium"
  },
  dueDate:{
    type:Date,
    default:null
  },
  tags:{
    type:[String],
    default:[]
  },
  owner:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"user",
    required:true
  }
},
{
  timestamps:true
});

// Helpful indexes for user-specific task queries
taskSchema.index({ owner: 1, createdAt: -1 });
taskSchema.index({ owner: 1, status: 1 });

const Task = mongoose.model("Task",taskSchema)

export default Task