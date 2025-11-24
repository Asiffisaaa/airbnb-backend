// routes/accommodationRoutes.js
import express from "express";
import {
  getAccommodations,
  getAccommodation,
  createAccommodation,
  updateAccommodation,
  deleteAccommodation
} from "../controllers/accommodationController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getAccommodations);
router.get("/:id", getAccommodation);

// Private routes (auth middleware will be added later)
router.post("/", createAccommodation);
router.put("/:id", updateAccommodation);
router.delete("/:id", deleteAccommodation);

export default router;
