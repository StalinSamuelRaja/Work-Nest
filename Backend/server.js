import express from "express";
import cors from "cors";
import dotenv from "dotenv"
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js"
import taskRoutes from "./routes/taskRoutes.js"

dotenv.config()
const app= express();
app.use(cors({
  origin: "*"
}));
app.use(express.json());

app.use("/api/auth",authRoutes)
app.use("/api/tasks",taskRoutes)

connectDB();

app.get("/",(req,res)=>{
    res.send("Task Manger API is running...")
    console.log("Task Manger API is running...")
})

const PORT=process.env.PORT || 8000;

app.listen(PORT,()=>{
    console.log(`Server is running on Port ${PORT}`)
})