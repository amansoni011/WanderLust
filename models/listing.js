const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js"); 
const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    set: (v) =>
      v === ""
        ? "https://imgs.search.brave.com/50T0ITh0iDHF2m5zpywyhRmjXYKBR_GIEJ7t8ZGv8fM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Z3N0YXRpYy5jb20v/bWFya2V0aW5nLWNt/cy9hc3NldHMvaW1h/Z2VzLzUwLzIyLzVl/NGExOTE4NGRhZDgx/MDk3M2RiZDMwYzg1/MjEvaG9tZXBhZ2Ut/aGVyby1pbWcucG5n/PW4tdzU3NC1oMzA1/LWZjcm9wNjQ9MSww/MDAwMDAwMGYyMGRm/ZmZmLXJ3"
        : v,
    default:
      "https://imgs.search.brave.com/50T0ITh0iDHF2m5zpywyhRmjXYKBR_GIEJ7t8ZGv8fM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Z3N0YXRpYy5jb20v/bWFya2V0aW5nLWNt/cy9hc3NldHMvaW1h/Z2VzLzUwLzIyLzVl/NGExOTE4NGRhZDgx/MDk3M2RiZDMwYzg1/MjEvaG9tZXBhZ2Ut/aGVyby1pbWcucG5n/PW4tdzU3NC1oMzA1/LWZjcm9wNjQ9MSww/MDAwMDAwMGYyMGRm/ZmZmLXJ3",
  },
  price: {
    type: Number,
    required: true,
  },
  location: {
    type: String,
  },
  country: {
    type: String,
  },
  reviews:[{
    type:Schema.Types.ObjectId,
    ref:"Review"
  }],
  owner:{
    type:Schema.Types.ObjectId,
    ref:"User"
  }
});

listingSchema.post("findOneAndDelete",async (listing)=>{
  if(listing){
    await Review.deleteMany({id:{$in:listing.reviews}});
  }
})  

const listing = mongoose.model("listing", listingSchema);
module.exports = listing;
