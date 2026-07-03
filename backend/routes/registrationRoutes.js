const express = require("express");
const router = express.Router();

const {
  registerStudent,
  getRegistrations,
} = require("../controllers/registrationController");

// Student Registration
router.post("/", registerStudent);

// Get Students for One Event
router.get("/:eventId", getRegistrations);

module.exports = router;