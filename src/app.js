import express from "express";
import dotenv from "dotenv";
import productRoutes from "./routes/productRoute.js";
import { sucRes } from "./utils/response.js";
import connectDB from "./config/dbConnected.js";
import client from "./config/redis.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000

app.use(express.json())


app.get("/api/health", (req, res) => {
 sucRes(200 , true , "health is good", res)
});

app.use("/api/product" , productRoutes)



const startServer = async () => {
  try {
    await connectDB();

    try {
      await client.connect();
      console.log("Redis connected")
    } catch (err) {
      console.error("Redis connection failed:", err.message);
    }
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
  }
};

startServer();
