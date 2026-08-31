const express = require('express');
const { body } = require('express-validator');
const { createEvent, getEvents, getEventById, updateEvent, deleteEvent } = require('../controllers/eventController');
const { registerForEvent, cancelRegistration } = require('../controllers/registrationController');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

router.route('/')
  .get(getEvents)
  .post(protect, authorize('organizer', 'admin'), [
    body('title', 'Title is required').notEmpty(),
    body('description', 'Description is required').notEmpty(),
    body('date', 'Valid date is required').isISO8601(),
    body('location', 'Location is required').notEmpty(),
    body('capacity', 'Capacity must be at least 1').isInt({ min: 1 }),
    body('category', 'Category ID required').isMongoId(),
    validate
  ], createEvent);

router.route('/:id')
  .get(getEventById)
  .put(protect, authorize('organizer', 'admin'), updateEvent)
  .delete(protect, authorize('organizer', 'admin'), deleteEvent);

router.post('/:eventId/register', protect, registerForEvent);
router.post('/:eventId/cancel', protect, cancelRegistration);

module.exports = router;
