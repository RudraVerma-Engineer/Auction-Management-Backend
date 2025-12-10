import Router from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { bidOnAucion, userBid } from "../controller/bid.controller.js";

const bidRouter = Router();

bidRouter.post("/user/:id",authMiddleware,bidOnAucion);
bidRouter.get("/Auction",authMiddleware,userBid);

export {bidRouter};