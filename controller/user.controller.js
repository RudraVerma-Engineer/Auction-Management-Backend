import bcrypt from "bcrypt";
import { AppError } from "../utils/AppError.js";
import { User } from "../model/user.model.js";
import jwt from "jsonwebtoken";
export async function signup(req, res, next) {
  try {
    const body = req.body;
    const { name, username, password } = body;
    const hashPassword = await bcrypt.hash(password?.trim(), 10);
    if (!hashPassword) throw new AppError(500, "Not able hash Password");
    const createdUser = await User.create({
      name: name?.trim(),
      username: username?.trim(),
      password: hashPassword,
    });
    if (!createdUser)
      throw new AppError(400, "Bad Request not able to create a admin");
    const jwtToken = jwt.sign({ id: createdUser._id }, process.env.JWT_SECRET);
    if (!jwtToken) throw new AppError(500, "Jwt token not form");
    return res.cookie("token", jwtToken).status(201).json({
      success: true,
      user: createdUser,
      message: "User Created Successfully",
    });
  } catch (err) {
    next(err);
  }
}

export async function loginUser(req, res, next) {
  try {
    const body = req.body;
    const { name, username, password } = body;

    const user = await User.findOne({
      username: username,
    });
    if (!user) {
      throw new AppError(400, "Invalid username");
    }
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      throw new AppError(403, "Forbidden Invalid Password");
    }
    const jwtToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    if (!jwtToken) {
      throw new AppError(500, "Not Able to create Token");
    }
    return res.cookie("token", jwtToken).json({
      success: true,
      token: jwtToken,
    });
  } catch (err) {
    next(err);
  }
}
