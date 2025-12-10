import { Bid } from "../model/bid.model.js";
import { AppError } from "../utils/AppError.js";

export async function bidOnAucion(req, res, next) {
  try {
    const user = req.authUser;
    const auctionId = req.params.id;
    if (!auctionId) throw new AppError(404, "Auction Id required");
    const bids = await Bid.find({
      auction: auctionId,
    }).populate("bidder", "-password");
    return res.json({
      success: true,
      bids,
      message: "All Bids on auction",
    });
  } catch (err) {
    next(err);
  }
}

export async function userBid(req, res, next) {
  try {
    const user = req.authUser;
    const sort = req.query.sort;
    const order = req.query.order;
    const sortObj={};
    if(sort=="offer"){
        sortObj.offer= order =="desc" ? -1 : 1;
    }

    console.log()
    const auction = await Bid.find({
      bidder: user._id,
    }).populate({
        path:"auction",
        populate:{
            path:"highestBidder",
            select:{
                password:0
            }
        }
    }
    ).sort(sortObj);
    if(!auction)throw new AppError(404,"Bid Not Found")
    return res.json({
      success: true,
      auction: auction,
      message: "Bid Done By Logged User",
    });
  } catch (err) {
    next(err);
  }
}
