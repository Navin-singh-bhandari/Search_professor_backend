// backend/routes/profile.js
const express = require("express");
const router = express.Router();
const { updateProfile } = require("../controllers/profileController");

router.post("/update", updateProfile);

module.exports = router;

// controller
exports.updateProfile = (req, res) => {
  const { name, email, bio, skills } = req.body;

  // TODO: update in database
  // For demo, just return the new data
  res.json({
    success: true,
    message: "Profile updated successfully",
    data: { name, email, bio, skills },
  });
};
