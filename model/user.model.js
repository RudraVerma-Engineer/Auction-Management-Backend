import Joi from "joi";
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    username:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
        minlength:5
    }
})

export const User = mongoose.model("User", userSchema);

export const userSignupValidationSchema = Joi.object({
    name:Joi.string().trim().required(),
    username:Joi.string().trim().required(),
    password:Joi.string().min(5).trim().required(),
})

export const  userLoginValidationSchema= Joi.object({
    username:Joi.string().required(),
    password:Joi.string().min(5).required()
})