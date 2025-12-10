import Router from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { auctionCreationValidationSchema, auctionOfferValidationSchema } from "../model/auction.model.js";
import { bidAuction, createAuction, getAuctions } from "../controller/auction.controller.js";
import { validationMiddleware } from "../middleware/validationMIddlewareFactory.js";

const auctionRouter = Router();

auctionRouter.post("/create",authMiddleware,validationMiddleware(auctionCreationValidationSchema),createAuction);
auctionRouter.patch("/offer/:id",authMiddleware,validationMiddleware(auctionOfferValidationSchema),bidAuction)
auctionRouter.get("/",getAuctions);

export default auctionRouter;
