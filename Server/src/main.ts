import dotenv from "dotenv";
dotenv.config();
console.log(process.env.GROQ_API_KEY);
import app from './app'
import http from 'http'
import { connectDB } from "./config/db";
import { connectRedis } from "./config/redis";

const PORT = process.env.PORT;

const startServer = async () => {
    try {
        await connectDB();
        await connectRedis();
        
        const server = http.createServer(app);
        server.listen(PORT, () => {
        console.log(`Server listening on port http://localhost:${PORT}`);
        });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();