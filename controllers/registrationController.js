const Event = require("../models/event-model");
const Registration = require("../models/registration-model");

const eventRegistration = async (req, res) => {
  const { _id } = req.user;
  const { eventId } = req.body;
  try {
    const event = await Event.findById(eventId);
    if (!event) {
      return res
        .status(404)
        .json({ success: false, message: "Event does not exist." });
    }

    const registeredUserCount = await Registration.countDocuments({ eventId });

    if (registeredUserCount >= event.capacity) {
      return res
        .status(400)
        .json({ success: false, message: "Event capacity reached" });
    }

    const hasAlreadyRegistered = await Registration.findOne({
      userId: _id,
      eventId,
    });
    if (hasAlreadyRegistered) {
      return res
        .status(400)
        .json({
          success: false,
          message: "You have already registered for the event",
        });
    }

    await Registration.insertOne({ userId: _id, eventId });
    return res
      .status(201)
      .json({ success: true, message: "Registration Successful" });
  } catch (error) {
    console.error("Event Registration Error: ", error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

const getRegisteredEvents = async (req, res) => {
  const { _id } = req.user;
  try {
    const registeredEvents = await Registration.find({ userId: _id }).populate(
      "eventId",
      "-__v",
    );
    return res
      .status(200)
      .json({
        success: true,
        message: "User Registered Events",
        registeredEvents: registeredEvents.map((event) => event.eventId),
      });
  } catch (error) {
    console.error("Get Registered Events error", error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

module.exports = { eventRegistration, getRegisteredEvents };
