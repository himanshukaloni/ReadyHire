import mongoose from  "mongoose";
import config from "./config.js";

 const connectDB = async function(){
          try {
                    await mongoose.connect(config.MONGO_URI);
                    console.log("Database connected")
          } catch (error) {
                    console.log("Database error")
                    
          }
}
export default connectDB;