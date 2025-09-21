import mongoose from "mongoose";
const Register_scheme=new mongoose.Schema({
    name:{type:String},
     location:{type:String},
      number:{type:String},
       email:{type:String},

})
export const Register_model = mongoose.model("register", Register_scheme);