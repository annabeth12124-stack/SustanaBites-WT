const express = require('express');
const { 
  getAllFoodDeals, 
  getFoodDeal, 
  createFoodDeal 
} = require('../controllers/foodDealController');

const router = express.Router();

router.get('/', getAllFoodDeals);
router.get('/:id', getFoodDeal);
router.post('/', createFoodDeal);

module.exports = router;