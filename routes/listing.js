const express = require('express');
const router = express.Router();
const listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const expressError = require("../utils/ExpressError.js");
const {listingSchema, reviewSchema} = require("../schemas.js");
const { isLoggedIn,isOwner} = require("../middleware.js");
//handle client side error
const validateListing = (req,res,next)=>{
  let {error} = listingSchema.validate(req.body);
  if(error){
    throw new expressError(400,error);
  }else {
    next();
  }
}

//index route
router.get("/", async (req, res) => {
  const allListings = await listing.find({});
  res.render("listings/index.ejs", { allListings });
});

//render create form
router.get("/new", isLoggedIn, (req, res) => {
  res.render("listings/new.ejs");
});

// create route
router.post(
  "/",
  validateListing,
  wrapAsync(async (req, res, next) => {
    // let { title, description } = req.body; //for gating all in object send dir
    // let listing = req.body.listing; // its return object
    const newListing = new listing(req.body.listing);
    newListing.owner = req.user._id;
    await newListing.save();
    req.flash("success","New Listing created!");
    res.redirect("/listings");
  }));

//Show Route
router.get("/:id",
  wrapAsync( async (req, res) => {
  let { id } = req.params;
  let Listing = await listing.findById(id).populate("reviews").populate("owner");
  if(!Listing){
    req.flash("error","Listing you requested for does not exist!");
    res.redirect("/listing");
  }
  console.log(Listing);
  
  res.render("listings/show.ejs", { Listing });
}));

// show edit route/form
router.get("/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(async (req, res) => {
  let { id } = req.params;
  let Listing = await listing.findById(id);
  req.flash("success","Listing edit!")
  res.render("listings/edit.ejs", { Listing });
}));

// update route
router.put("/:id",
  isLoggedIn,
  isOwner,
  validateListing,
  wrapAsync( async (req, res) => {
  let { id } = req.params;
  let Listing = await listing.findById(id);
  await listing.findByIdAndUpdate(id, { ...req.body.listing });
  req.flash("success","Listing Updated!")
  res.redirect(`/listings/${id}`);
}));
 
// delete route
router.delete("/:id", isLoggedIn, isOwner, async (req, res) => {
  let { id } = req.params;
  // let Listing = await listing.findById(id);
  await listing.findByIdAndDelete(id);
  req.flash("success","Listing deleted!")
  res.redirect("/listings");
});

module.exports = router;