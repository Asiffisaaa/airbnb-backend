// models/Accommodation.js
import mongoose from "mongoose";

const accommodationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  location: { type: String, required: true },
  pricePerNight: { type: Number, required: true },
  images: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

const Accommodation = mongoose.model("Accommodation", accommodationSchema);

export default Accommodation;
