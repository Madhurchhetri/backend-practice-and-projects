import dotenv from 'dotenv'
dotenv.config()
import app from "./src/app.js";
import http from "http";
import { Server } from "socket.io";

import connectDB from "./src/config/db.js";
import initSocket from "./src/socket/socket.js"


const server = http.createServer(app);

// socket init
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

connectDB();

// socket call
initSocket(io);

server.listen(5000,()=>{
    console.log("server is runing on port 5000");
    
})