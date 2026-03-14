const mongoose = require('mongoose');
const Restaurant = require('./models/Restaurant');
const FoodDeal = require('./models/FoodDeal');
require('dotenv').config();

const addSampleData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/sustainabite');
    console.log('Connected to MongoDB');

    // Clear existing data
    await Restaurant.deleteMany({});
    await FoodDeal.deleteMany({});

    // Add sample restaurants
    const restaurants = await Restaurant.insertMany([
      {
        name: "Green Bites Cafe",
        address: "123 MG Road, Bangalore",
        phone: "+91 9876543210",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400"
      },
      {
        name: "Organic Delight",
        address: "456 Koramangala, Bangalore", 
        phone: "+91 9876543211",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400"
      },
      {
        name: "Eco Eats",
        address: "789 Indiranagar, Bangalore",
        phone: "+91 9876543212", 
        image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400"
      }
    ]);

    console.log('Added restaurants:', restaurants.length);

    // Add sample food deals
    const foodDeals = await FoodDeal.insertMany([
      {
        restaurant: restaurants[0]._id,
        name: "Veggie Surprise Box",
        description: "Assorted vegetarian dishes including pasta, salad, and dessert",
        originalPrice: 800,
        discountedPrice: 299,
        quantity: 5,
        availableUntil: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
        category: "Vegetarian"
      },
      {
        restaurant: restaurants[1]._id,
        name: "Bakery Bundle",
        description: "Fresh breads, pastries, and cakes from today's baking",
        originalPrice: 600,
        discountedPrice: 199,
        quantity: 3,
        availableUntil: new Date(Date.now() + 3 * 60 * 60 * 1000), // 3 hours from now
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400",
        category: "Bakery"
      },
      {
        restaurant: restaurants[2]._id, 
        name: "Chef's Special Thali",
        description: "Complete meal with rice, dal, 2 vegetables, chapati, and dessert",
        originalPrice: 450,
        discountedPrice: 179,
        quantity: 8,
        availableUntil: new Date(Date.now() + 1 * 60 * 60 * 1000), // 1 hour from now
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96f?w=400",
        category: "Indian"
      }
    ]);

    console.log('Added food deals:', foodDeals.length);
    console.log('✅ Sample data added successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error adding sample data:', error);
    process.exit(1);
  }
};

addSampleData();