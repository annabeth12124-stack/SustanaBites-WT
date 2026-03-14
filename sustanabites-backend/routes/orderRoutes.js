const express = require('express');
const { 
  createOrder, 
  getUserOrders, 
  getOrder 
} = require('../controllers/orderController');

const router = express.Router();

router.post('/', createOrder);
router.get('/user/:userId', getUserOrders);
router.get('/:id', getOrder);

module.exports = router;