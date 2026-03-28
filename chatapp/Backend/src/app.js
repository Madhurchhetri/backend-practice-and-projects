import express from 'express'
import authRoutes from "./routes/auth.routes.js";
import cors from "cors";
import chatRoutes from './routes/chat.routes.js';

const app = express()

app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/chat",chatRoutes)

export default app