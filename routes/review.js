const express = require('express');
const router = express.Router({mergeParams: true});
const listing = require("../models/listing.js");
const Review = require("../models/review.js");
const wrapAsync = require("../utils/wrapAsync.js");
const expressError = require("../utils/ExpressError.js");
const {reviewSchema} = require("../schemas.js");


const validateReview = (req,res,next)=>{
  let {error} = reviewSchema.validate(req.body);
  if(error){
    let errMsg = error.details.map((el)=>el.message).join(",");
    throw new expressError(400,errMsg);
  }else {
    next();
  }
};

//post reviews route
router.post("/",
  validateReview,
  wrapAsync( async (req,res)=>{
  let Listing = await listing.findById(req.params.id);
  let newReview = new Review(req.body.review);

  Listing.reviews.push(newReview);
  await newReview.save();
  await Listing.save();
  res.redirect(`/listings/${Listing._id}`);
//   console.log(newReview);
}));

 //delete review route
router.delete("/:reviewId",
  wrapAsync(async (req,res)=>{
    let {id,reviewId} = req.params;
    //Mongo $pull operator removes from an existing array all instances of a value or values that match a specified condition.
    await listing.findByIdAndUpdate(id, {$pull:{reviews:reviewId}});
    await Review.findByIdAndDelete(reviewId);
    res.redirect(`/listings/${id}`); 
  })
);

module.exports = router;