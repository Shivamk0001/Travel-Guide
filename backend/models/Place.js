import mongoose from "mongoose";

const placeSchema = new mongoose.Schema({
  title: String,
  description: String,
  location: String,
  image: String
});

export default mongoose.model("Place", placeSchema);