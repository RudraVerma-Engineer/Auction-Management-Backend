import express from "express";
import "dotenv/config.js"
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import { userRouter } from "./routes/user.Router.js";
import { errorHandler } from "./middleware/errorHandler.js";
import auctionRouter from "./routes/auction.Router.js";
import { bidRouter } from "./routes/bidRouter.js";
const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/user",userRouter);
app.use("/auction",auctionRouter);
app.use("/bid",bidRouter);

app.use(errorHandler);



mongoose.connect(process.env.DB_URL).then(()=>{
    console.log("Database Connected");
    app.listen(process.env.PORT,()=>{
        console.log("Server connected");
    })
}).catch((err)=>{
    console.log("Error",err.message);
})