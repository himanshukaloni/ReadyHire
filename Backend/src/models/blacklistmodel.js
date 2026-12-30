import mongoose from "mongoose";

const blcaklistschema = new mongoose.Schema({
          token:{
                    type:String
          }
}
)

const blcaklistmodel = mongoose.model('blacklisttoken',blcaklistschema);

export default blcaklistmodel;