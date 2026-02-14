const express = require('express')
const { getEvents, getEvent } = require('../controllers/eventController')
const protect = require('../middleware/authMiddleware')
const router = express.Router()

router.get('/', protect, getEvents)
router.get('/:id', protect, getEvent)

module.exports = router