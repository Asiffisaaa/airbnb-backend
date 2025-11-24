// controllers/accommodationController.js
import Accommodation from "../models/Accommodation.js";

// @desc    Get all accommodations
// @route   GET /api/accommodations
// @access  Public
export const getAccommodations = async (req, res) => {
  try {
    const accommodations = await Accommodation.find();
    res.status(200).json(accommodations);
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
