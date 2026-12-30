import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
          username:{
                    type:String,
                    require:true
          },
          email:{
                    type:String,
                    require:true
          },
          password:{
                    type:String
          }
})

const usermodel = mongoose.model('user',userSchema);
export default usermodel;