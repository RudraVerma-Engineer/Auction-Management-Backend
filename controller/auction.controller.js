import { Auction } from "../model/auction.model.js";
import { Bid } from "../model/bid.model.js";
import { AppError } from "../utils/AppError.js";

export async function createAuction(req, res, next) {
  try {
    const user = req.authUser;
    const body = req.body;
    const { title, description, category, basePrice, time, productImage } =
      body;
    const auction = await Auction.create({
      title: title,
      description: description,
      category: category,
      time,
      productImage,
      basePrice,
      highestBid: basePrice,
      seller: user._id,
    });
    return res.status(201).json({
      success: true,
      message: "Successfully created an auction",
      auction: auction,
    });
  } catch (err) {
    next(err);
  }
}

export async function bidAuction(req, res, next) {
  try {
    const user = req.authUser;
    const auctionData = req.body;
    const { offer } = auctionData;
    const auctionId = req.params.id;
    const auctions = await Auction.findById(auctionId);
    if (!auctions) throw new AppError(403, "Auction not found");
    if (
      !offer ||
      offer <= 0 ||
      !Number.parseInt(offer) ||
      offer <= auctions.highestBid
    )
      throw new AppError(400, "Invalid Offer");
    const updateAuction = await Auction.findByIdAndUpdate(
      auctionId,
      {
        highestBid: offer,
        highestBidder: user._id,
      },
      { new: true }
    );
    const BidPlaced = await Bid.create({
      bidder: user._id,
      auction: auctionId,
      offer: offer,
    });
    return res.json({
      success: true,
      updateAuction: updateAuction,
      bid: BidPlaced,
      message: "Bid offered Successfully",
    });
  } catch (err) {
    next(err);
  }
}

//get=> auction?sort=highestBid&order=desc&q=dehradun&category=electronics

export async function getAuctions(req, res, next) {
  try {
    const { sort, order, q, category } = req.query;
    const sortObj = {};
    if (sort == "highestBid") {
      sortObj.highestBid = order == "desc" ? -1 : 1;
    }
    const filterObj = {};
    if(category){
      filterObj.category=category;
    }
    if(q){
      filterObj.title={
        $regex:q,
        $options:"i"
      }
    }
    const auctions = await Auction.find(
      filterObj
    ).sort(sortObj);
    res.json({
      success: true,
      data: auctions,
    });
  } catch (err) {
    next(err);
  }
}
