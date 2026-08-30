const mongoose = require('mongoose');

const hospitalSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Hospital name is required'],
      trim: true
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true
    },
    totalBeds: {
      type: Number,
      required: [true, 'Total beds count is required'],
      min: [0, 'Total beds cannot be negative']
    },
    availableBeds: {
      type: Number,
      required: [true, 'Available beds count is required'],
      min: [0, 'Available beds cannot be negative']
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Hospital', hospitalSchema);
