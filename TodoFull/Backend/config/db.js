import mongoose from "mongoose";
const ConnectedData=()=>{
    mongoose.connect("mongodb://127.0.0.1:27017/Todo").then(()=>console.log("Mongo Connected Successfully")).catch((err) => console.error(" MongoDB connection error:", err));
}
export default ConnectedData;