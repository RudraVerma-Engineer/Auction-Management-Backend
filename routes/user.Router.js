import Router from "express";
import { loginUser, signup } from "../controller/user.controller.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { validationMiddleware } from "../middleware/validationMIddlewareFactory.js";
import { userLoginValidationSchema, userSignupValidationSchema } from "../model/user.model.js";
 
const userRouter = Router();

userRouter.post("/signup",validationMiddleware(userSignupValidationSchema),signup);

userRouter.post("/login",validationMiddleware(userLoginValidationSchema),loginUser);

export {userRouter};
