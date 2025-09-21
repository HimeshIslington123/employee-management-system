import mongoose from "mongoose";

const registertable=new mongoose.Schema({
    name:{type:String},
    email:{type:String,unique:true},
    password:{type:String}
})

export const registermodel=mongoose.model("registertable",registertable)