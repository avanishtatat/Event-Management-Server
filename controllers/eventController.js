const Event = require('../models/event-model');
const Registration = require('../models/registration-model');

const getEvents = async (req, res) => {
  const { search, category, location, page = 1, limit = 5 } = req.query;

  try {
    let query = {};

    const offset = (page - 1) * limit;

    if (search) query.name = { $regex: search, $options: 'i' };
    if (category) query.category = category;
    if (location) query.location = location;

    const [events, totalEvents] = await Promise.all([
      Event.find(query).skip(offset).limit(limit),
      Event.countDocuments(query),
    ])

    return res.status(200).json({
      success: true, message: 'Events are found', data: {
        events,
        pagination: {
          page,
          limit,
          totalPages: Math.ceil(totalEvents / limit)
        }
      }
    })

  } catch (error) {
    console.error("Get Events Error: ", error)
    return res.status(500).json({ success: false, message: 'Events are not found' })
  }

}

const getEvent = async (req, res) => {
  const {id} = req.params 
  try{
    const registeredUserCount = await Registration.countDocuments({ eventId: id });
    const event = await Event.findById(id)
    const availableSeats = event.capacity - registeredUserCount
    return res.status(200).json({success: true, message: 'Event found', data: event, availableSeats })
  }catch(error){
    console.error("Get Event Error: ", error) 
    return res.status(500).json({success: false, message: 'Server error'})
  }
}

module.exports = {getEvents, getEvent}