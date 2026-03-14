const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  location: {
    lat: Number,
    lng: Number
  },
  phone: String,
  image: String
}, {
  timestamps: true
});

module.exports = mongoose.model('Restaurant', restaurantSchema);