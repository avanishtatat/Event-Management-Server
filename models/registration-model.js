const { model, Schema } = require("mongoose");

const registrationSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, required: true, ref: "User" },
  eventId: { type: Schema.Types.ObjectId, required: true, ref: "Event" }
}, { timestamps: true })

registrationSchema.index({ userId: 1, eventId: 1 }, { unique: true })

const Registration = model("Registration", registrationSchema);

module.exports = Registration;