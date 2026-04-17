import app from "./app"
import connectDB from "./config/db";

import dotenv from "dotenv";
dotenv.config();

const PORT = process.env.PORT || 3000;

// ✅ Connect DB first
connectDB();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})