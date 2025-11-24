// routes/reservationRoutes.js
import express from "express";
import {
  getReservations,
  getReservation,
  createReservation,
  updateReservation,
  deleteReservation
} from "../controllers/reservationController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// PROTECTED ROUTES
router.get("/", protect, getReservations);
router.get("/:id", protect, getReservation);
router.post("/", protect, createReservation);
router.put("/:id", protect, updateReservation);
router.delete("/:id", protect, deleteReservation);

export default router;
