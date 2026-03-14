const mongoose = require('mongoose');

const foodDealSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  restaurant: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  originalPrice: {
    type: Number,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  description: String,
  category: String,
  availableUntil: Date
}, {
  timestamps: true
});

module.exports = mongoose.model('FoodDeal', foodDealSchema);