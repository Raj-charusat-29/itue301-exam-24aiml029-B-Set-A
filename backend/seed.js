require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Customer = require('./models/Customer');
const Hub = require('./models/Hub');
const Parcel = require('./models/Parcel');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding');

    // Clear existing records so seed can be re-run cleanly
    await Parcel.deleteMany({});
    await Hub.deleteMany({});
    await Customer.deleteMany({});

    // Create 4 hubs (at least 3, with one not operational)
    const hubs = await Hub.insertMany([
      { name: 'Ahmedabad Central Hub', city: 'Ahmedabad', pincode: '380001', isOperational: true },
      { name: 'Mumbai Western Hub', city: 'Mumbai', pincode: '400001', isOperational: true },
      { name: 'Delhi North Hub', city: 'Delhi', pincode: '110001', isOperational: true },
      { name: 'Surat South Hub', city: 'Surat', pincode: '395001', isOperational: false },
    ]);

    // Hash the demo password from .env
    const seedPassword = process.env.SEED_PASSWORD;
    if (!seedPassword) {
      throw new Error('SEED_PASSWORD is missing in .env');
    }
    const hashedPassword = await bcrypt.hash(seedPassword, 10);

    // Create one customer and one agent
    const users = await Customer.insertMany([
      {
        name: 'Demo Customer',
        email: 'customer@swiftparcel.com',
        password: hashedPassword,
        phone: '9876543210',
        role: 'customer',
      },
      {
        name: 'Demo Agent',
        email: 'agent@swiftparcel.com',
        password: hashedPassword,
        phone: '9876543211',
        role: 'agent',
      },
    ]);

    console.log(`Seeded ${hubs.length} hubs and ${users.length} users (1 customer, 1 agent)`);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedData();
