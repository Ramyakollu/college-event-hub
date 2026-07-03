const Registration = require("../models/Registration");

// Register Student
const registerStudent = async (req, res) => {
  try {
    const registration = await Registration.create(req.body);

    res.status(201).json(registration);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Registrations by Event
const getRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({
      eventId: req.params.eventId,
    });

    res.status(200).json(registrations);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  registerStudent,
  getRegistrations,
};