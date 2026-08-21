require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Hospital = require('./models/Hospital');
const User = require('./models/User');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding');
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    // Clear existing data
    await Hospital.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing data');

    // Sample Hospitals (10)
    const hospitals = [
      {
        name: 'City General Hospital',
        city: 'New York',
        totalBeds: 250,
        availableBeds: 45,
      },
      {
        name: 'St. Mary Medical Center',
        city: 'Los Angeles',
        totalBeds: 180,
        availableBeds: 32,
      },
      {
        name: 'Metropolitan Health Institute',
        city: 'Chicago',
        totalBeds: 320,
        availableBeds: 78,
      },
      {
        name: 'Riverside Hospital',
        city: 'Houston',
        totalBeds: 150,
        availableBeds: 22,
      },
      {
        name: 'Central Phoenix Medical',
        city: 'Phoenix',
        totalBeds: 200,
        availableBeds: 56,
      },
      {
        name: 'Queens Memorial Hospital',
        city: 'Philadelphia',
        totalBeds: 220,
        availableBeds: 41,
      },
      {
        name: 'San Antonio Medical Center',
        city: 'San Antonio',
        totalBeds: 175,
        availableBeds: 38,
      },
      {
        name: 'San Diego Regional Hospital',
        city: 'San Diego',
        totalBeds: 190,
        availableBeds: 52,
      },
      {
        name: 'Dallas Health Systems',
        city: 'Dallas',
        totalBeds: 280,
        availableBeds: 67,
      },
      {
        name: 'Austin Medical Complex',
        city: 'Austin',
        totalBeds: 160,
        availableBeds: 29,
      },
    ];

    // Sample Users (3)
    const users = [
      {
        username: 'admin_user',
        email: 'admin@hospital.com',
        password: await bcrypt.hash('password123', 10),
      },
      {
        username: 'doctor_john',
        email: 'john.doe@hospital.com',
        password: await bcrypt.hash('docpass456', 10),
      },
      {
        username: 'nurse_sarah',
        email: 'sarah.smith@hospital.com',
        password: await bcrypt.hash('nursepass789', 10),
      },
    ];

    // Insert data
    const insertedHospitals = await Hospital.insertMany(hospitals);
    const insertedUsers = await User.insertMany(users);

    console.log(`✓ ${insertedHospitals.length} hospitals added`);
    console.log(`✓ ${insertedUsers.length} users added`);
    console.log('\nSample Data:');
    console.log('\n--- Hospitals ---');
    insertedHospitals.forEach((h, i) => {
      console.log(`${i + 1}. ${h.name} (${h.city}) - ${h.availableBeds}/${h.totalBeds} beds`);
    });
    console.log('\n--- Users ---');
    console.log('1. username: admin_user, email: admin@hospital.com, password: password123');
    console.log('2. username: doctor_john, email: john.doe@hospital.com, password: docpass456');
    console.log('3. username: nurse_sarah, email: sarah.smith@hospital.com, password: nursepass789');

    await mongoose.connection.close();
    console.log('\nDatabase seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

connectDB().then(() => seedDatabase());
