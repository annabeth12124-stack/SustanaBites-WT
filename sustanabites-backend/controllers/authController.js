const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Create JWT token
const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '90d',
  });
};

// Signup controller
exports.signup = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    console.log('=== SIGNUP REQUEST ===');
    console.log('Received data:', { name, email, phone, password: '***' });
    console.log('Phone value:', phone);
    console.log('Phone type:', typeof phone);

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        status: 'error',
        message: 'User already exists with this email'
      });
    }

    // Create new user
    const newUser = await User.create({
      name,
      email,
      phone,
      password
    });

    console.log('=== USER CREATED ===');
    console.log('Created user ID:', newUser._id);
    console.log('Created user name:', newUser.name);
    console.log('Created user email:', newUser.email);
    console.log('Created user phone:', newUser.phone);

    // Create token
    const token = signToken(newUser._id);

    // Create response user object
    const userResponse = {
      _id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone || '',
      createdAt: newUser.createdAt
    };

    console.log('=== RESPONSE BEING SENT ===');
    console.log('User response:', userResponse);
    console.log('Phone in response:', userResponse.phone);

    res.status(201).json({
      status: 'success',
      token,
      data: {
        user: userResponse
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

// Login controller
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if email and password exist
    if (!email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide email and password'
      });
    }

    // Check if user exists && password is correct
    const user = await User.findOne({ email }).select('+password');
    
    console.log('User found in login:', user ? { name: user.name, email: user.email, phone: user.phone } : 'Not found'); // Debug log
    
    if (!user || !(await user.correctPassword(password, user.password))) {
      return res.status(401).json({
        status: 'error',
        message: 'Incorrect email or password'
      });
    }

    // If everything ok, send token to client
    const token = signToken(user._id);
    
    // Create response user object with phone
    const userResponse = {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone || '',
      createdAt: user.createdAt
    };

    console.log('Login response being sent:', userResponse); // Debug log

    res.status(200).json({
      status: 'success',
      token,
      data: {
        user: userResponse
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};