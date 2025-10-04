import express from "express";
import mongoose from "mongoose";
import {createServer} from "node:http";
import { Server } from "socket.io";
import cors from "cors";
import connectDB from "./database/db.js";
import {connectToSocket} from './controllers/socketManager.js'

import authRoutes  from "./routes/userAuth.js";

const app = express();
const server = createServer(app);
const io = connectToSocket(server);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended : true}));



app.use("/api/v1/users",authRoutes); // it is writen above to database connection..


connectDB();


const port = process.env.PORT || 8080;

server.listen(port , (req,res)=> {
    console.log("server running on port");
});
