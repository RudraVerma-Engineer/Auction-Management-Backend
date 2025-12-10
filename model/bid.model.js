import Joi from "joi";
import mongoose from "mongoose";

const bidSchema = new mongoose.Schema({
    bidder:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    },
    auction:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Auction",
    },
    offer:{
        type:Number,
        required:true
    },
    
},{
    timestamps:true
})

export const Bid = mongoose.model("Bid",bidSchema);
