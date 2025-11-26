// controllers/accommodationController.js
import Accommodation from "../models/Accommodation.js";

// @desc    Get all accommodations
// @route   GET /api/accommodations
// @access  Public
// Get all accommodations with optional filters
// GET ALL ACCOMMODATIONS (with optional filters)
// GET ALL ACCOMMODATIONS (with optional filters + pagination)
// GET ALL ACCOMMODATIONS (with optional filters + pagination + amenities)
// GET ALL ACCOMMODATIONS (with filters + pagination + sorting)
export const getAccommodations = async (req, res) => {
  try {
    const { location, minPrice, maxPrice, amenities, page = 1, limit = 10, sort } = req.query;

    let filter = {};

    // -----------------------
    // 1️ FILTER: Location
    // -----------------------
    if (location) {
      filter.location = { $regex: new RegExp(location, "i") }; // case-insensitive match
    }

    // -----------------------
    // 2️ FILTER: Price Range
    // -----------------------
    if (minPrice) {
      filter.price = { ...filter.price, $gte: Number(minPrice) };
    }
    if (maxPrice) {
      filter.price = { ...filter.price, $lte: Number(maxPrice) };
    }

    // -----------------------
    // 3️ FILTER: Amenities (multiple possible)
    // /api/accommodations?amenities=WiFi,Parking
    // -----------------------
    if (amenities) {
      const amenitiesArray = amenities.split(",").map(a => a.trim());
      filter.amenities = { $all: amenitiesArray };
    }

    // -----------------------
    // 4️⃣ PAGINATION
    // -----------------------
    const skip = (page - 1) * limit;

    // -----------------------
    // 5️ SORTING
    // sort=price_asc | price_desc | rating_asc | rating_desc
    // -----------------------
    let sortOption = {};

    if (sort) {
      switch (sort) {
        case "price_asc":
          sortOption.price = 1;
          break;
        case "price_desc":
          sortOption.price = -1;
          break;
        case "rating_asc":
          sortOption.rating = 1;
          break;
        case "rating_desc":
          sortOption.rating = -1;
          break;
        default:
          break;
      }
    }

    // -----------------------
    // 6️ QUERY DATABASE
    // -----------------------
    const accommodations = await Accommodation.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit));

    const total = await Accommodation.countDocuments(filter);

    // -----------------------
    // 7️ RESPONSE
    // -----------------------
    res.status(200).json({
      total,
      page: Number(page),
      limit: Number(limit),
      data: accommodations
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};






// @desc    Get single accommodation
// @route   GET /api/accommodations/:id
// @access  Public
export const getAccommodation = async (req, res) => {
  try {
    const accommodation = await Accommodation.findById(req.params.id);
    if (!accommodation) return res.status(404).json({ message: "Not found" });
    res.status(200).json(accommodation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new accommodation
// @route   POST /api/accommodations
// @access  Private (later secured with auth)
export const createAccommodation = async (req, res) => {
  try {
    const newAccommodation = new Accommodation(req.body);
    const savedAccommodation = await newAccommodation.save();
    res.status(201).json(savedAccommodation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update an accommodation
// @route   PUT /api/accommodations/:id
// @access  Private
export const updateAccommodation = async (req, res) => {
  try {
    const updatedAccommodation = await Accommodation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedAccommodation) return res.status(404).json({ message: "Not found" });
    res.status(200).json(updatedAccommodation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete an accommodation
// @route   DELETE /api/accommodations/:id
// @access  Private
export const deleteAccommodation = async (req, res) => {
  try {
    const deletedAccommodation = await Accommodation.findByIdAndDelete(req.params.id);
    if (!deletedAccommodation) return res.status(404).json({ message: "Not found" });
    res.status(200).json({ message: "Accommodation deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get unique locations
export const getUniqueLocations = async (req, res) => {
  try {
    const locations = await Accommodation.distinct("location");
    res.status(200).json(locations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

