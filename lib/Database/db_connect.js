import mongoose from "mongoose";

const connectDB=async()=>{
    try {
        await mongoose.connect("mongodb://localhost:27017/blogApp");
        console.log("Mongodb connection successfully");
        
    } catch (error) {
        console.log("Connection failed",error);
        
    }
}

export default connectDB;