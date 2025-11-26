// routes/accommodationRoutes.js
import express from "express";
import {
  getAccommodations,
  getAccommodation,
  createAccommodation,
  updateAccommodation,
  deleteAccommodation,
  getUniqueLocations
} from "../controllers/accommodationController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes (specific first)
router.get("/locations", getUniqueLocations);
router.get("/", getAccommodations);
router.get("/:id", getAccommodation);

// Private routes (auth will be added later)
router.post("/", createAccommodation);
router.put("/:id", updateAccommodation);
router.delete("/:id", deleteAccommodation);

export default router;
