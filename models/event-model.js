const {Schema, model} = require('mongoose') 

const eventSchema = new Schema({
  name: {type: String, required: true},
  organizer: {type: String, required: true},
  location: {type: String, required: true},
  date: { type: Date, required: true },
  description: {type: String},
  capacity: {type: Number, required: true},
  category: {type: String, required: true}
}, { timestamps: true }) 

const Event = model("Event", eventSchema) 
module.exports = Event