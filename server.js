import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import contentRoutes from "./routes/contentRoutes.js";
import authRoutes from "./routes/authRoutes.js"


dotenv.config();

connectDB()

const app = express()

app.use(cors())
app.use(express.json())
app.use("/api/content", contentRoutes);
app.use("/api/auth", authRoutes)


app.get("/", (req, res) => {
    res.json({ message: "Server is running" })
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
});