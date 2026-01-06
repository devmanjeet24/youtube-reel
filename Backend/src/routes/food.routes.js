const express = require('express');
const router = express.Router();
const foodController = require('../controllers/food.controller.js');
const authMiddleware = require('../middleware/auth.middleware.js');
const multer = require('multer');

const upload = multer({
    storage : multer.memoryStorage(),
})

// Post /api/food
router.post('/', 
    authMiddleware.AuthfoodPartner, 
    upload.single('video'),
    foodController.createfood);

// Get /api/food   
router.get('/', authMiddleware.AuthuserMiddleware, foodController.getFoodItems);

module.exports = router;