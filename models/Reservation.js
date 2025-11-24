// models/Reservation.js
import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },             // guest name
    email: { type: String, required: true },            // guest email
    location: { type: String, required: true },         // location reserved
    checkIn: { type: Date, required: true },            // check-in date
    checkOut: { type: Date, required: true },           // check-out date
    guests: { type: Number, required: true },           // number of guests
  },
  { timestamps: true } // auto add createdAt and updatedAt
);

const Reservation = mongoose.model("Reservation", reservationSchema);

export default Reservation;
    