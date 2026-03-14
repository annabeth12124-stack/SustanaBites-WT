const FoodDeal = require('../models/FoodDeal');

// Get all food deals with optional location filter
exports.getAllFoodDeals = async (req, res) => {
  try {
    const { location } = req.query;
    
    console.log('=== GET FOOD DEALS ===');
    console.log('Location query param:', location);
    console.log('Full query:', req.query);
    
    // Build query
    const query = location ? { location } : {};
    console.log('MongoDB query:', query);
    
    const foodDeals = await FoodDeal.find(query)
      .sort({ createdAt: -1 });

    console.log('Deals found:', foodDeals.length);

    res.status(200).json({
      status: 'success',
      results: foodDeals.length,
      data: {
        foodDeals
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

// Get food deal by ID
exports.getFoodDeal = async (req, res) => {
  try {
    const foodDeal = await FoodDeal.findById(req.params.id);
    
    if (!foodDeal) {
      return res.status(404).json({
        status: 'error',
        message: 'Food deal not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: {
        foodDeal
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

// Create new food deal
exports.createFoodDeal = async (req, res) => {
  try {
    const newFoodDeal = await FoodDeal.create(req.body);

    res.status(201).json({
      status: 'success',
      data: {
        foodDeal: newFoodDeal
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};