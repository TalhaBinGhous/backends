const express = require("express");
const router = express.Router();
const Feedback = require("../models/Feedback");

// 1. CREATE: Save new feedback
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, feedback } = req.body;
    const newFeedback = new Feedback({ name, email, phone, feedback });
    await newFeedback.save();
    res.status(201).json({ message: "Feedback saved successfully!", data: newFeedback });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

// 2. READ: Get all feedbacks
router.get("/", async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.status(200).json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: "Error fetching data", error: error.message });
  }
});

// 3. UPDATE: Edit feedback by ID
router.put("/:id", async (req, res) => {
  try {
    const { name, email, phone, feedback } = req.body;
    const updatedFeedback = await Feedback.findByIdAndUpdate(
      req.params.id,
      { name, email, phone, feedback },
      { new: true }
    );
    if (!updatedFeedback) {
      return res.status(404).json({ message: "Feedback not found" });
    }
    res.status(200).json({ message: "Updated successfully!", data: updatedFeedback });
  } catch (error) {
    res.status(500).json({ message: "Error updating feedback", error: error.message });
  }
});

// 4. DELETE: Remove feedback by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedFeedback = await Feedback.findByIdAndDelete(req.params.id);
    if (!deletedFeedback) {
      return res.status(404).json({ message: "Feedback not found" });
    }
    res.status(200).json({ message: "Deleted successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting feedback", error: error.message });
  }
});

module.exports = router;
