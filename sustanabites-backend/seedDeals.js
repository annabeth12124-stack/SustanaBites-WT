const mongoose = require('mongoose');
const FoodDeal = require('./models/FoodDeal');

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/sustanabites', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch((err) => console.error('❌ MongoDB connection error:', err));

const deals = [
  // Electronic City Deals
  {
    title: "Spicy Red Curry Special",
    restaurant: "The Andhra Kitchen",
    location: "Electronic City",
    address: "3rd floor, 152/5, Neeladri Rd, Neeladri Nagar, Electronic City Phase I, Electronic City, Bengaluru, Karnataka 560100",
    price: 279,
    originalPrice: 549,
    image: "/images/red.jpg"
  },
  {
    title: "Creamy Pasta Bowl",
    restaurant: "Italian Bistro",
    location: "Electronic City",
    address: "Ground Floor, Tech Park, Electronic City Phase 2, Bangalore",
    price: 229,
    originalPrice: 449,
    image: "/images/cream.jpg"
  },
  {
    title: "Blue Ocean Seafood",
    restaurant: "Coastal Kitchen",
    location: "Electronic City",
    address: "45, Hosur Road, Electronic City Phase 1, Bangalore",
    price: 349,
    originalPrice: 699,
    image: "/images/blue.jpg"
  },
  {
    title: "Green Garden Salad",
    restaurant: "Healthy Bites",
    location: "Electronic City",
    address: "2nd Floor, Silicon Valley Mall, Electronic City, Bangalore",
    price: 179,
    originalPrice: 349,
    image: "/images/green.jpg"
  },
  {
    title: "White Sauce Delight",
    restaurant: "Pasta Paradise",
    location: "Electronic City",
    address: "78, Main Road, Electronic City Phase 1, Bangalore",
    price: 259,
    originalPrice: 519,
    image: "/images/white.jpg"
  },
  
  // Koramangala Deals
  {
    title: "Margherita Pizza Special",
    restaurant: "Brik Oven - Woodfired Pizzas",
    location: "Koramangala",
    address: "05, S.T. Bed, Ground Floor, 80 Feet Road, Near Maharaja Signal, Koramangala 4th Block, Bangalore",
    price: 249,
    originalPrice: 499,
    image: "/images/brickoven.png"
  },
  {
    title: "Chocolate Mud Pie",
    restaurant: "Chianti",
    location: "Koramangala",
    address: "12, Koramangala 5th Block, Bangalore",
    price: 179,
    originalPrice: 300,
    image: "/images/chianti.png"
  },
  {
    title: "Choco Chip & Butterscotch Pastry Combo",
    restaurant: "Bakingo",
    location: "Koramangala",
    address: "2, 1st Floor, 4th Cross, Jakkasandra Extension, Sarjapur Road, Near Ujivan Finance Bank, Koramangala 1st Block, Bangalore",
    price: 120,
    originalPrice: 219,
    image: "/images/bakingo.png"
  },
  {
    title: "Grilled Chicken Biryani",
    restaurant: "Empire Restaurant - Since 1966",
    location: "Koramangala",
    address: "103, Industrial Area, 5th Block, Near Jyothi Nivas College, Koramangala 5th Block, Bangalore",
    price: 350,
    originalPrice: 500,
    image: "/images/Empire.png"
  },
  
  // Indiranagar Deals
  {
    title: "Ghee Podi Masala Dosa",
    restaurant: "The Rameshwaram Cafe",
    location: "Indiranagar",
    address: "2984, 12th Main Road, HAL 2nd Stage, Indiranagar, Bangalore",
    price: 100,
    originalPrice: 215,
    image: "/images/cafe.png"
  },
  {
    title: "Punchy Paneer Pizza",
    restaurant: "The Pizza Bakery",
    location: "Indiranagar",
    address: "2985, 12th Main, HAL 2nd Stage, Indiranagar, Bangalore",
    price: 200,
    originalPrice: 315,
    image: "/images/pizzabakery.png"
  },
  {
    title: "Peri Peri Paneer",
    restaurant: "Glen's Bakehouse",
    location: "Indiranagar",
    address: "297, 100 Feet Road, Indiranagar, Bangalore",
    price: 260,
    originalPrice: 300,
    image: "/images/bakehouse.png"
  },
  
  // MG Road Deals
  {
    title: "Pain Au Chocolat",
    restaurant: "Dolci",
    location: "MG Road",
    address: "18/3, Near Honda Showroom, Cunningham Road, Bangalore",
    price: 200,
    originalPrice: 299,
    image: "/images/Dolci.png"
  },
  {
    title: "Healthy Rice Bowl",
    restaurant: "Roti-Wala",
    location: "MG Road",
    address: "152, 2nd Floor, 1st Stage, 2nd Main Road, MG Road, Bangalore",
    price: 190,
    originalPrice: 245,
    image: "/images/roti.png"
  },
  {
    title: "Veg Loaded",
    restaurant: "Domino's Pizza",
    location: "MG Road",
    address: "Church Street, Bengaluru",
    price: 150,
    originalPrice: 217,
    image: "/images/dominos.png"
  }
];

async function seedDeals() {
  try {
    // Clear existing deals
    await FoodDeal.deleteMany({});
    console.log('🗑️  Cleared existing deals');
    
    // Insert new deals
    await FoodDeal.insertMany(deals);
    console.log(`✅ Successfully added ${deals.length} food deals to database!`);
    
    // Show summary by location
    const locations = ['Electronic City', 'Koramangala', 'Indiranagar', 'MG Road'];
    for (const location of locations) {
      const count = await FoodDeal.countDocuments({ location });
      console.log(`   📍 ${location}: ${count} deals`);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding deals:', error);
    process.exit(1);
  }
}

seedDeals();
