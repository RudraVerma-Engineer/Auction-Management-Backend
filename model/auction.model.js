import Joi from "joi";
import mongoose from "mongoose";

const Category = [
  "luxury",
  "clothing",
  "furniture",
  "electronics",
  "vehicles",
  "art",
  "antiques",
  "jewelry",
  "real_estate",
  "sports",
  "books",
  "collectibles",
  "home_appliances",
  "toys",
  "musical_instruments",
  "industrial",
  "health_beauty",
  "others",
];
const auctionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  basePrice: {
    type: Number,
    min: 0,
    required: true,
  },
  category: {
    type: String,
    enum: Category,
    required: true,
  },
  time: {
    type: Date,
    required: true,
  },
  productImage: {
    type: String,
    minlength:3,
    required: true,
  },
  highestBid: {
    type: Number,
    min: 0,
    required:true,
  },
  highestBidder: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

export const Auction = mongoose.model("Auction", auctionSchema);

export const auctionCreationValidationSchema = Joi.object({
  title: Joi.string().trim().min(3).required(),
  description: Joi.string().trim().min(3).required(),
  basePrice: Joi.number().min(0).required(),
  category: Joi.string()
    .trim()
    .valid(...Category)
    .required(),
  time: Joi.date().greater('now').required(),
  productImage: Joi.string().min(3).required(),
  highestBid: Joi.number().min(0),
  highestBidder: Joi.string(),
  seller: Joi.string(),
});


export const auctionOfferValidationSchema = Joi.object({
  offer:Joi.number().min(0).required(),
  highestBidder:Joi.string(),
})