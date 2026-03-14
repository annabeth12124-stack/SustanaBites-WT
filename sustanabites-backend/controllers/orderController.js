const Order = require('../models/Order');

// Create new order
exports.createOrder = async (req, res) => {
  try {
    const { user, restaurant, dealTitle, foodType, allergies, peopleCount, paymentMethod, totalAmount } = req.body;
    
    // Validate user ID
    if (!user) {
      return res.status(400).json({
        status: 'error',
        message: 'User ID is required. Please login to place an order.'
      });
    }

    // Create a simplified order (we can expand this later with food deals)
    const newOrder = await Order.create({
      user: user,
      items: [{
        foodDeal: null, // We'll add this when integrating with actual food deals
        quantity: peopleCount || 1,
        price: totalAmount || 0
      }],
      totalAmount: totalAmount || 0,
      paymentMethod: paymentMethod,
      status: 'confirmed'
    });

    // Get the created order with user details
    const populatedOrder = await Order.findById(newOrder._id).populate('user');

    res.status(201).json({
      status: 'success',
      data: {
        order: populatedOrder,
        restaurant: restaurant,
        dealTitle: dealTitle,
        foodType: foodType,
        allergies: allergies
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

// Get user's orders
exports.getUserOrders = async (req, res) => {
  try {
    const userId = req.params.userId;
    
    const orders = await Order.find({ user: userId })
      .populate('items.foodDeal')
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: 'success',
      results: orders.length,
      data: {
        orders
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

// Get order by ID
exports.getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user')
      .populate('items.foodDeal');

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: {
        order
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};