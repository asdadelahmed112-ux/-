const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Category = require('./models/Category');
const Event = require('./models/Event');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/event_db');
    console.log('Connected for seeding...');

    await User.deleteMany();
    await Category.deleteMany();
    await Event.deleteMany();

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'password123',
      role: 'admin'
    });

    const organizer = await User.create({
      name: 'Organizer John',
      email: 'organizer@example.com',
      password: 'password123',
      role: 'organizer'
    });

    const techCategory = await Category.create({
      name: 'Technology',
      description: 'Tech summits, hackathons, and workshops'
    });

    await Event.create({
      title: 'Global AI Summit 2026',
      description: 'Explore the future of artificial intelligence and deep learning.',
      date: new Date('2026-10-15'),
      location: 'Convention Center, Tech City',
      capacity: 100,
      organizer: organizer._id,
      category: techCategory._id,
      status: 'published'
    });

    console.log('Seed completed successfully!');
    process.exit();
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedData();
