const express = require('express');
const authcontroller = require('../controllers/auth.controller.js');
const router = express.Router();

// user auth APIs 
router.post('/user/register', authcontroller.registeruser);
router.post('/user/login', authcontroller.loginuser);
router.get('/user/logout', authcontroller.logoutuser);

// foodpartner auth APIs 
router.post('/foodpartner/register', authcontroller.registerFoodpartner);
router.post('/foodpartner/login', authcontroller.loginFoodpartner);
router.get('/foodpartner/logout', authcontroller.logoutpartner);


module.exports = router;