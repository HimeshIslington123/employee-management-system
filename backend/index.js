import express from "express";
import { connectdb } from "./config/db.js";
import { Register_model } from "./model/employes.js";
import cors from "cors";
import bcrypt from "bcryptjs";  
import { registermodel } from "./model/register.js";

const app = express();
const port = 4000;

app.use(express.json());
app.use(cors());

const connectServer = async () => {
  try {
    await connectdb();
    console.log("Successfully connected to DB");
  } catch (error) {
    console.error(error);
  }
};

connectServer();

app.get("/checking", (req, res) => {
  console.log("Route working");
  
});

app.post("/register", async (req, res) => {
  const { email, number, name, location } = req.body;

  try {
    const checkName = await Register_model.findOne({ email });
    if (checkName) {
      return res.json({ message: "Email already " });
    }

    const save = await Register_model.create({ email, number, name, location });
    res.json({ message: "Successfully create" });
  } catch (error) {
    console.error(error);
    res.json({ message: "Error user" });
  }
});
app.post("/loginuser", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await registermodel.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Password does not match" });
    }

    res.status(200).json({ message: "Login successful" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});




app.delete("/delete", async (req, res) => {
  const { id } = req.body;
  try {
    const deleteUser = await Register_model.findByIdAndDelete(id);
    if (!deleteUser) {
      return res.json({ message: "User not found" });
    }
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    console.error(error);
    res.json({ message: "Error in delete" });
  }
});


app.put("/update/:id", async (req, res) => {
  const { id } = req.params;
  const { name, location, number,email } = req.body;

  try {
    const updatedUser = await Register_model.findByIdAndUpdate(
       id , { name, location, number,email }
    );
    res.json({ message: "User updated successfully" });
  } catch (error) {
    console.error(error);
    res.json({ message: "Error updating user" });
  }
});

app.get("/getall", async (req, res) => {
  try {
    const user = await Register_model.find();
    res.json(user);
  } catch (error) {
    console.error(error);
  }
});



app.post("/registeruser",async(req,res)=>{
  try{
     const {name,email,password}=req.body;
     const existingUser = await registermodel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }
  const encode=await bcrypt.hash(password,10);
  await registermodel.create({name,email,password:encode})
  res.json({message:"sucessfully register to the system"})
  }
  catch(error){
    res.json({message:"error in registering the user"})
  }
 
})
app.listen(port, () => {
  console.log(port);
});
