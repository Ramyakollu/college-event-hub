const express = require("express");

const router = express.Router();

const {
  createEvent,
  getEvents,
  getEventById,
  deleteEvent,
  updateEvent,
} = require("../controllers/eventController");

router.post("/", createEvent);

router.get("/", getEvents);

// ⭐ Needed for Event Details page
router.get("/:id", getEventById);

router.put("/:id", updateEvent);

router.delete("/:id", deleteEvent);

module.exports = router;