const Event = require('../models/Event');
const Registration = require('../models/Registration');

exports.createEvent = async (req, res, next) => {
  try {
    req.body.organizer = req.user._id;
    const event = await Event.create(req.body);
    res.status(201).json({ success: true, data: event });
  } catch (error) {
    next(error);
  }
};

exports.getEvents = async (req, res, next) => {
  try {
    const { category, search, page = 1, limit = 10, startDate, endDate } = req.query;
    let query = { status: 'published' };

    if (category) query.category = category;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } }
      ];
    }
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const skip = (page - 1) * limit;
    const total = await Event.countDocuments(query);
    const events = await Event.find(query)
      .populate('category', 'name')
      .populate('organizer', 'name email')
      .skip(skip)
      .limit(Number(limit))
      .sort({ date: 1 });

    res.json({
      success: true,
      count: events.length,
      total,
      pages: Math.ceil(total / limit),
      currentPage: Number(page),
      data: events
    });
  } catch (error) {
    next(error);
  }
};

exports.getEventById = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('category', 'name description')
      .populate('organizer', 'name email');

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    const registeredCount = await Registration.countDocuments({ event: event._id, status: 'registered' });

    res.json({
      success: true,
      data: {
        ...event.toObject(),
        availableSeats: event.capacity - registeredCount
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.updateEvent = async (req, res, next) => {
  try {
    let event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this event' });
    }

    event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.json({ success: true, data: event });
  } catch (error) {
    next(error);
  }
};

exports.deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this event' });
    }

    await event.deleteOne();
    res.json({ success: true, message: 'Event removed' });
  } catch (error) {
    next(error);
  }
};
