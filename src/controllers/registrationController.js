const Registration = require('../models/Registration');
const Event = require('../models/Event');

exports.registerForEvent = async (req, res, next) => {
  try {
    const eventId = req.params.eventId;
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.status !== 'published') {
      return res.status(400).json({ message: 'Cannot register for non-published event' });
    }

    const currentRegistrations = await Registration.countDocuments({ event: eventId, status: 'registered' });
    if (currentRegistrations >= event.capacity) {
      return res.status(400).json({ message: 'Event is fully booked' });
    }

    let registration = await Registration.findOne({ user: req.user._id, event: eventId });

    if (registration) {
      if (registration.status === 'registered') {
        return res.status(400).json({ message: 'Already registered for this event' });
      }
      registration.status = 'registered';
      registration.registeredAt = Date.now();
      await registration.save();
    } else {
      registration = await Registration.create({
        user: req.user._id,
        event: eventId
      });
    }

    res.status(201).json({ success: true, data: registration });
  } catch (error) {
    next(error);
  }
};

exports.cancelRegistration = async (req, res, next) => {
  try {
    const registration = await Registration.findOne({
      user: req.user._id,
      event: req.params.eventId
    });

    if (!registration || registration.status === 'cancelled') {
      return res.status(400).json({ message: 'Active registration not found' });
    }

    registration.status = 'cancelled';
    await registration.save();

    res.json({ success: true, message: 'Registration cancelled successfully' });
  } catch (error) {
    next(error);
  }
};

exports.getMyRegistrations = async (req, res, next) => {
  try {
    const registrations = await Registration.find({ user: req.user._id, status: 'registered' })
      .populate({
        path: 'event',
        populate: [
          { path: 'category', select: 'name' },
          { path: 'organizer', select: 'name email' }
        ]
      });

    res.json({ success: true, count: registrations.length, data: registrations });
  } catch (error) {
    next(error);
  }
};
