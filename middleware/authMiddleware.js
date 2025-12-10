import jwt from "jsonwebtoken";
import { User } from "../model/user.model.js";
import { AppError } from "../utils/AppError.js";

export async function authMiddleware(req, res, next) {
  try {
    const token = req.cookies.token;
    if (!token) throw new AppError(401, "No Authorization Provided");
    const jwtToken = jwt.verify(token, process.env.JWT_SECRET);
    if (!jwtToken) throw new AppError(400, "Invalid Token");
    const authUser = await User.findById(jwtToken.id);
    if (!authUser) throw new AppError(400, "user not found");
    req.authUser = authUser;
    next();
  } catch (err) {
    next(err);
  }
}
