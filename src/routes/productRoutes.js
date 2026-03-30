const express = require('express');
const router = express.Router();
const { getAllProducts, createProduct } = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');

// Public route
router.get('/', getAllProducts);

// Protected route (Only logged in users can create)
router.post('/', protect, createProduct);

module.exports = router;