import mongoose from "mongoose";
const TodoSchema=new mongoose.Schema({
                values:String,
                times:String,
                update_ty:String,
                
},{
    collection: "TodoData",
    timestamps: true,
  })
const TodoModel=mongoose.model("Todo",TodoSchema)
export default TodoModel