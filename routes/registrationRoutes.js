const express = require("express") 
const { eventRegistration, getRegisteredEvents } = require("../controllers/registrationController")
const protect = require("../middleware/authMiddleware")
const router = express.Router() 

router.post('/', protect, eventRegistration)
router.get('/', protect, getRegisteredEvents )

module.exports = router