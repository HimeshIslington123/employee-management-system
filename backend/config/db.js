import mongoose from "mongoose"

export const connectdb=async()=>{
    try{
        const connection=await mongoose.connect(  "mongodb+srv://brandlktm:Ktmnp%40122@cluster0.gqfiqft.mongodb.net/mydbname?retryWrites=true&w=majority")
        console.log("Connected successfully")
    }
    catch(error){
        console.log(error)
    }

}